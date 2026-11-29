import { anthropicProvider } from "./providers/anthropic.ts";
import { deepseekProvider } from "./providers/deepseek.ts";
import { geminiProvider } from "./providers/gemini.ts";
import { openAIProvider } from "./providers/openai.ts";
import type { AIProvider, ProviderStatusInfo } from "./types.ts";
import type { AIProviderName } from "../../types/prompt.ts";

const PROVIDERS: Record<AIProviderName, AIProvider> = {
  openai: openAIProvider,
  gemini: geminiProvider,
  anthropic: anthropicProvider,
  deepseek: deepseekProvider,
};

const AUTO_ORDER: AIProviderName[] = ["openai", "gemini", "anthropic", "deepseek"];

export const SETUP_REQUIRED_MESSAGE =
  "No AI provider API key is configured on the server yet. Add OPENAI_API_KEY, GEMINI_API_KEY, ANTHROPIC_API_KEY, or DEEPSEEK_API_KEY to .env.local and restart the server to enable live prompt enhancement.";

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
