import type {
  AIProviderName,
  EnhancePromptRequest,
  EnhancePromptResponse,
} from "@/types/prompt";

export interface AIProviderCompletionInput {
  systemPrompt: string;
  userPrompt: string;
  temperature: number;
  maxTokens: number;
}

export interface AIProviderCompletionResult {
  rawText: string;
  provider: AIProviderName;
  model: string;
  totalTokens?: number;
}

export interface AIProvider {
  name: AIProviderName;
  label: string;
  isConfigured(): boolean;
  getModel(): string;
  complete(input: AIProviderCompletionInput): Promise<AIProviderCompletionResult>;
}

export interface ProviderStatusInfo {
  configured: boolean;
  activeProvider: AIProviderName | null;
  activeModel: string | null;
  availableProviders: Array<{
    name: AIProviderName;
    label: string;
    configured: boolean;
    model: string;
  }>;
  setupMessage: string | null;
}

export type EnhancementEngineOutcome =
  | {
      ok: true;
      data: EnhancePromptResponse;
    }
  | {
      ok: false;
      code: "PROVIDER_NOT_CONFIGURED" | "PROVIDER_ERROR" | "INVALID_AI_RESPONSE";
      status: number;
      message: string;
      setupHint?: string;
    };

export type EnhancePromptHandler = (
  req: EnhancePromptRequest
) => Promise<EnhancementEngineOutcome>;
