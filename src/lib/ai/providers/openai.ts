import type {
  AIProvider,
  AIProviderCompletionInput,
  AIProviderCompletionResult,
} from "@/lib/ai/types";

function cleanEnv(raw?: string): string {
  const s = (raw ?? "").trim();
  if (
    (s.startsWith('"') && s.endsWith('"')) ||
    (s.startsWith("'") && s.endsWith("'"))
  ) {
    return s.slice(1, -1).trim();
  }
  return s;
}

export function resolveOpenAIBaseUrl(): string {
  const raw = cleanEnv(process.env.OPENAI_BASE_URL) || "https://api.openai.com/v1";
  return raw.replace(/\/+$/, "").replace(/\/chat\/completions$/i, "");
}

export function getOpenAIBaseHost(): string {
  try {
    return new URL(resolveOpenAIBaseUrl()).host;
  } catch {
    return "invalid-url";
  }
}

async function discoverGroqFallbackModel(
  baseUrl: string,
  apiKey: string,
  excludeModel: string
): Promise<string | null> {
  try {
    const res = await fetch(`${baseUrl}/models`, {
      headers: { Authorization: `Bearer ${apiKey}` },
      signal: AbortSignal.timeout(5_000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      data?: Array<{ id?: string; active?: boolean }>;
    };
    const ids = (data.data ?? [])
      .filter((m) => m.id && m.id !== excludeModel && m.active !== false)
      .map((m) => m.id!)
      .filter(
        (id) =>
          !id.includes("whisper") &&
          !id.includes("guard") &&
          !id.includes("tts") &&
          !id.includes("playai")
      );
    const preferredOrder = [
      "llama-3.3-70b-versatile",
      "openai/gpt-oss-120b",
      "qwen/qwen3-32b",
      "llama-3.1-8b-instant",
    ];
    for (const p of preferredOrder) {
      if (ids.includes(p)) return p;
    }
    return ids[0] ?? null;
  } catch {
    return null;
  }
}

export const openAIProvider: AIProvider = {
  name: "openai",
  label: "OpenAI",

  isConfigured(): boolean {
    return Boolean(cleanEnv(process.env.OPENAI_API_KEY));
  },

  getModel(): string {
    return cleanEnv(process.env.OPENAI_MODEL) || "gpt-4o-mini";
  },

  async complete(
    input: AIProviderCompletionInput
  ): Promise<AIProviderCompletionResult> {
    const apiKey = cleanEnv(process.env.OPENAI_API_KEY);
    if (!apiKey) {
      throw new Error("OPENAI_API_KEY is not configured.");
    }

    const baseUrl = resolveOpenAIBaseUrl();
    const host = getOpenAIBaseHost();
    const primaryModel = this.getModel();
    const expectsXml =
      input.systemPrompt.includes("<IMPROVED_SKILL_MD>") ||
      input.systemPrompt.includes("<TRANSLATED_SKILL_MD>");

    const callOnce = async (model: string) => {
      const body: Record<string, unknown> = {
        model,
        temperature: input.temperature,
        max_tokens: input.maxTokens,
        messages: [
          { role: "system", content: input.systemPrompt },
          { role: "user", content: input.userPrompt },
        ],
      };
      if (!expectsXml) {
        body.response_format = { type: "json_object" };
      }
      return fetch(`${baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(26_000),
      });
    };

    let usedModel = primaryModel;
    let response = await callOnce(usedModel);

    // If an OpenAI-compatible provider rejects response_format: json_object (400/422), retry without it
    if (!expectsXml && (response.status === 400 || response.status === 422)) {
      const errPeek = await response.text().catch(() => "");
      if (errPeek.toLowerCase().includes("response_format") || errPeek.toLowerCase().includes("json")) {
        response = await fetch(`${baseUrl}/chat/completions`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: usedModel,
            temperature: input.temperature,
            max_tokens: input.maxTokens,
            messages: [
              { role: "system", content: input.systemPrompt },
              { role: "user", content: input.userPrompt },
            ],
          }),
          signal: AbortSignal.timeout(26_000),
        });
      } else {
        throw new Error(
          `OpenAI API error (${response.status} via ${host}): ${errPeek.slice(0, 300) || response.statusText}`
        );
      }
    }

    if (response.status === 404 && host.includes("groq.com")) {
      const errPeek = await response.text().catch(() => "");
      if (errPeek.includes("model_not_found")) {
        const alt = await discoverGroqFallbackModel(baseUrl, apiKey, usedModel);
        if (alt) {
          usedModel = alt;
          response = await callOnce(usedModel);
        } else {
          throw new Error(
            `OpenAI API error (404 via ${host}): ${errPeek.slice(0, 300)}`
          );
        }
      } else {
        throw new Error(
          `OpenAI API error (404 via ${host}): ${errPeek.slice(0, 300) || response.statusText}`
        );
      }
    }

    if (!response.ok) {
      const errBody = await response.text().catch(() => "");
      throw new Error(
        `OpenAI API error (${response.status} via ${host}): ${errBody.slice(0, 300) || response.statusText}`
      );
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
      usage?: { total_tokens?: number };
    };

    const rawText = data.choices?.[0]?.message?.content;
    if (!rawText) {
      throw new Error(`OpenAI (${host}) returned an empty completion.`);
    }

    return {
      rawText,
      provider: "openai",
      model: usedModel,
      totalTokens: data.usage?.total_tokens,
    };
  },
};
