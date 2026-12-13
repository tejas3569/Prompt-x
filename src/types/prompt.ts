export type EnhancementMode =
  | "quick"
  | "professional"
  | "expert"
  | "developer"
  | "creative"
  | "academic"
  | "business";

export type AIPlatformTarget =
  | "universal"
  | "chatgpt"
  | "gemini"
  | "claude"
  | "deepseek"
  | "copilot";

export type OutputDetailLevel = "short" | "balanced" | "detailed";

export type WorkflowType = "create" | "improve";

export type PromptCategory =
  | "General"
  | "Software Engineering"
  | "Product & Design"
  | "Marketing & Growth"
  | "Content & Writing"
  | "Research & Learning"
  | "Business & Strategy"
  | "Data & Analysis";

export type AIProviderName =
  | "openai"
  | "gemini"
  | "openrouter"
  | "anthropic"
  | "deepseek";

export interface ImprovementItem {
  category:
    | "Clarity"
    | "Context"
    | "Instructions"
    | "Structure"
    | "Missing Requirements";
  title: string;
  explanation: string;
}

export interface AlternativePromptVersion {
  label: string;
  angle: string;
  prompt: string;
}

export interface AdvancedEnhancementOptions {
  tone?: string;
  audience?: string;
  constraints?: string;
  outputFormat?: string;
  generateAlternatives?: boolean;
}

export interface EnhancePromptRequest {
  input: string;
  mode: EnhancementMode;
  platform: AIPlatformTarget;
  detailLevel: OutputDetailLevel;
  category: PromptCategory;
  workflowType: WorkflowType;
  advanced?: AdvancedEnhancementOptions;
  regenerationSeed?: number;
}

export interface EnhancePromptResponse {
  title: string;
  detectedIntent: string;
  enhancedPrompt: string;
  improvements: ImprovementItem[];
  alternatives: AlternativePromptVersion[];
  provider: AIProviderName;
  model: string;
  estimatedTokens: number;
}

export interface SavedPromptRecord {
  id: string;
  user_id: string;
  title: string;
  original_input: string;
  enhanced_prompt: string;
  mode: EnhancementMode;
  platform: AIPlatformTarget;
  detail_level: OutputDetailLevel;
  workflow_type: WorkflowType;
  category: PromptCategory;
  detected_intent: string | null;
  improvements: ImprovementItem[];
  alternatives: AlternativePromptVersion[];
  is_saved: boolean;
  is_favorite: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserProfile {
  id: string;
  email: string | null;
  full_name: string | null;
  avatar_url: string | null;
  theme_preference: "dark" | "light" | "system";
  default_mode: EnhancementMode;
  default_platform: AIPlatformTarget;
  default_detail: OutputDetailLevel;
  save_history_enabled: boolean;
  created_at?: string;
  updated_at?: string;
}
