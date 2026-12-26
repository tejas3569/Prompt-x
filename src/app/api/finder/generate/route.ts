import { NextResponse } from "next/server";
import { z } from "zod";
import { completeWithFallback, SETUP_REQUIRED_MESSAGE } from "@/lib/ai/registry";
import {
  buildFinderGenerateAIPrompts,
  buildInstantGeneratedPack,
  parseFinderGeneratedAIOutput,
} from "@/lib/finder/matcher";
import { parseRequestJsonBody, unexpectedApiErrorResponse } from "@/lib/security/api-error";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { getClientIp } from "@/lib/security/validation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const maxDuration = 60;

const DomainEnum = z.enum([
  "website",
  "story-visual",
  "mobile",
  "backend-api",
  "ai-agent",
  "marketing",
  "design",
  "research-data",
  "general",
]);

const TargetAgentEnum = z.enum([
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

const GenerateRequestSchema = z.object({
  idea: z.string().trim().min(3, "Please describe your idea (at least 3 characters).").max(2000),
  domain: DomainEnum.optional(),
  answers: z
    .record(
      z.string().max(64),
      z.union([z.string().max(600), z.array(z.string().max(120)).max(12)])
    )
    .optional(),
  needSkill: z.boolean().optional(),
  needPrompt: z.boolean().optional(),
  context: z.enum(["finder", "storyboard"]).optional(),
  outputType: z.enum(["image", "video", "both"]).optional(),
  targetAgent: TargetAgentEnum.optional(),
  targetPlatform: z.string().max(40).optional(),
  mode: z.enum(["ai", "instant"]).optional(),
});

export async function POST(request: Request) {
  try {
    const parsedJson = await parseRequestJsonBody(request);
    if (!parsedJson.ok) return parsedJson.response;

    const parsed = GenerateRequestSchema.safeParse(parsedJson.body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid generation request." },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();
    let userId: string | null = null;
    if (supabase) {
      const { data } = await supabase.auth.getUser().catch(() => ({
        data: { user: null },
      }));
      userId = data.user?.id ?? null;
    }

    const rateKey = userId ? `finder-gen:${userId}` : `finder-gen:${getClientIp(request)}`;
    const rate = checkRateLimit(rateKey);
    const rateHeaders = {
      "X-RateLimit-Limit": String(rate.limit),
      "X-RateLimit-Remaining": String(rate.remaining),
      "X-RateLimit-Reset": String(Math.ceil(rate.resetAt / 1000)),
    };

    if (!rate.allowed) {
      return NextResponse.json(
        { error: rate.reason ?? "Too many generation requests." },
        {
          status: 429,
          headers: { ...rateHeaders, "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    // Explicit deterministic Instant Blueprint path (no API key needed)
    if (parsed.data.mode === "instant") {
      const blueprint = buildInstantGeneratedPack(parsed.data);
      return NextResponse.json(blueprint, { status: 200, headers: rateHeaders });
    }

    const { systemPrompt, userPrompt, maxTokens } = buildFinderGenerateAIPrompts(parsed.data);

    let aiResult;
    try {
      aiResult = await completeWithFallback({
        systemPrompt,
        userPrompt,
        temperature: 0.6,
        maxTokens,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "";
      if (msg.toLowerCase().includes("no ai provider") || msg.includes("API key")) {
        return NextResponse.json(
          {
            error: "Live AI provider is not configured on this server.",
            setupHint: SETUP_REQUIRED_MESSAGE,
            code: "NO_PROVIDER",
          },
          { status: 503, headers: rateHeaders }
        );
      }
      return NextResponse.json(
        {
          error: "Could not reach live AI right now. Try Instant Blueprint for an immediate tailored Skill + Prompt.",
          code: "AI_FAILED",
        },
        { status: 502, headers: rateHeaders }
      );
    }

    if (!aiResult) {
      return NextResponse.json(
        {
          error: "Live AI provider is not configured on this server.",
          setupHint: SETUP_REQUIRED_MESSAGE,
          code: "NO_PROVIDER",
        },
        { status: 503, headers: rateHeaders }
      );
    }

    const structured = parseFinderGeneratedAIOutput(aiResult.rawText, parsed.data);
    if (!structured) {
      return NextResponse.json(
        {
          error: "AI returned an incomplete Skill + Prompt pair. Please retry or use Instant Blueprint.",
          code: "INVALID_JSON",
        },
        { status: 502, headers: rateHeaders }
      );
    }

    return NextResponse.json(
      {
        ...structured,
        sourceMode: "ai",
        provider: aiResult.provider,
        model: aiResult.model,
      },
      { status: 200, headers: rateHeaders }
    );
  } catch (err) {
    return unexpectedApiErrorResponse(
      "POST /api/finder/generate",
      err,
      "Skill & Prompt generator encountered an unexpected error. Please retry."
    );
  }
}
