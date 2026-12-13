import type {
  AIProvider,
  AIProviderCompletionInput,
  AIProviderCompletionResult,
} from "@/lib/ai/types";

export const openAIProvider: AIProvider = {
  name: "openai",
  label: "OpenAI",

  isConfigured(): boolean {
    return Boolean(process.env.OPENAI_API_KEY?.trim());
  },

  getModel(): string {
    return process.env.OPENAI_MODEL?.trim() || "gpt-4o-mini";
  },

  async complete(
    input: AIProviderCompletionInput
  ): Promise<AIProviderCompletionResult> {
    const apiKey = process.env.OPENAI_API_KEY?.trim();
    if (!apiKey) {
      throw new Error("OPENAI_API_KEY is not configured.");
    }

    const baseUrl = (
      process.env.OPENAI_BASE_URL?.trim() || "https://api.openai.com/v1"
    )
      .replace(/\/+$/, "")
      .replace(/\/chat\/completions$/i, "");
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

    const response = await fetch(`${baseUrl}/chat/completions`, {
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
        `OpenAI API error (${response.status}): ${errBody.slice(0, 300) || response.statusText}`
      );
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
      usage?: { total_tokens?: number };
    };

    const rawText = data.choices?.[0]?.message?.content;
    if (!rawText) {
      throw new Error("OpenAI returned an empty completion.");
    }

    return {
      rawText,
      provider: "openai",
      model,
      totalTokens: data.usage?.total_tokens,
    };
  },
};
