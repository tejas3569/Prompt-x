import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { SkillToolActionSchema } from "@/lib/security/skill-validation";
import { getClientIp } from "@/lib/security/validation";
import { runSkillToolWithAI } from "@/lib/skills/ai-skills";

export const maxDuration = 60;

export async function POST(request: Request) {
  const rate = checkRateLimit(`skill-tools:${getClientIp(request)}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: rate.reason ?? "Too many AI tool requests." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = SkillToolActionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid tool payload." },
      { status: 400 }
    );
  }

  const outcome = await runSkillToolWithAI(parsed.data);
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

  return NextResponse.json({ result: outcome.data });
}
