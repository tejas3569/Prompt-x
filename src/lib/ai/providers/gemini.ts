import type {
  AIProvider,
  AIProviderCompletionInput,
  AIProviderCompletionResult,
} from "@/lib/ai/types";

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

    const model = this.getModel();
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
      signal: AbortSignal.timeout(55_000),
    });

    if (!response.ok) {
      const errBody = await response.text().catch(() => "");
      throw new Error(
        `Gemini API error (${response.status}): ${errBody.slice(0, 300) || response.statusText}`
      );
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
      throw new Error("Google Gemini returned an empty completion.");
    }

    return {
      rawText,
      provider: "gemini",
      model,
      totalTokens: data.usageMetadata?.totalTokenCount,
    };
  },
};
