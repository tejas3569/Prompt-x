import {
  buildArchitectPrompts,
  parseStructuredAIOutput,
} from "@/lib/ai/prompt-architect";
import {
  completeWithFallback,
  getProviderStatus,
  resolveActiveProvider,
} from "@/lib/ai/registry";
import type { EnhancePromptHandler, EnhancementEngineOutcome } from "@/lib/ai/types";
import type { EnhancePromptRequest } from "@/types/prompt";

export const enhancePromptWithAI: EnhancePromptHandler = async (
  req: EnhancePromptRequest
): Promise<EnhancementEngineOutcome> => {
  const provider = resolveActiveProvider();
  if (!provider) {
    const status = getProviderStatus();
    return {
      ok: false,
      code: "PROVIDER_NOT_CONFIGURED",
      status: 503,
      message:
        status.setupMessage ??
        "AI provider is not configured on the server.",
      setupHint:
        "Copy .env.example to .env.local and add OPENAI_API_KEY, GEMINI_API_KEY, ANTHROPIC_API_KEY, or DEEPSEEK_API_KEY.",
    };
  }

  const { systemPrompt, userPrompt, temperature, maxTokens } =
    buildArchitectPrompts(req);

  try {
    const completion = await completeWithFallback({
      systemPrompt,
      userPrompt,
      temperature,
      maxTokens,
    });

    const structured = parseStructuredAIOutput(completion.rawText);
    if (!structured) {
      return {
        ok: false,
        code: "INVALID_AI_RESPONSE",
        status: 502,
        message:
          "The AI provider returned an unexpected response format. Please retry.",
      };
    }

    const estimatedTokens =
      completion.totalTokens ??
      Math.max(1, Math.round(structured.enhancedPrompt.length / 4));

    return {
      ok: true,
      data: {
        title: structured.title,
        detectedIntent: structured.detectedIntent,
        enhancedPrompt: structured.enhancedPrompt,
        improvements: structured.improvements,
        alternatives: structured.alternatives,
        provider: completion.provider,
        model: completion.model,
        estimatedTokens,
      },
    };
  } catch (error) {
    const rawMsg =
      error instanceof Error ? error.message : "Unknown AI provider error";

    // Avoid leaking sensitive credentials in error messages
    const safeMsg = rawMsg
      .replace(/sk-[a-zA-Z0-9_-]+/g, "[REDACTED]")
      .replace(/gsk_[a-zA-Z0-9_-]+/g, "[REDACTED]")
      .replace(/AIza[a-zA-Z0-9_-]+/g, "[REDACTED]")
      .replace(/AQ\.[a-zA-Z0-9_-]+/g, "[REDACTED]");

    if (safeMsg.includes("User location is not supported for the API use")) {
      return {
        ok: false,
        code: "PROVIDER_ERROR",
        status: 502,
        message: "A configured AI provider rejected requests from this server's hosting region.",
        setupHint:
          "Host the app in a supported region (such as Vercel US/EU), or configure an OpenAI-compatible provider (OpenAI, OpenRouter, Groq) or Anthropic/DeepSeek in .env.local.",
      };
    }

    return {
      ok: false,
      code: "PROVIDER_ERROR",
      status: 502,
      message: `All configured AI providers failed right now: ${safeMsg}`,
    };
  }
};
