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

export const openRouterProvider: AIProvider = {
  name: "openrouter",
  label: "OpenRouter (Free)",

  isConfigured(): boolean {
    return Boolean(cleanEnv(process.env.OPENROUTER_API_KEY));
  },

  getModel(): string {
    return cleanEnv(process.env.OPENROUTER_MODEL) || "openrouter/free";
  },

  async complete(
    input: AIProviderCompletionInput
  ): Promise<AIProviderCompletionResult> {
    const apiKey = cleanEnv(process.env.OPENROUTER_API_KEY);
    if (!apiKey) {
      throw new Error("OPENROUTER_API_KEY is not configured.");
    }

    const model = this.getModel();
    const expectsXml =
      input.systemPrompt.includes("<IMPROVED_SKILL_MD>") ||
      input.systemPrompt.includes("<TRANSLATED_SKILL_MD>");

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

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      "X-Title": "Skillwick AI",
    };
    const siteUrl = cleanEnv(process.env.NEXT_PUBLIC_APP_URL);
    if (siteUrl) {
      headers["HTTP-Referer"] = siteUrl;
    }

    let response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(55_000),
    });

    // Some free community models on OpenRouter reject response_format: json_object; retry without it
    if (!response.ok && body.response_format && (response.status === 400 || response.status === 422)) {
      delete body.response_format;
      response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers,
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(55_000),
      });
    }

    if (!response.ok) {
      const errBody = await response.text().catch(() => "");
      throw new Error(
        `OpenRouter API error (${response.status}): ${errBody.slice(0, 300) || response.statusText}`
      );
    }

    const data = (await response.json()) as {
      model?: string;
      choices?: Array<{ message?: { content?: string } }>;
      usage?: { total_tokens?: number };
    };

    const rawText = data.choices?.[0]?.message?.content;
    if (!rawText) {
      throw new Error("OpenRouter returned an empty completion.");
    }

    return {
      rawText,
      provider: "openrouter",
      model: data.model || model,
      totalTokens: data.usage?.total_tokens,
    };
  },
};
