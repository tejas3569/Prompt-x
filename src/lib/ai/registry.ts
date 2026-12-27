import { anthropicProvider } from "./providers/anthropic.ts";
import { deepseekProvider } from "./providers/deepseek.ts";
import { geminiProvider } from "./providers/gemini.ts";
import { openAIProvider } from "./providers/openai.ts";
import { openRouterProvider } from "./providers/openrouter.ts";
import type {
  AIProvider,
  AIProviderCompletionInput,
  AIProviderCompletionResult,
  ProviderStatusInfo,
} from "./types.ts";
import type { AIProviderName } from "../../types/prompt.ts";

const PROVIDERS: Record<AIProviderName, AIProvider> = {
  openai: openAIProvider,
  gemini: geminiProvider,
  openrouter: openRouterProvider,
  anthropic: anthropicProvider,
  deepseek: deepseekProvider,
};

// Primary order: OpenAI-compatible (Groq) -> Gemini -> OpenRouter (free) -> Anthropic -> DeepSeek.
const AUTO_ORDER: AIProviderName[] = [
  "openai",
  "gemini",
  "openrouter",
  "anthropic",
  "deepseek",
];

const providerCooldownUntil = new Map<AIProviderName, number>();
const COOLDOWN_MS = 10 * 60 * 1000;

export const SETUP_REQUIRED_MESSAGE =
  "No AI provider API key is configured on the server yet. Add OPENAI_API_KEY, GEMINI_API_KEY, ANTHROPIC_API_KEY, or DEEPSEEK_API_KEY to .env.local and restart the server to enable live prompt enhancement.";

export function resetProviderCooldowns(): void {
  providerCooldownUntil.clear();
}

export function resolveActiveProvider(): AIProvider | null {
  const preferred = process.env.AI_PROVIDER?.trim().toLowerCase() as
    | AIProviderName
    | undefined;

  if (preferred && preferred in PROVIDERS) {
    const chosen = PROVIDERS[preferred];
    if (chosen.isConfigured()) {
      return chosen;
    }
    return null;
  }

  for (const name of AUTO_ORDER) {
    if (PROVIDERS[name].isConfigured()) {
      return PROVIDERS[name];
    }
  }

  return null;
}

export function resolveProviderChain(): AIProvider[] {
  const primary = resolveActiveProvider();
  if (!primary) return [];

  const chain: AIProvider[] = [];
  const now = Date.now();
  const preferred = process.env.AI_PROVIDER?.trim().toLowerCase() as
    | AIProviderName
    | undefined;

  const isCoolingDown = (name: AIProviderName) => {
    const until = providerCooldownUntil.get(name);
    return typeof until === "number" && until > now;
  };

  if (!isCoolingDown(primary.name)) {
    chain.push(primary);
  }

  for (const name of AUTO_ORDER) {
    const candidate = PROVIDERS[name];
    if (
      candidate.name !== primary.name &&
      candidate.isConfigured() &&
      !isCoolingDown(candidate.name)
    ) {
      chain.push(candidate);
    }
  }

  // If every configured provider is cooling down, fall back to primary (then others) so requests still attempt recovery
  if (chain.length === 0) {
    chain.push(primary);
    for (const name of AUTO_ORDER) {
      const candidate = PROVIDERS[name];
      if (candidate.name !== primary.name && candidate.isConfigured()) {
        chain.push(candidate);
      }
    }
  }

  // Keep preferred provider as final last-resort fallback if it was skipped due to cooldown
  if (preferred === primary.name && !chain.some((p) => p.name === primary.name)) {
    chain.push(primary);
  }

  return chain;
}

function redactSecretTokens(raw: string): string {
  return raw
    .replace(/sk-[a-zA-Z0-9_-]+/g, "[REDACTED]")
    .replace(/gsk_[a-zA-Z0-9_-]+/g, "[REDACTED]")
    .replace(/AIza[a-zA-Z0-9_-]+/g, "[REDACTED]")
    .replace(/AQ\.[a-zA-Z0-9_-]+/g, "[REDACTED]");
}

function shouldCoolDownProvider(msg: string): boolean {
  const lower = msg.toLowerCase();
  return (
    msg.includes("429") ||
    msg.includes("402") ||
    msg.includes("403") ||
    msg.includes("401") ||
    lower.includes("quota") ||
    lower.includes("rate") ||
    lower.includes("credit balance") ||
    lower.includes("insufficient balance") ||
    lower.includes("insufficient_quota") ||
    lower.includes("billing") ||
    msg.includes("User location is not supported") ||
    lower.includes("api key not valid")
  );
}

export async function completeWithFallback(
  input: AIProviderCompletionInput,
  override?: AIProvider
): Promise<AIProviderCompletionResult> {
  if (override) {
    return override.complete(input);
  }

  const chain = resolveProviderChain();
  if (chain.length === 0) {
    throw new Error(SETUP_REQUIRED_MESSAGE);
  }

  let lastErr: unknown = null;
  for (const provider of chain) {
    try {
      return await provider.complete(input);
    } catch (err) {
      lastErr = err;
      const msg = redactSecretTokens(err instanceof Error ? err.message : String(err));
      console.warn(
        `[AI Fallback] Provider "${provider.name}" (${provider.getModel()}) failed; trying next provider. Reason: ${msg.slice(0, 220)}`
      );
      if (shouldCoolDownProvider(msg)) {
        providerCooldownUntil.set(provider.name, Date.now() + COOLDOWN_MS);
      }
    }
  }

  throw lastErr instanceof Error
    ? new Error(redactSecretTokens(lastErr.message))
    : new Error("All configured AI providers failed.");
}

export function getProviderStatus(): ProviderStatusInfo {
  const active = resolveActiveProvider();
  const preferred = process.env.AI_PROVIDER?.trim().toLowerCase();

  let setupMessage: string | null = null;
  if (!active) {
    if (preferred && preferred in PROVIDERS) {
      setupMessage = `AI_PROVIDER is set to "${preferred}", but its API key is missing in .env.local. Add the corresponding API key or clear AI_PROVIDER to auto-detect another key.`;
    } else {
      setupMessage = SETUP_REQUIRED_MESSAGE;
    }
  }

  return {
    configured: Boolean(active),
    activeProvider: active?.name ?? null,
    activeModel: active?.getModel() ?? null,
    availableProviders: AUTO_ORDER.map((name) => ({
      name,
      label: PROVIDERS[name].label,
      configured: PROVIDERS[name].isConfigured(),
      model: PROVIDERS[name].getModel(),
    })),
    setupMessage,
  };
}
