import type {
  AIProvider,
  AIProviderCompletionInput,
  AIProviderCompletionResult,
} from "../types.ts";

const STATIC_FALLBACK_MODELS = [
  "gemini-3.8-flash",
  "gemini-3.5-flash",
  "gemini-3.5-flash-lite",
  "gemini-3.7-flash",
  "gemini-2.5-flash",
  "gemini-2.0-flash",
];

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function discoverFlashModels(apiKey: string): Promise<string[]> {
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(
        apiKey
      )}`,
      { signal: AbortSignal.timeout(5_000) }
    );
    if (!res.ok) return [];
    const data = (await res.json()) as {
      models?: Array<{
        name?: string;
        supportedGenerationMethods?: string[];
      }>;
    };

    const models = (data.models ?? [])
      .filter(
        (m) =>
          typeof m.name === "string" &&
          m.supportedGenerationMethods?.includes("generateContent")
      )
      .map((m) => m.name!.replace(/^models\//, ""))
      .filter(
        (name) =>
          name.includes("flash") &&
          !name.includes("image") &&
          !name.includes("tts") &&
          !name.includes("audio") &&
          !name.includes("thinking-exp")
      );

    // Prefer full flash models ahead of lite variants for higher-accuracy prompts and skills
    return models.sort((a, b) => {
      const aLite = a.includes("lite") ? 1 : 0;
      const bLite = b.includes("lite") ? 1 : 0;
      if (aLite !== bLite) return aLite - bLite;
      return b.localeCompare(a);
    });
  } catch {
    return [];
  }
}

async function callGeminiModel(
  apiKey: string,
  model: string,
  input: AIProviderCompletionInput,
  timeoutMs: number,
  useThinkingLow: boolean
): Promise<
  | {
      ok: true;
      result: AIProviderCompletionResult;
    }
  | {
      ok: false;
      status: number;
      retryable: boolean;
      message: string;
    }
> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const isGemini3 = model.toLowerCase().startsWith("gemini-3");
  const expectsXml =
    input.systemPrompt.includes("<IMPROVED_SKILL_MD>") ||
    input.systemPrompt.includes("<TRANSLATED_SKILL_MD>");
  const generationConfig: Record<string, unknown> = {
    temperature: input.temperature,
    maxOutputTokens: Math.max(input.maxTokens, 2400),
  };
  if (!expectsXml) {
    generationConfig.responseMimeType = "application/json";
  }

  if (isGemini3 && useThinkingLow && input.maxTokens <= 1600) {
    generationConfig.thinkingConfig = {
      thinkingLevel: "LOW",
    };
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: input.systemPrompt }],
        },
        contents: [
          {
            role: "user",
            parts: [{ text: input.userPrompt }],
          },
        ],
        generationConfig,
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (!response.ok) {
      const errBody = await response.text().catch(() => "");
      const retryable =
        response.status === 503 ||
        response.status === 429 ||
        response.status === 404 ||
        response.status === 500 ||
        response.status === 504;

      return {
        ok: false,
        status: response.status,
        retryable,
        message: `Gemini API error (${response.status}): ${
          errBody.slice(0, 300) || response.statusText
        }`,
      };
    }

    const data = (await response.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string; thought?: boolean }> };
      }>;
      usageMetadata?: { totalTokenCount?: number };
    };

    const parts = data.candidates?.[0]?.content?.parts ?? [];
    const rawText =
      parts
        .filter((part) => !part.thought && typeof part.text === "string")
        .map((part) => part.text)
        .join("") || parts[0]?.text;

    if (!rawText) {
      return {
        ok: false,
        status: 502,
        retryable: true,
        message: "Google Gemini returned an empty completion.",
      };
    }

    return {
      ok: true,
      result: {
        rawText,
        provider: "gemini",
        model,
        totalTokens: data.usageMetadata?.totalTokenCount,
      },
    };
  } catch (err) {
    const msg =
      err instanceof Error ? err.message : "Network timeout reaching Gemini.";
    return {
      ok: false,
      status: 504,
      retryable: true,
      message: msg,
    };
  }
}

export const geminiProvider: AIProvider = {
  name: "gemini",
  label: "Google Gemini",

  isConfigured(): boolean {
    return Boolean(process.env.GEMINI_API_KEY?.trim());
  },

  getModel(): string {
    return process.env.GEMINI_MODEL?.trim() || "gemini-3.8-flash";
  },

  async complete(
    input: AIProviderCompletionInput
  ): Promise<AIProviderCompletionResult> {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured.");
    }

    const primaryModel = this.getModel();
    const deadline = Date.now() + 26_000;

    // 1. Try configured primary model (with 12s timeout so fallback providers still fit inside Vercel 60s budget)
    const primaryAttempt = await callGeminiModel(
      apiKey,
      primaryModel,
      input,
      12_000,
      true
    );

    if (primaryAttempt.ok) {
      return primaryAttempt.result;
    }

    // If non-retryable client error (e.g., invalid key / unsupported region / bad request not tied to thinkingConfig),
    // retry without thinkingConfig once if 400 mentioned thinkingConfig, otherwise fail fast.
    if (!primaryAttempt.retryable) {
      if (
        primaryAttempt.status === 400 &&
        primaryAttempt.message.toLowerCase().includes("thinking")
      ) {
        const plainRetry = await callGeminiModel(
          apiKey,
          primaryModel,
          input,
          16_000,
          false
        );
        if (plainRetry.ok) return plainRetry.result;
      }
      throw new Error(primaryAttempt.message);
    }

    let lastErrorMessage = primaryAttempt.message;

    // Brief backoff retry on 503/429 before failing over
    if (primaryAttempt.status === 503 || primaryAttempt.status === 429) {
      await sleep(900);
      const quickRetry = await callGeminiModel(
        apiKey,
        primaryModel,
        input,
        Math.min(14_000, Math.max(5_000, deadline - Date.now())),
        true
      );
      if (quickRetry.ok) return quickRetry.result;
      lastErrorMessage = quickRetry.message;
    }

    // 2. Discover active models for this API key + merge static fallbacks
    const discovered = await discoverFlashModels(apiKey);
    const fallbackQueue = Array.from(
      new Set([...discovered, ...STATIC_FALLBACK_MODELS])
    ).filter((m) => m !== primaryModel);

    for (const model of fallbackQueue) {
      const remainingMs = deadline - Date.now();
      if (remainingMs < 5_000) break;

      const attempt = await callGeminiModel(
        apiKey,
        model,
        input,
        Math.min(14_000, remainingMs),
        true
      );

      if (attempt.ok) {
        return attempt.result;
      }

      lastErrorMessage = attempt.message;

      if (!attempt.retryable) {
        // Skip 400 model-specific incompatibilities when falling back; fail fast on auth/region
        if (attempt.status === 401 || attempt.status === 403) {
          throw new Error(attempt.message);
        }
        if (
          attempt.status === 400 &&
          attempt.message.includes("User location is not supported")
        ) {
          throw new Error(attempt.message);
        }
      }
    }

    throw new Error(lastErrorMessage);
  },
};
