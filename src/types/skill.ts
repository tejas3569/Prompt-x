export type SkillTargetAgent =
  | "Claude"
  | "Claude Code"
  | "ChatGPT"
  | "Codex"
  | "Cursor"
  | "Gemini"
  | "Windsurf"
  | "GitHub Copilot"
  | "Universal";

export type RewriteMode = "basic" | "professional" | "advanced" | "custom";

export type SkillOriginType =
  | "created"
  | "imported_rewritten"
  | "generated"
  | "imported_raw";

export type MarketplaceSort = "all" | "popular" | "recent" | "trending";

export interface SkillSupportingFile {
  path: string;
  content: string;
  role?: string;
}

export interface SkillStructuredSections {
  purpose: string;
  triggers: string[];
  instructions: string[];
  workflows: string[];
  examples: string[];
  guidelines: string[];
  outputFormat: string;
}

export interface MarketplaceCategory {
  slug: string;
  name: string;
  description: string;
  icon?: string;
}

export interface MarketplacePermissions {
  filesystem_read?: boolean;
  filesystem_write?: boolean;
  shell_exec?: boolean;
  network_access?: boolean;
  git_write?: boolean;
}

export interface MarketplaceSkillSummary {
  slug: string;
  name: string;
  description: string;
  category: string;
  categorySlug: string;
  author: string;
  owner: string;
  repo: string;
  skillPath: string;
  platforms: string[];
  tags: string[];
  artifactType: string;
  formatStandard: string;
  sourceUrl: string;
  repoUrl: string | null;
  license: string;
  githubStars: number;
  githubForks: number;
  downloads: number;
  weeklyInstalls: number;
  isPaid: boolean;
  priceAmount: number | null;
  priceCurrency: string | null;
  purchaseUrl: string | null;
  isEligibleForImport: boolean;
  eligibilityReason: string | null;
  updatedAt: string | null;
  logoKey?: string;
  uses?: string[];
  isCurated?: boolean;
  isFeatured?: boolean;
  isTrending?: boolean;
  isRecent?: boolean;
}

export interface MarketplaceSkillDetail extends MarketplaceSkillSummary {
  skillMdContent: string;
  readmeContent: string;
  permissions: MarketplacePermissions | null;
  safetyWarnings: string[];
}

export interface ParsedSkillDocument {
  name: string;
  description: string;
  category: string;
  targetAgent: SkillTargetAgent;
  supportedAgents: string[];
  tags: string[];
  license: string;
  frontmatter: Record<string, string>;
  body: string;
  sections: SkillStructuredSections;
  safetyWarnings: string[];
}

export interface SkillSourceAttribution {
  originalName: string;
  originalUrl: string | null;
  originalRepoUrl: string | null;
  originalAuthor: string | null;
  originalLicense: string | null;
  attributionText: string;
}

export interface RewrittenSkillPayload {
  name: string;
  slug: string;
  description: string;
  category: string;
  targetAgent: SkillTargetAgent;
  supportedAgents: string[];
  tags: string[];
  rewriteMode: RewriteMode;
  skillMd: string;
  sections: SkillStructuredSections;
  supportingFiles: SkillSupportingFile[];
  transformationSummary: string[];
  attribution: SkillSourceAttribution;
  safetyWarnings: string[];
  provider: string;
  model: string;
}

export interface GeneratedSkillPayload {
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
  safetyWarnings: string[];
  enhancedPrompt?: string;
  detectedIntent?: string;
  provider: string;
  model: string;
}

export interface SkillwickSkill {
  id: string;
  user_id: string;
  slug: string;
  name: string;
  description: string;
  category: string;
  target_agent: string;
  supported_agents: string[];
  tags: string[];
  origin_type: SkillOriginType;
  rewrite_mode: RewriteMode | null;
  skill_md: string;
  supporting_files: SkillSupportingFile[];
  structured_sections: Partial<SkillStructuredSections>;
  original_source_name: string | null;
  original_source_url: string | null;
  original_repo_url: string | null;
  original_author: string | null;
  original_license: string | null;
  attribution_text: string | null;
  quality_score: number | null;
  safety_warnings: string[];
  version_number: number;
  is_favorite: boolean;
  is_archived: boolean;
  created_at: string;
  updated_at: string;
}

export interface SkillVersionRecord {
  id: string;
  skill_id: string;
  user_id: string;
  version_number: number;
  name: string;
  description: string;
  skill_md: string;
  supporting_files: SkillSupportingFile[];
  change_note: string;
  created_at: string;
}

export interface SkillImportLogRecord {
  id: string;
  user_id: string;
  source_type: "mdskills" | "github" | "file" | "manual";
  original_name: string;
  original_url: string | null;
  original_license: string | null;
  transformed_skill_id: string | null;
  transformed_name: string | null;
  rewrite_mode: string | null;
  status: "completed" | "failed" | "skipped";
  created_at: string;
}

export interface SkillQualityReport {
  overallScore: number;
  dimensions: {
    clarity: number;
    triggerPrecision: number;
    workflowDepth: number;
    examplesCoverage: number;
    safetyHygiene: number;
  };
  strengths: string[];
  gaps: string[];
  recommendations: string[];
}

export interface SkillCompatibilityReport {
  targetAgent: SkillTargetAgent;
  compatibleAgents: Array<{
    agent: string;
    score: number;
    status: "optimal" | "compatible" | "needs-adaptation";
    notes: string;
  }>;
  summary: string;
}

export interface SkillNameSuggestion {
  name: string;
  slug: string;
  tagline: string;
}
