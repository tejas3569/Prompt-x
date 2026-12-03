import { NextResponse } from "next/server";
import { enhancePromptWithAI } from "@/lib/ai/engine";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { parseRequestJsonBody, unexpectedApiErrorResponse } from "@/lib/security/api-error";
import { EnhanceRequestSchema, getClientIp } from "@/lib/security/validation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const maxDuration = 60;

export async function POST(request: Request) {
  try {
  const parsedJson = await parseRequestJsonBody(request);
  if (!parsedJson.ok) return parsedJson.response;
  const body = parsedJson.body;

  const parsed = EnhanceRequestSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        error: firstIssue?.message ?? "Invalid enhancement request.",
        issues: parsed.error.issues,
      },
      { status: 400 }
    );
  }

  // Resolve optional user identity for per-user rate limiting & optional history
  const supabase = await createSupabaseServerClient();
  let userId: string | null = null;
  if (supabase) {
    const { data } = await supabase.auth.getUser().catch(() => ({
      data: { user: null },
    }));
    userId = data.user?.id ?? null;
  }

  const rateKey = userId ? `user:${userId}` : `ip:${getClientIp(request)}`;
  const rate = checkRateLimit(rateKey);

  const rateHeaders = {
    "X-RateLimit-Limit": String(rate.limit),
    "X-RateLimit-Remaining": String(rate.remaining),
    "X-RateLimit-Reset": String(Math.ceil(rate.resetAt / 1000)),
  };

  if (!rate.allowed) {
    return NextResponse.json(
      { error: rate.reason ?? "Too many requests." },
      {
        status: 429,
        headers: {
          ...rateHeaders,
          "Retry-After": String(rate.retryAfterSeconds),
        },
      }
    );
  }

  const outcome = await enhancePromptWithAI(parsed.data);

  if (!outcome.ok) {
    return NextResponse.json(
      {
        error: outcome.message,
        code: outcome.code,
        setupHint: outcome.setupHint,
      },
      { status: outcome.status, headers: rateHeaders }
    );
  }

  // Record to user's history automatically if authenticated & privacy setting permits
  let historyId: string | null = null;
  if (supabase && userId) {
    try {
      const { data: profile } = await supabase
        .from("profiles")
        .select("save_history_enabled")
        .eq("id", userId)
        .maybeSingle();

      const shouldSaveHistory = profile?.save_history_enabled ?? true;
      if (shouldSaveHistory) {
        const { data: inserted } = await supabase
          .from("prompts")
          .insert({
            user_id: userId,
            title: outcome.data.title,
            original_input: parsed.data.input,
            enhanced_prompt: outcome.data.enhancedPrompt,
            mode: parsed.data.mode,
            platform: parsed.data.platform,
            detail_level: parsed.data.detailLevel,
            workflow_type: parsed.data.workflowType,
            category: parsed.data.category,
            detected_intent: outcome.data.detectedIntent,
            improvements: outcome.data.improvements,
            alternatives: outcome.data.alternatives,
            is_saved: false,
            is_favorite: false,
          })
          .select("id")
          .single();

        historyId = inserted?.id ?? null;
      }
    } catch {
      // Never fail a live AI enhancement because of optional history persistence
    }
  }

  return NextResponse.json(
    {
      ...outcome.data,
      historyId,
    },
    { status: 200, headers: rateHeaders }
  );
  } catch (err) {
    return unexpectedApiErrorResponse(
      "POST /api/enhance",
      err,
      "Prompt enhancement service encountered an unexpected error. Please retry."
    );
  }
}
