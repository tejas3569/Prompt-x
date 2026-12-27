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

export const anthropicProvider: AIProvider = {
  name: "anthropic",
  label: "Anthropic Claude",

  isConfigured(): boolean {
    return Boolean(cleanEnv(process.env.ANTHROPIC_API_KEY));
  },

  getModel(): string {
    return cleanEnv(process.env.ANTHROPIC_MODEL) || "claude-3-5-haiku-latest";
  },

  async complete(
    input: AIProviderCompletionInput
  ): Promise<AIProviderCompletionResult> {
    const apiKey = cleanEnv(process.env.ANTHROPIC_API_KEY);
    if (!apiKey) {
      throw new Error("ANTHROPIC_API_KEY is not configured.");
    }

    const model = this.getModel();

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model,
        max_tokens: input.maxTokens,
        temperature: input.temperature,
        system: input.systemPrompt,
        messages: [{ role: "user", content: input.userPrompt }],
      }),
      signal: AbortSignal.timeout(26_000),
    });

    if (!response.ok) {
      const errBody = await response.text().catch(() => "");
      throw new Error(
        `Anthropic API error (${response.status}): ${errBody.slice(0, 300) || response.statusText}`
      );
    }

    const data = (await response.json()) as {
      content?: Array<{ type?: string; text?: string }>;
      usage?: { input_tokens?: number; output_tokens?: number };
    };

    const rawText = data.content?.find((block) => block.type === "text")?.text;
    if (!rawText) {
      throw new Error("Anthropic returned an empty completion.");
    }

    const totalTokens =
      (data.usage?.input_tokens ?? 0) + (data.usage?.output_tokens ?? 0);

    return {
      rawText,
      provider: "anthropic",
      model,
      totalTokens: totalTokens > 0 ? totalTokens : undefined,
    };
  },
};
