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

export const deepseekProvider: AIProvider = {
  name: "deepseek",
  label: "DeepSeek",

  isConfigured(): boolean {
    return Boolean(cleanEnv(process.env.DEEPSEEK_API_KEY));
  },

  getModel(): string {
    return cleanEnv(process.env.DEEPSEEK_MODEL) || "deepseek-chat";
  },

  async complete(
    input: AIProviderCompletionInput
  ): Promise<AIProviderCompletionResult> {
    const apiKey = cleanEnv(process.env.DEEPSEEK_API_KEY);
    if (!apiKey) {
      throw new Error("DEEPSEEK_API_KEY is not configured.");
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

    const response = await fetch("https://api.deepseek.com/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(55_000),
    });

    if (!response.ok) {
      const errBody = await response.text().catch(() => "");
      throw new Error(
        `DeepSeek API error (${response.status}): ${errBody.slice(0, 300) || response.statusText}`
      );
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
      usage?: { total_tokens?: number };
    };

    const rawText = data.choices?.[0]?.message?.content;
    if (!rawText) {
      throw new Error("DeepSeek returned an empty completion.");
    }

    return {
      rawText,
      provider: "deepseek",
      model,
      totalTokens: data.usage?.total_tokens,
    };
  },
};
