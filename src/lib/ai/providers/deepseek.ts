import type {
  AIProvider,
  AIProviderCompletionInput,
  AIProviderCompletionResult,
} from "@/lib/ai/types";

export const deepseekProvider: AIProvider = {
  name: "deepseek",
  label: "DeepSeek",

  isConfigured(): boolean {
    return Boolean(process.env.DEEPSEEK_API_KEY?.trim());
  },

  getModel(): string {
    return process.env.DEEPSEEK_MODEL?.trim() || "deepseek-chat";
  },

  async complete(
    input: AIProviderCompletionInput
  ): Promise<AIProviderCompletionResult> {
    const apiKey = process.env.DEEPSEEK_API_KEY?.trim();
    if (!apiKey) {
      throw new Error("DEEPSEEK_API_KEY is not configured.");
    }

    const model = this.getModel();

    const response = await fetch("https://api.deepseek.com/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: input.temperature,
        max_tokens: input.maxTokens,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: input.systemPrompt },
          { role: "user", content: input.userPrompt },
        ],
      }),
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
