import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { GenerateSkillRequestSchema } from "@/lib/security/skill-validation";
import { getClientIp } from "@/lib/security/validation";
import { generateSkillWithAI } from "@/lib/skills/ai-skills";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const maxDuration = 60;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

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

  const outcome = await generateSkillWithAI({
    ...parsed.data,
    existingNames: combinedExisting,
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
}
