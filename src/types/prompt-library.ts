export type PromptLibraryLLM =
  | "claude"
  | "chatgpt"
  | "gemini"
  | "deepseek"
  | "perplexity"
  | "grok"
  | "copilot"
  | "llama";

export type PromptLibraryCategory =
  | "coding"
  | "analysis"
  | "marketing"
  | "writing"
  | "startups"
  | "email"
  | "legal"
  | "studying"
  | "design"
  | "image"
  | "data"
  | "productivity";

export type PromptLibraryTool =
  | "artifacts"
  | "deep-research"
  | "extended-thinking"
  | "code-agent"
  | "image-editor"
  | "structured-json"
  | "writing-voice"
  | "workflow";

export type PromptDifficulty = "Starter" | "Pro" | "Expert";

export type PromptSourceType = "skillwick" | "community-cc0";

export type PromptLibrarySort = "featured" | "popular" | "newest" | "title";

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
  /** Compatible AI target in Skillwick Prompt Enhancer */
  studioPlatform?: "universal" | "chatgpt" | "gemini" | "claude" | "deepseek" | "copilot";
  /** Compatible category in Skillwick Prompt Enhancer */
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
  studioCategory: NonNullable<LibraryPrompt["studioCategory"]>;
}

export interface PromptLLMMeta {
  id: PromptLibraryLLM;
  label: string;
  shortLabel: string;
  models: string;
  accentHex: string;
  tagline: string;
  studioPlatform: NonNullable<LibraryPrompt["studioPlatform"]>;
}

export interface PromptToolMeta {
  id: PromptLibraryTool;
  label: string;
  shortLabel: string;
  description: string;
}

export interface PromptCatalogQuery {
  q?: string;
  category?: PromptLibraryCategory | "all";
  llm?: PromptLibraryLLM | "all";
  tool?: PromptLibraryTool | "all";
  source?: PromptSourceType | "all";
  difficulty?: PromptDifficulty | "all";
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
}
