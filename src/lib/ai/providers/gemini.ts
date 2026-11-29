import type {
  AIProvider,
  AIProviderCompletionInput,
  AIProviderCompletionResult,
} from "@/lib/ai/types";

const FALLBACK_MODELS = [
  "gemini-3.8-flash",
  "gemini-3.7-flash",
  "gemini-2.5-flash",
  "gemini-2.0-flash",
];

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function callGeminiModel(
  apiKey: string,
  model: string,
  input: AIProviderCompletionInput,
  timeoutMs: number
): Promise<{
  ok: true;
  result: AIProviderCompletionResult;
} | {
  ok: false;
  status: number;
  message: string;
}> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const isGemini3 = model.toLowerCase().startsWith("gemini-3");
  const generationConfig: Record<string, unknown> = {
    temperature: input.temperature,
    maxOutputTokens: Math.max(input.maxTokens, 2048),
    responseMimeType: "application/json",
  };

  if (isGemini3) {
    generationConfig.thinkingConfig = {
      thinkingLevel: "LOW",
    };
  }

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
    return {
      ok: false,
      status: response.status,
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
    const candidates = Array.from(new Set([primaryModel, ...FALLBACK_MODELS]));
    const deadline = Date.now() + 52_000;

    let lastErrorMessage = "Google Gemini is temporarily unavailable.";

    for (let i = 0; i < candidates.length; i += 1) {
      const model = candidates[i];
      const remainingMs = deadline - Date.now();
      if (remainingMs < 5_000) break;

      const attempt = await callGeminiModel(
        apiKey,
        model,
        input,
        Math.min(25_000, remainingMs)
      );

      if (attempt.ok) {
        return attempt.result;
      }

      lastErrorMessage = attempt.message;

      // Retry primary model once after short jittered backoff on 503/429
      if (i === 0 && (attempt.status === 503 || attempt.status === 429)) {
        const retryRemaining = deadline - Date.now();
        if (retryRemaining > 8_000) {
          await sleep(1100 + Math.floor(Math.random() * 500));
          const retry = await callGeminiModel(
            apiKey,
            model,
            input,
            Math.min(20_000, deadline - Date.now())
          );
          if (retry.ok) {
            return retry.result;
          }
          lastErrorMessage = retry.message;
        }
      }

      // Only fail over to next model on capacity/rate/not-found errors
      const canFallback =
        attempt.status === 503 ||
        attempt.status === 429 ||
        attempt.status === 404;

      if (!canFallback) {
        throw new Error(attempt.message);
      }
    }

    throw new Error(lastErrorMessage);
  },
};
