import { z } from "zod";

export const SkillTargetAgentSchema = z.enum([
  "Claude",
  "Claude Code",
  "ChatGPT",
  "Codex",
  "Cursor",
  "Gemini",
  "Windsurf",
  "GitHub Copilot",
  "Universal",
]);

export const RewriteModeSchema = z.enum([
  "basic",
  "professional",
  "advanced",
  "custom",
]);

export const SkillOriginTypeSchema = z.enum([
  "created",
  "imported_rewritten",
  "generated",
  "imported_raw",
]);

export const SupportingFileSchema = z.object({
  path: z
    .string()
    .trim()
    .min(1)
    .max(160)
    .refine(
      (val) => !val.includes("..") && !val.startsWith("/") && !val.includes("\\"),
      "Supporting file path must be a safe relative path."
    ),
  content: z.string().max(40000),
  role: z.string().trim().max(80).optional(),
});

export const SafeHttpUrlSchema = z
  .string()
  .trim()
  .max(600)
  .refine((val) => {
    try {
      const parsed = new URL(val);
      return (
        (parsed.protocol === "https:" || parsed.protocol === "http:") &&
        !parsed.username &&
        !parsed.password
      );
    } catch {
      return false;
    }
  }, "Only valid http:// or https:// URLs are allowed.");

export function isSafeHttpUrl(url: string | null | undefined): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export const RewriteSkillRequestSchema = z.object({
  originalName: z.string().trim().min(1, "Original skill name is required.").max(160),
  originalDescription: z.string().trim().max(2000).default(""),
  originalContent: z
    .string()
    .trim()
    .min(15, "Original skill content is too short to transform.")
    .max(40000, "Original skill content exceeds 40,000 characters."),
  category: z.string().trim().max(80).default("General"),
  targetAgent: SkillTargetAgentSchema.default("Universal"),
  rewriteMode: RewriteModeSchema.default("professional"),
  customInstructions: z.string().trim().max(2000).optional(),
  originalSourceName: z.string().trim().max(120).optional(),
  originalSourceUrl: SafeHttpUrlSchema.nullable().optional(),
  originalRepoUrl: SafeHttpUrlSchema.nullable().optional(),
  originalAuthor: z.string().trim().max(120).nullable().optional(),
  originalLicense: z.string().trim().max(120).nullable().optional(),
  existingNames: z.array(z.string().trim().max(160)).max(250).default([]),
});

export const GenerateSkillRequestSchema = z.object({
  prompt: z
    .string()
    .trim()
    .min(8, "Describe the skill goal in at least 8 characters.")
    .max(6000, "Skill description cannot exceed 6,000 characters."),
  targetAgent: SkillTargetAgentSchema.default("Universal"),
  category: z.string().trim().max(80).default("General"),
  includeSupportingFiles: z.boolean().default(true),
  complexity: z.enum(["focused", "standard", "comprehensive"]).default("standard"),
  existingNames: z.array(z.string().trim().max(160)).max(250).default([]),
});

export const ImportSkillSourceSchema = z.discriminatedUnion("sourceType", [
  z.object({
    sourceType: z.literal("mdskills"),
    slug: z
      .string()
      .trim()
      .min(1)
      .max(160)
      .regex(/^[a-zA-Z0-9._-]+$/, "Invalid mdskills.ai skill slug."),
  }),
  z.object({
    sourceType: z.literal("github"),
    repoUrl: z
      .string()
      .trim()
      .url("Enter a valid GitHub repository or file URL.")
      .refine((url) => {
        try {
          const parsed = new URL(url);
          return (
            parsed.protocol === "https:" &&
            !parsed.username &&
            !parsed.password &&
            !parsed.port &&
            (parsed.hostname === "github.com" ||
              parsed.hostname === "raw.githubusercontent.com")
          );
        } catch {
          return false;
        }
      }, "Only public https://github.com or https://raw.githubusercontent.com URLs are allowed."),
  }),
  z.object({
    sourceType: z.literal("file"),
    filename: z.string().trim().min(1).max(160),
    content: z.string().trim().max(60000).optional(),
    compressedGzipBase64: z.string().max(1_500_000).optional(),
  }).refine(
    (val) =>
      (typeof val.content === "string" && val.content.length >= 10) ||
      (typeof val.compressedGzipBase64 === "string" &&
        val.compressedGzipBase64.length >= 12),
    "Provide valid SKILL.md content or compressed upload payload."
  ),
]);

export const SaveSkillRequestSchema = z.object({
  name: z.string().trim().min(2).max(140),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(140)
    .regex(/^[a-z0-9-]+$/)
    .optional(),
  description: z.string().trim().max(1200).default(""),
  category: z.string().trim().max(80).default("General"),
  target_agent: SkillTargetAgentSchema.default("Universal"),
  supported_agents: z.array(z.string().trim().max(60)).max(20).default([]),
  tags: z.array(z.string().trim().max(50)).max(25).default([]),
  origin_type: SkillOriginTypeSchema.default("created"),
  rewrite_mode: RewriteModeSchema.nullable().optional(),
  skill_md: z.string().trim().min(10).max(60000),
  supporting_files: z.array(SupportingFileSchema).max(12).default([]),
  structured_sections: z.record(z.string(), z.unknown()).default({}),
  original_source_name: z.string().trim().max(120).nullable().optional(),
  original_source_url: SafeHttpUrlSchema.nullable().optional(),
  original_repo_url: SafeHttpUrlSchema.nullable().optional(),
  original_author: z.string().trim().max(120).nullable().optional(),
  original_license: z.string().trim().max(120).nullable().optional(),
  attribution_text: z.string().trim().max(600).nullable().optional(),
  quality_score: z.number().int().min(0).max(100).nullable().optional(),
  safety_warnings: z.array(z.string().trim().max(300)).max(20).default([]),
  is_favorite: z.boolean().default(false),
  change_note: z.string().trim().max(240).default("Initial version"),
});

export const UpdateSkillRequestSchema = z.object({
  name: z.string().trim().min(2).max(140).optional(),
  description: z.string().trim().max(1200).optional(),
  category: z.string().trim().max(80).optional(),
  target_agent: SkillTargetAgentSchema.optional(),
  supported_agents: z.array(z.string().trim().max(60)).max(20).optional(),
  tags: z.array(z.string().trim().max(50)).max(25).optional(),
  skill_md: z.string().trim().min(10).max(60000).optional(),
  supporting_files: z.array(SupportingFileSchema).max(12).optional(),
  is_favorite: z.boolean().optional(),
  is_archived: z.boolean().optional(),
  change_note: z.string().trim().max(240).optional(),
  restore_version_id: z.string().uuid().optional(),
});

export const SkillToolActionSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("analyze"),
    name: z.string().trim().min(1).max(160),
    skillMd: z.string().trim().min(10).max(50000),
    targetAgent: SkillTargetAgentSchema.default("Universal"),
  }),
  z.object({
    action: z.literal("improve"),
    name: z.string().trim().min(1).max(160),
    skillMd: z.string().trim().min(10).max(50000),
    targetAgent: SkillTargetAgentSchema.default("Universal"),
    focus: z.string().trim().max(600).optional(),
  }),
  z.object({
    action: z.literal("compatibility"),
    name: z.string().trim().min(1).max(160),
    skillMd: z.string().trim().min(10).max(50000),
    targetAgent: SkillTargetAgentSchema.default("Universal"),
  }),
  z.object({
    action: z.literal("suggest_names"),
    topic: z.string().trim().min(3).max(800),
    category: z.string().trim().max(80).default("General"),
    existingNames: z.array(z.string().trim().max(160)).max(250).default([]),
  }),
  z.object({
    action: z.literal("translate"),
    name: z.string().trim().min(1).max(160),
    skillMd: z.string().trim().min(10).max(50000),
    targetLanguage: z.string().trim().min(2).max(60),
  }),
]);
