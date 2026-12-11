import { NextResponse } from "next/server";
import { enhancePromptWithAI } from "@/lib/ai/engine";
import { resolveActiveProvider } from "@/lib/ai/registry";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { GenerateSkillRequestSchema } from "@/lib/security/skill-validation";
import { parseRequestJsonBody, unexpectedApiErrorResponse } from "@/lib/security/api-error";
import { getClientIp } from "@/lib/security/validation";
import { generateSkillWithAI } from "@/lib/skills/ai-skills";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type {
  AIPlatformTarget,
  OutputDetailLevel,
  PromptCategory,
} from "@/types/prompt";
import type { SkillTargetAgent } from "@/types/skill";

export const maxDuration = 60;

function mapAgentToPromptPlatform(agent: SkillTargetAgent): AIPlatformTarget {
  if (agent === "Claude" || agent === "Claude Code") return "claude";
  if (agent === "ChatGPT" || agent === "Codex") return "chatgpt";
  if (agent === "Gemini") return "gemini";
  if (agent === "GitHub Copilot") return "copilot";
  return "universal";
}

function mapSkillCategoryToPromptCategory(category: string): PromptCategory {
  switch (category) {
    case "Web & Frontend":
    case "API & Backend":
    case "DevOps & Cloud":
    case "Databases":
    case "Security":
    case "Testing & QA":
    case "Git & Workflow":
    case "Mobile":
      return "Software Engineering";
    case "Design & Creative":
      return "Product & Design";
    case "Data & Analytics":
      return "Data & Analysis";
    case "Writing & Docs":
    case "Documents":
      return "Content & Writing";
    case "Productivity":
      return "Business & Strategy";
    default:
      return "General";
  }
}

export async function POST(request: Request) {
  try {
  const parsedJson = await parseRequestJsonBody(request);
  if (!parsedJson.ok) return parsedJson.response;
  const body = parsedJson.body;

  const parsed = GenerateSkillRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid generation request." },
      { status: 400 }
    );
  }

  const supabase = await createSupabaseServerClient();
  let userId: string | null = null;
  let dbExistingNames: string[] = [];

  if (supabase) {
    const { data } = await supabase.auth.getUser().catch(() => ({
      data: { user: null },
    }));
    userId = data.user?.id ?? null;
    if (userId) {
      const { data: rows } = await supabase
        .from("skills")
        .select("name")
        .eq("user_id", userId)
        .limit(200);
      if (Array.isArray(rows)) {
        dbExistingNames = rows.map((r) => String(r.name ?? "")).filter(Boolean);
      }
    }
  }

  const rateKey = userId ? `skill-gen:${userId}` : `skill-gen:${getClientIp(request)}`;
  const rate = checkRateLimit(rateKey);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: rate.reason ?? "Too many generation requests." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
    );
  }

  const combinedExisting = Array.from(
    new Set([...parsed.data.existingNames, ...dbExistingNames])
  );

  // Stage 1: Connect to Skillwick Prompt Architect to enhance the raw prompt first
  // (Skip Stage 1 when local Ollama is active so Vercel completes well inside its 60s timeout)
  const activeProviderName = resolveActiveProvider()?.name;
  let enhancedPrompt: string | undefined;
  let detectedIntent: string | undefined;

  if (activeProviderName !== "ollama") {
    const detailLevel: OutputDetailLevel =
      parsed.data.complexity === "focused"
        ? "short"
        : parsed.data.complexity === "comprehensive"
          ? "detailed"
          : "balanced";

    const enhanceOutcome = await enhancePromptWithAI({
      input: parsed.data.prompt,
      mode: "expert",
      platform: mapAgentToPromptPlatform(parsed.data.targetAgent),
      detailLevel,
      category: mapSkillCategoryToPromptCategory(parsed.data.category),
      workflowType: "create",
      advanced: {
        outputFormat: `Structured ${parsed.data.targetAgent} agent SKILL.md specification`,
        generateAlternatives: false,
      },
    });

    if (!enhanceOutcome.ok && enhanceOutcome.code === "PROVIDER_NOT_CONFIGURED") {
      return NextResponse.json(
        {
          error: enhanceOutcome.message,
          code: enhanceOutcome.code,
          setupHint: enhanceOutcome.setupHint,
        },
        { status: enhanceOutcome.status }
      );
    }

    enhancedPrompt = enhanceOutcome.ok
      ? enhanceOutcome.data.enhancedPrompt
      : undefined;
    detectedIntent = enhanceOutcome.ok
      ? enhanceOutcome.data.detectedIntent
      : undefined;
  }

  // Stage 2: Generate complete SKILL.md pack from the Skillwick-enhanced brief
  const outcome = await generateSkillWithAI({
    ...parsed.data,
    existingNames: combinedExisting,
    enhancedPrompt,
    detectedIntent,
  });

  if (!outcome.ok) {
    return NextResponse.json(
      {
        error: outcome.message,
        code: outcome.code,
        setupHint: outcome.setupHint,
      },
      { status: outcome.status }
    );
  }

  return NextResponse.json({ skill: outcome.data });
  } catch (err) {
    return unexpectedApiErrorResponse(
      "POST /api/skills/generate",
      err,
      "Skill generation encountered an unexpected error. Please retry."
    );
  }
}
