import { NextResponse } from "next/server";
import {
  buildStoryboardAIPrompts,
  parseStoryboardAIOutput,
  StoryboardRequestSchema,
} from "@/lib/prompts/storyboard";
import { completeWithFallback, SETUP_REQUIRED_MESSAGE } from "@/lib/ai/registry";
import { parseRequestJsonBody, unexpectedApiErrorResponse } from "@/lib/security/api-error";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { getClientIp } from "@/lib/security/validation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const maxDuration = 60;

export async function POST(request: Request) {
  try {
    const parsedJson = await parseRequestJsonBody(request);
    if (!parsedJson.ok) return parsedJson.response;

    const parsed = StoryboardRequestSchema.safeParse(parsedJson.body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid storyboard request." },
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
          headers: { ...rateHeaders, "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    const { systemPrompt, userPrompt, maxTokens } = buildStoryboardAIPrompts(parsed.data);

    let aiResult;
    try {
      aiResult = await completeWithFallback({
        systemPrompt,
        userPrompt,
        temperature: 0.7,
        maxTokens,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "AI generation failed.";
      if (message.toLowerCase().includes("no ai provider") || message.includes("API key")) {
        return NextResponse.json(
          {
            error: "Live AI provider is not configured right now.",
            setupHint: SETUP_REQUIRED_MESSAGE,
            code: "NO_PROVIDER",
          },
          { status: 503, headers: rateHeaders }
        );
      }
      return NextResponse.json(
        {
          error: "Could not generate visual prompts right now. Please try again or use Instant Template.",
          code: "AI_FAILED",
        },
        { status: 502, headers: rateHeaders }
      );
    }

    if (!aiResult) {
      return NextResponse.json(
        {
          error: "Live AI provider is not configured right now.",
          setupHint: SETUP_REQUIRED_MESSAGE,
          code: "NO_PROVIDER",
        },
        { status: 503, headers: rateHeaders }
      );
    }

    let storyboard;
    try {
      storyboard = parseStoryboardAIOutput(aiResult.rawText, parsed.data);
    } catch {
      return NextResponse.json(
        {
          error: "AI returned an incomplete storyboard. Please click Generate again.",
          code: "INVALID_JSON",
        },
        { status: 502, headers: rateHeaders }
      );
    }

    return NextResponse.json(
      {
        ...storyboard,
        sourceMode: "ai",
        provider: aiResult.provider,
        model: aiResult.model,
      },
      { status: 200, headers: rateHeaders }
    );
  } catch (err) {
    return unexpectedApiErrorResponse(
      "POST /api/storyboard",
      err,
      "Visual prompt builder encountered an unexpected error. Please retry."
    );
  }
}
