import type {
  AIProvider,
  AIProviderCompletionInput,
  AIProviderCompletionResult,
} from "../types.ts";

const DEFAULT_OLLAMA_MODEL = "qwen2.5:1.5b-instruct";
const DEFAULT_FALLBACK_MODELS = [
  "qwen2.5-coder:1.5b-instruct",
  "qwen2.5:0.5b-instruct",
];

function getBaseUrl(): string {
  return (
    process.env.OLLAMA_BASE_URL?.trim() || "http://127.0.0.1:11434"
  ).replace(/\/+$/, "");
}

function getModelCandidates(): string[] {
  const primary = process.env.OLLAMA_MODEL?.trim() || DEFAULT_OLLAMA_MODEL;
  const envFallbacks = (process.env.OLLAMA_FALLBACK_MODELS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const candidates = [
    primary,
    ...(envFallbacks.length > 0 ? envFallbacks : DEFAULT_FALLBACK_MODELS),
  ];
  return Array.from(new Set(candidates));
}

function expectsXmlTaggedText(systemPrompt: string): boolean {
  return (
    systemPrompt.includes("<IMPROVED_SKILL_MD>") ||
    systemPrompt.includes("<TRANSLATED_SKILL_MD>")
  );
}

async function listInstalledModels(baseUrl: string): Promise<Set<string>> {
  try {
    const headers: Record<string, string> = {};
    const apiKey = process.env.OLLAMA_API_KEY?.trim();
    if (apiKey) {
      headers.Authorization = `Bearer ${apiKey}`;
    }
    const res = await fetch(`${baseUrl}/api/tags`, {
      headers,
      signal: AbortSignal.timeout(4_000),
    });
    if (!res.ok) return new Set();
    const data = (await res.json()) as {
      models?: Array<{ name?: string }>;
    };
    return new Set(
      (data.models ?? [])
        .map((m) => m.name?.trim())
        .filter((n): n is string => Boolean(n))
    );
  } catch {
    return new Set();
  }
}

export const ollamaProvider: AIProvider = {
  name: "ollama",
  label: "Local Ollama AI",

  isConfigured(): boolean {
    return Boolean(process.env.OLLAMA_BASE_URL?.trim());
  },

  getModel(): string {
    return process.env.OLLAMA_MODEL?.trim() || DEFAULT_OLLAMA_MODEL;
  },

  async complete(
    input: AIProviderCompletionInput
  ): Promise<AIProviderCompletionResult> {
    const baseUrl = getBaseUrl();
    const candidates = getModelCandidates();
    const installed = await listInstalledModels(baseUrl);

    const ordered =
      installed.size > 0
        ? [
            ...candidates.filter((m) => installed.has(m)),
            ...candidates.filter((m) => !installed.has(m)),
          ]
        : candidates;

    const jsonMode = !expectsXmlTaggedText(input.systemPrompt);
    const numCtx = Math.max(
      2048,
      Math.min(4096, Number(process.env.OLLAMA_NUM_CTX || "2048") || 2048)
    );
    const numPredict = Math.max(512, Math.min(1400, input.maxTokens || 1100));
    const numThread = Math.max(
      1,
      Number(process.env.OLLAMA_NUM_THREAD || "2") || 2
    );

    let lastError = "Unable to reach local Ollama server.";

    for (let i = 0; i < ordered.length; i++) {
      const model = ordered[i];
      if (installed.size > 0 && !installed.has(model) && i > 0) {
        continue;
      }

      const payload: Record<string, unknown> = {
        model,
        stream: false,
        keep_alive: process.env.OLLAMA_KEEP_ALIVE?.trim() || "5m",
        messages: [
          { role: "system", content: input.systemPrompt },
          { role: "user", content: input.userPrompt },
        ],
        options: {
          num_ctx: numCtx,
          num_thread: numThread,
          temperature: input.temperature,
          num_predict: numPredict,
        },
      };
      if (jsonMode) {
        payload.format = "json";
      }

      try {
        const headers: Record<string, string> = {
          "Content-Type": "application/json",
        };
        const apiKey = process.env.OLLAMA_API_KEY?.trim();
        if (apiKey) {
          headers.Authorization = `Bearer ${apiKey}`;
        }
        const response = await fetch(`${baseUrl}/api/chat`, {
          method: "POST",
          headers,
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(52_000),
        });

        if (!response.ok) {
          const errText = await response.text().catch(() => "");
          lastError = `Ollama HTTP ${response.status}: ${errText.slice(0, 200) || response.statusText}`;
          continue;
        }

        const data = (await response.json()) as {
          message?: { content?: string };
          eval_count?: number;
          prompt_eval_count?: number;
        };
        const rawText = data.message?.content?.trim();
        if (!rawText) {
          lastError = `Ollama model ${model} returned an empty response.`;
          continue;
        }

        const totalTokens =
          typeof data.eval_count === "number" ||
          typeof data.prompt_eval_count === "number"
            ? (data.eval_count ?? 0) + (data.prompt_eval_count ?? 0)
            : undefined;

        return {
          rawText,
          provider: "ollama",
          model,
          totalTokens,
        };
      } catch (err) {
        lastError =
          err instanceof Error ? err.message : "Ollama request failed.";
      }
    }

    throw new Error(lastError);
  },
};
