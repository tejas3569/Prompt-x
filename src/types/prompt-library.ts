export type PromptLibraryLLM =
  | "claude"
  | "chatgpt"
  | "gemini"
  | "deepseek"
  | "perplexity"
  | "grok"
  | "copilot"
  | "llama"
  | "image-models"
  | "video-models";

export type PromptLibraryCategory =
  | "web-dev"
  | "ui-design"
  | "image"
  | "video"
  | "coding"
  | "agents"
  | "analysis"
  | "marketing"
  | "writing"
  | "startups"
  | "email"
  | "legal"
  | "studying"
  | "data"
  | "productivity"
  | "career";

export type PromptLibraryTool =
  | "artifacts"
  | "extended-thinking"
  | "deep-research"
  | "code-agent"
  | "image-gen"
  | "video-script"
  | "ui-motion"
  | "structured-json"
  | "writing-voice"
  | "workflow";

export type PromptModifierId =
  | "concise"
  | "detailed"
  | "step-by-step"
  | "examples"
  | "beginner";

export type PromptDifficulty = "Starter" | "Pro" | "Expert";

export type PromptSourceType = "skillwick" | "community-cc0";

export type PromptLibrarySort = "featured" | "trending" | "popular" | "templated" | "title";

export interface PromptVariable {
  key: string;
  label: string;
  placeholder: string;
  defaultValue?: string;
  multiline?: boolean;
}

export interface LibraryPrompt {
  id: string;
  slug: string;
  title: string;
  summary: string;
  prompt: string;
  category: PromptLibraryCategory;
  llms: PromptLibraryLLM[];
  primaryLlm: PromptLibraryLLM;
  tools: PromptLibraryTool[];
  tags: string[];
  variables: PromptVariable[];
  difficulty: PromptDifficulty;
  source: PromptSourceType;
  sourceLabel: string;
  author: string;
  isFeatured: boolean;
  isTrending: boolean;
  popularity: number;
  estimatedTokens: number;
  proTip?: string;
  exampleOutput?: string;
  studioPlatform?: "universal" | "chatgpt" | "gemini" | "claude" | "deepseek" | "copilot";
  studioCategory?:
    | "General"
    | "Software Engineering"
    | "Product & Design"
    | "Marketing & Growth"
    | "Content & Writing"
    | "Research & Learning"
    | "Business & Strategy"
    | "Data & Analysis";
}

export interface PromptCategoryMeta {
  id: PromptLibraryCategory;
  label: string;
  shortLabel: string;
  description: string;
  accentHex: string;
  group: "Build & Create" | "Strategy & Growth" | "Knowledge & Ops";
  studioCategory: NonNullable<LibraryPrompt["studioCategory"]>;
}

export interface PromptLLMMeta {
  id: PromptLibraryLLM;
  label: string;
  shortLabel: string;
  models: string;
  accentHex: string;
  tagline: string;
  kind: "text" | "media";
  studioPlatform: NonNullable<LibraryPrompt["studioPlatform"]>;
}

export interface PromptToolMeta {
  id: PromptLibraryTool;
  label: string;
  shortLabel: string;
  description: string;
}

export interface PromptCollectionPreset {
  id: string;
  label: string;
  description: string;
  accentHex: string;
  categories: PromptLibraryCategory[];
  llms?: PromptLibraryLLM[];
}

export interface PromptCatalogQuery {
  q?: string;
  category?: PromptLibraryCategory | "all";
  categories?: PromptLibraryCategory[];
  llm?: PromptLibraryLLM | "all";
  tool?: PromptLibraryTool | "all";
  source?: PromptSourceType | "all";
  difficulty?: PromptDifficulty | "all";
  onlyTemplated?: boolean;
  sort?: PromptLibrarySort;
  onlySaved?: boolean;
  savedIds?: string[];
  page?: number;
  pageSize?: number;
}

export interface PromptCatalogResult {
  items: LibraryPrompt[];
  totalMatched: number;
  totalCatalog: number;
  page: number;
  pageSize: number;
  totalPages: number;
  categoryCounts: Record<string, number>;
  llmCounts: Record<string, number>;
  toolCounts: Record<string, number>;
  sourceCounts: Record<PromptSourceType, number>;
  templatedCount: number;
}
