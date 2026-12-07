import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { SaveSkillRequestSchema } from "@/lib/security/skill-validation";
import { parseRequestJsonBody, unexpectedApiErrorResponse } from "@/lib/security/api-error";
import { ensureUniqueSkillName, scanSkillSafety } from "@/lib/skills/parser";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET() {
  try {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase is not configured on this server." },
      { status: 503 }
    );
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json(
      { error: "Authentication required." },
      { status: 401 }
    );
  }

  const [skillsRes, logsRes] = await Promise.all([
    supabase
      .from("skills")
      .select("*")
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false })
      .limit(200),
    supabase
      .from("skill_import_logs")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(40),
  ]);

  if (skillsRes.error) {
    return NextResponse.json(
      { error: "Failed to load saved skills." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    skills: skillsRes.data ?? [],
    importLogs: logsRes.data ?? [],
  });
  } catch (err) {
    return unexpectedApiErrorResponse("GET /api/skills", err, "Failed to load saved skills.");
  }
}

export async function POST(request: Request) {
  try {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase is not configured on this server." },
      { status: 503 }
    );
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json(
      { error: "Please sign in to save skills to your Skillwick library." },
      { status: 401 }
    );
  }

  const rate = checkRateLimit(`skills-write:${user.id}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: rate.reason ?? "Too many save requests." },
      { status: 429 }
    );
  }

  const parsedJson = await parseRequestJsonBody(request);
  if (!parsedJson.ok) return parsedJson.response;
  const body = parsedJson.body;

  const parsed = SaveSkillRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid skill payload." },
      { status: 400 }
    );
  }

  const { data: existingRows } = await supabase
    .from("skills")
    .select("name, slug")
    .eq("user_id", user.id);

  const existingNames = (existingRows ?? []).map((r) => String(r.name ?? ""));
  const existingSlugs = new Set(
    (existingRows ?? []).map((r) => String(r.slug ?? ""))
  );

  const unique = ensureUniqueSkillName(parsed.data.name, existingNames);
  let slug = parsed.data.slug ?? unique.slug;
  if (existingSlugs.has(slug)) {
    let suffix = 2;
    while (existingSlugs.has(`${slug}-${suffix}`)) {
      suffix += 1;
    }
    slug = `${slug}-${suffix}`;
  }

  const safetyWarnings = Array.from(
    new Set([
      ...parsed.data.safety_warnings,
      ...scanSkillSafety(parsed.data.skill_md),
    ])
  );

  const { data: insertedSkill, error: insertError } = await supabase
    .from("skills")
    .insert({
      user_id: user.id,
      slug,
      name: existingNames.some(
        (n) => n.toLowerCase() === parsed.data.name.toLowerCase()
      )
        ? unique.name
        : parsed.data.name,
      description: parsed.data.description,
      category: parsed.data.category,
      target_agent: parsed.data.target_agent,
      supported_agents: parsed.data.supported_agents,
      tags: parsed.data.tags,
      origin_type: parsed.data.origin_type,
      rewrite_mode: parsed.data.rewrite_mode ?? null,
      skill_md: parsed.data.skill_md,
      supporting_files: parsed.data.supporting_files,
      structured_sections: parsed.data.structured_sections,
      original_source_name: parsed.data.original_source_name ?? null,
      original_source_url: parsed.data.original_source_url ?? null,
      original_repo_url: parsed.data.original_repo_url ?? null,
      original_author: parsed.data.original_author ?? null,
      original_license: parsed.data.original_license ?? null,
      attribution_text: parsed.data.attribution_text ?? null,
      quality_score: parsed.data.quality_score ?? null,
      safety_warnings: safetyWarnings,
      version_number: 1,
      is_favorite: parsed.data.is_favorite,
    })
    .select()
    .single();

  if (insertError || !insertedSkill) {
    return NextResponse.json(
      { error: "Failed to save skill to database." },
      { status: 500 }
    );
  }

  // Record v1 snapshot & import audit log cleanly (non-blocking if optional sub-insert warns)
  await supabase.from("skill_versions").insert({
    skill_id: insertedSkill.id,
    user_id: user.id,
    version_number: 1,
    name: insertedSkill.name,
    description: insertedSkill.description,
    skill_md: insertedSkill.skill_md,
    supporting_files: insertedSkill.supporting_files,
    change_note: parsed.data.change_note || "Initial version",
  });

  if (
    parsed.data.origin_type === "imported_rewritten" ||
    parsed.data.origin_type === "imported_raw"
  ) {
    const sourceUrl = parsed.data.original_source_url ?? "";
    const sourceType = sourceUrl.includes("mdskills.ai")
      ? "mdskills"
      : sourceUrl.includes("github.com") || parsed.data.original_repo_url
        ? "github"
        : parsed.data.original_source_name?.startsWith("Uploaded File")
          ? "file"
          : "manual";

    await supabase.from("skill_import_logs").insert({
      user_id: user.id,
      source_type: sourceType,
      original_name: parsed.data.original_source_name || "External Skill",
      original_url: parsed.data.original_source_url ?? parsed.data.original_repo_url ?? null,
      original_license: parsed.data.original_license ?? null,
      transformed_skill_id: insertedSkill.id,
      transformed_name: insertedSkill.name,
      rewrite_mode: parsed.data.rewrite_mode ?? null,
      status: "completed",
    });
  }

  return NextResponse.json({ skill: insertedSkill }, { status: 201 });
  } catch (err) {
    return unexpectedApiErrorResponse("POST /api/skills", err, "Failed to save skill.");
  }
}
