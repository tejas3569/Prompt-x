import { z } from "zod";

export const MAX_INPUT_LENGTH = 6000;
export const MIN_INPUT_LENGTH = 3;

export const EnhancementModeSchema = z.enum([
  "quick",
  "professional",
  "expert",
  "developer",
  "creative",
  "academic",
  "business",
]);

export const AIPlatformTargetSchema = z.enum([
  "universal",
  "chatgpt",
  "gemini",
  "claude",
  "deepseek",
  "copilot",
]);

export const OutputDetailLevelSchema = z.enum(["short", "balanced", "detailed"]);

export const WorkflowTypeSchema = z.enum(["create", "improve"]);

export const PromptCategorySchema = z.enum([
  "General",
  "Software Engineering",
  "Product & Design",
  "Marketing & Growth",
  "Content & Writing",
  "Research & Learning",
  "Business & Strategy",
  "Data & Analysis",
]);

export const AdvancedOptionsSchema = z
  .object({
    tone: z.string().trim().max(160).optional(),
    audience: z.string().trim().max(240).optional(),
    constraints: z.string().trim().max(800).optional(),
    outputFormat: z.string().trim().max(240).optional(),
    generateAlternatives: z.boolean().optional(),
  })
  .optional();

export const EnhanceRequestSchema = z.object({
  input: z
    .string()
    .trim()
    .min(MIN_INPUT_LENGTH, `Please enter at least ${MIN_INPUT_LENGTH} characters.`)
    .max(MAX_INPUT_LENGTH, `Prompt input cannot exceed ${MAX_INPUT_LENGTH} characters.`),
  mode: EnhancementModeSchema.default("professional"),
  platform: AIPlatformTargetSchema.default("universal"),
  detailLevel: OutputDetailLevelSchema.default("balanced"),
  category: PromptCategorySchema.default("General"),
  workflowType: WorkflowTypeSchema.default("create"),
  advanced: AdvancedOptionsSchema,
  regenerationSeed: z.number().int().min(0).max(1_000_000).optional(),
});

export const ImprovementItemSchema = z.object({
  category: z.enum([
    "Clarity",
    "Context",
    "Instructions",
    "Structure",
    "Missing Requirements",
  ]),
  title: z.string().trim().min(1).max(160),
  explanation: z.string().trim().min(1).max(500),
});

export const AlternativeVersionSchema = z.object({
  label: z.string().trim().min(1).max(100),
  angle: z.string().trim().min(1).max(200),
  prompt: z.string().trim().min(1).max(20000),
});

export const SavePromptRequestSchema = z.object({
  title: z.string().trim().min(1).max(160),
  original_input: z.string().trim().min(1).max(MAX_INPUT_LENGTH),
  enhanced_prompt: z.string().trim().min(1).max(25000),
  mode: EnhancementModeSchema,
  platform: AIPlatformTargetSchema,
  detail_level: OutputDetailLevelSchema,
  workflow_type: WorkflowTypeSchema.default("create"),
  category: PromptCategorySchema.default("General"),
  detected_intent: z.string().trim().max(600).nullable().optional(),
  improvements: z.array(ImprovementItemSchema).max(12).default([]),
  alternatives: z.array(AlternativeVersionSchema).max(4).default([]),
  is_saved: z.boolean().default(true),
  is_favorite: z.boolean().default(false),
});

export const UpdatePromptRequestSchema = z.object({
  title: z.string().trim().min(1).max(160).optional(),
  enhanced_prompt: z.string().trim().min(1).max(25000).optional(),
  category: PromptCategorySchema.optional(),
  is_saved: z.boolean().optional(),
  is_favorite: z.boolean().optional(),
});

export const UpdateProfileRequestSchema = z.object({
  full_name: z.string().trim().max(120).optional(),
  theme_preference: z.enum(["dark", "light", "system"]).optional(),
  default_mode: EnhancementModeSchema.optional(),
  default_platform: AIPlatformTargetSchema.optional(),
  default_detail: OutputDetailLevelSchema.optional(),
  save_history_enabled: z.boolean().optional(),
});

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "local-client";
}
