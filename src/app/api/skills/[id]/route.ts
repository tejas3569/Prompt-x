import { NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { UpdateSkillRequestSchema } from "@/lib/security/skill-validation";
import { scanSkillSafety } from "@/lib/skills/parser";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const UuidSchema = z.string().uuid();

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!UuidSchema.safeParse(id).success) {
    return NextResponse.json({ error: "Invalid skill ID." }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase not configured." }, { status: 503 });
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const rate = checkRateLimit(`skills-item:${user.id}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: rate.reason ?? "Too many requests." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
    );
  }

  const [skillRes, versionsRes] = await Promise.all([
    supabase
      .from("skills")
      .select("*")
      .eq("id", id)
      .eq("user_id", user.id)
      .maybeSingle(),
    supabase
      .from("skill_versions")
      .select("*")
      .eq("skill_id", id)
      .eq("user_id", user.id)
      .order("version_number", { ascending: false })
      .limit(30),
  ]);

  if (skillRes.error || !skillRes.data) {
    return NextResponse.json({ error: "Skill not found." }, { status: 404 });
  }

  return NextResponse.json({
    skill: skillRes.data,
    versions: versionsRes.data ?? [],
  });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!UuidSchema.safeParse(id).success) {
    return NextResponse.json({ error: "Invalid skill ID." }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase not configured." }, { status: 503 });
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const rate = checkRateLimit(`skills-item:${user.id}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: rate.reason ?? "Too many requests." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = UpdateSkillRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid skill update payload." },
      { status: 400 }
    );
  }

  const { data: currentSkill, error: fetchError } = await supabase
    .from("skills")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (fetchError || !currentSkill) {
    return NextResponse.json({ error: "Skill not found." }, { status: 404 });
  }

  // Handle version restore
  if (parsed.data.restore_version_id) {
    const { data: versionRow } = await supabase
      .from("skill_versions")
      .select("*")
      .eq("id", parsed.data.restore_version_id)
      .eq("skill_id", id)
      .eq("user_id", user.id)
      .maybeSingle();

    if (!versionRow) {
      return NextResponse.json({ error: "Target version not found." }, { status: 404 });
    }

    const nextVersion = Number(currentSkill.version_number ?? 1) + 1;
    const { data: restoredSkill, error: restoreErr } = await supabase
      .from("skills")
      .update({
        name: versionRow.name,
        description: versionRow.description,
        skill_md: versionRow.skill_md,
        supporting_files: versionRow.supporting_files,
        safety_warnings: scanSkillSafety(String(versionRow.skill_md ?? "")),
        version_number: nextVersion,
      })
      .eq("id", id)
      .eq("user_id", user.id)
      .select()
      .single();

    if (restoreErr || !restoredSkill) {
      return NextResponse.json(
        { error: "Failed to restore skill version." },
        { status: 500 }
      );
    }

    await supabase.from("skill_versions").insert({
      skill_id: id,
      user_id: user.id,
      version_number: nextVersion,
      name: restoredSkill.name,
      description: restoredSkill.description,
      skill_md: restoredSkill.skill_md,
      supporting_files: restoredSkill.supporting_files,
      change_note: `Restored from v${versionRow.version_number}`,
    });

    const { data: versions } = await supabase
      .from("skill_versions")
      .select("*")
      .eq("skill_id", id)
      .eq("user_id", user.id)
      .order("version_number", { ascending: false })
      .limit(30);

    return NextResponse.json({ skill: restoredSkill, versions: versions ?? [] });
  }

  const contentChanged =
    parsed.data.skill_md !== undefined ||
    parsed.data.name !== undefined ||
    parsed.data.description !== undefined ||
    parsed.data.supporting_files !== undefined;

  const nextVersion = contentChanged
    ? Number(currentSkill.version_number ?? 1) + 1
    : Number(currentSkill.version_number ?? 1);

  const updates: Record<string, unknown> = {};
  if (parsed.data.name !== undefined) updates.name = parsed.data.name;
  if (parsed.data.description !== undefined) updates.description = parsed.data.description;
  if (parsed.data.category !== undefined) updates.category = parsed.data.category;
  if (parsed.data.target_agent !== undefined) updates.target_agent = parsed.data.target_agent;
  if (parsed.data.supported_agents !== undefined) updates.supported_agents = parsed.data.supported_agents;
  if (parsed.data.tags !== undefined) updates.tags = parsed.data.tags;
  if (parsed.data.skill_md !== undefined) {
    updates.skill_md = parsed.data.skill_md;
    updates.safety_warnings = scanSkillSafety(parsed.data.skill_md);
  }
  if (parsed.data.supporting_files !== undefined) {
    updates.supporting_files = parsed.data.supporting_files;
  }
  if (parsed.data.is_favorite !== undefined) updates.is_favorite = parsed.data.is_favorite;
  if (parsed.data.is_archived !== undefined) updates.is_archived = parsed.data.is_archived;
  if (contentChanged) updates.version_number = nextVersion;

  const { data: updatedSkill, error: updateError } = await supabase
    .from("skills")
    .update(updates)
    .eq("id", id)
    .eq("user_id", user.id)
    .select()
    .single();

  if (updateError || !updatedSkill) {
    return NextResponse.json({ error: "Failed to update skill." }, { status: 500 });
  }

  if (contentChanged) {
    await supabase.from("skill_versions").insert({
      skill_id: id,
      user_id: user.id,
      version_number: nextVersion,
      name: updatedSkill.name,
      description: updatedSkill.description,
      skill_md: updatedSkill.skill_md,
      supporting_files: updatedSkill.supporting_files,
      change_note: parsed.data.change_note || `Updated to v${nextVersion}`,
    });
  }

  const { data: versions } = await supabase
    .from("skill_versions")
    .select("*")
    .eq("skill_id", id)
    .eq("user_id", user.id)
    .order("version_number", { ascending: false })
    .limit(30);

  return NextResponse.json({ skill: updatedSkill, versions: versions ?? [] });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!UuidSchema.safeParse(id).success) {
    return NextResponse.json({ error: "Invalid skill ID." }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase not configured." }, { status: 503 });
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const rate = checkRateLimit(`skills-item:${user.id}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: rate.reason ?? "Too many requests." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
    );
  }

  const { error } = await supabase
    .from("skills")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    return NextResponse.json({ error: "Failed to delete skill." }, { status: 500 });
  }

  return NextResponse.json({ deleted: true });
}
