import type { LibraryPrompt } from "./prompt-library.ts";
import type {
  SkillQualityReport,
  SkillStructuredSections,
  SkillSupportingFile,
  SkillTargetAgent,
} from "./skill.ts";

export type FinderDomainId =
  | "website"
  | "story-visual"
  | "mobile"
  | "backend-api"
  | "ai-agent"
  | "marketing"
  | "design"
  | "research-data"
  | "general";

export type FinderCoverage = "strong" | "partial" | "none";

export type FinderMissingPiece = "none" | "skill" | "prompt" | "both";

export type FinderSourceMode = "ai" | "instant-blueprint";

export interface FinderQuestionOption {
  id: string;
  label: string;
  hint?: string;
}

export interface FinderQuestion {
  id: string;
  label: string;
  helper?: string;
  type: "single" | "multi" | "text";
  required?: boolean;
  placeholder?: string;
  options?: FinderQuestionOption[];
}

export interface FinderDomainMeta {
  id: FinderDomainId;
  label: string;
  shortLabel: string;
  description: string;
  accentHex: string;
  preferredSkillCategories: string[];
  preferredPromptCategories: string[];
  defaultTargetAgent: SkillTargetAgent;
  defaultPromptPlatform: string;
  suggestedExamples: string[];
}

export interface MatchedSkillItem {
  slug: string;
  name: string;
  description: string;
  category: string;
  categorySlug: string;
  author: string;
  platforms: string[];
  tags: string[];
  uses: string[];
  downloads: number;
  githubStars: number;
  sourceUrl: string;
  repoUrl: string | null;
  license: string;
  isCurated: boolean;
  isFeatured: boolean;
  logoKey?: string;
  score: number;
  matchReasons: string[];
}

export interface MatchedPromptItem {
  prompt: LibraryPrompt;
  score: number;
  matchReasons: string[];
}

export interface GeneratedSkillBundle {
  name: string;
  slug: string;
  description: string;
  category: string;
  targetAgent: SkillTargetAgent;
  supportedAgents: string[];
  tags: string[];
  skillMd: string;
  sections: SkillStructuredSections;
  supportingFiles: SkillSupportingFile[];
  quality: SkillQualityReport;
  safetyWarnings: string[];
}

export interface GeneratedPromptBundle {
  title: string;
  summary: string;
  targetPlatform: string;
  prompt: string;
  usageTip: string;
  variables: string[];
}

export interface GeneratedPackResponse {
  domain: FinderDomainId;
  sourceMode: FinderSourceMode;
  provider?: string;
  model?: string;
  rationale: string;
  skill: GeneratedSkillBundle;
  prompt: GeneratedPromptBundle;
}

export interface FinderMatchRequest {
  idea: string;
  domain?: FinderDomainId;
  answers?: Record<string, string | string[]>;
  context?: "finder" | "storyboard";
  outputType?: "image" | "video" | "both";
  limit?: number;
}

export interface FinderMatchResponse {
  idea: string;
  detectedDomain: FinderDomainMeta;
  questions: FinderQuestion[];
  coverage: FinderCoverage;
  missing: FinderMissingPiece;
  coverageSummary: string;
  topSkillScore: number;
  topPromptScore: number;
  skills: MatchedSkillItem[];
  prompts: MatchedPromptItem[];
  recommendGenerate: boolean;
  catalogStats: {
    totalSkillsScanned: number;
    totalPromptsScanned: number;
  };
}

export interface FinderGenerateRequest {
  idea: string;
  domain?: FinderDomainId;
  answers?: Record<string, string | string[]>;
  needSkill?: boolean;
  needPrompt?: boolean;
  context?: "finder" | "storyboard";
  outputType?: "image" | "video" | "both";
  targetAgent?: SkillTargetAgent;
  targetPlatform?: string;
}

export interface FinderStarterChip {
  label: string;
  idea: string;
  domain: FinderDomainId;
}
