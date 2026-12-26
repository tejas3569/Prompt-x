import { NextResponse } from "next/server";
import { z } from "zod";
import { matchSkillsAndPrompts } from "@/lib/finder/matcher";
import { parseRequestJsonBody, unexpectedApiErrorResponse } from "@/lib/security/api-error";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { getClientIp } from "@/lib/security/validation";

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

const MatchRequestSchema = z.object({
  idea: z.string().trim().min(2, "Please describe your idea (at least 2 characters).").max(2000),
  domain: DomainEnum.optional(),
  answers: z
    .record(
      z.string().max(64),
      z.union([z.string().max(600), z.array(z.string().max(120)).max(12)])
    )
    .optional(),
  context: z.enum(["finder", "storyboard"]).optional(),
  outputType: z.enum(["image", "video", "both"]).optional(),
  limit: z.number().int().min(2).max(8).optional(),
});

export async function POST(request: Request) {
  try {
    const rate = checkRateLimit(`finder-match:${getClientIp(request)}`);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: rate.reason ?? "Too many match requests. Please wait a moment." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
      );
    }

    const parsedJson = await parseRequestJsonBody(request);
    if (!parsedJson.ok) return parsedJson.response;

    const parsed = MatchRequestSchema.safeParse(parsedJson.body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid match request." },
        { status: 400 }
      );
    }

    const result = matchSkillsAndPrompts(parsed.data);
    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    return unexpectedApiErrorResponse(
      "POST /api/finder/match",
      err,
      "Unable to match skills and prompts right now."
    );
  }
}
