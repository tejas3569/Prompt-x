import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { SavePromptRequestSchema } from "@/lib/security/validation";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        error: "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable prompt history.",
        code: "SUPABASE_NOT_CONFIGURED",
      },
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
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const rate = checkRateLimit(`prompts-read:${user.id}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: rate.reason ?? "Too many requests." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
    );
  }

  const { searchParams } = new URL(request.url);
  const filter = searchParams.get("filter"); // 'saved' | 'favorites' | 'all'
  const category = searchParams.get("category");
  const queryText = searchParams.get("q")?.trim();
  const limitParam = Number.parseInt(searchParams.get("limit") ?? "50", 10);
  const limit = Number.isFinite(limitParam) ? Math.min(Math.max(limitParam, 1), 100) : 50;

  let query = supabase
    .from("prompts")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (filter === "saved") {
    query = query.eq("is_saved", true);
  } else if (filter === "favorites") {
    query = query.eq("is_favorite", true);
  }

  if (category && category !== "All") {
    query = query.eq("category", category);
  }

  if (queryText) {
    const escaped = queryText.slice(0, 120).replace(/[%_,().\\]/g, "");
    if (escaped) {
      query = query.or(
        `title.ilike.%${escaped}%,original_input.ilike.%${escaped}%,enhanced_prompt.ilike.%${escaped}%`
      );
    }
  }

  const { data, error } = await query;

  if (error) {
    const missingTable =
      error.message?.includes("does not exist") || error.code === "42P01";
    if (!missingTable) {
      console.error("[API Error] GET /api/prompts:", error.message);
    }
    return NextResponse.json(
      {
        error: missingTable
          ? "Database table 'prompts' does not exist yet. Run supabase/schema.sql in your Supabase SQL Editor."
          : "Failed to load prompt history.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json({ prompts: data ?? [] });
}

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        error: "Supabase is not configured. Configure Supabase environment variables to save prompts.",
        code: "SUPABASE_NOT_CONFIGURED",
      },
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
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const rate = checkRateLimit(`prompts-read:${user.id}`);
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

  const parsed = SavePromptRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid prompt payload." },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from("prompts")
    .insert({
      user_id: user.id,
      ...parsed.data,
    })
    .select("*")
    .single();

  if (error) {
    const missingTable =
      error.message?.includes("does not exist") || error.code === "42P01";
    if (!missingTable) {
      console.error("[API Error] POST /api/prompts:", error.message);
    }
    return NextResponse.json(
      {
        error: missingTable
          ? "Database table 'prompts' does not exist yet. Run supabase/schema.sql in your Supabase SQL Editor."
          : "Failed to save prompt.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json({ prompt: data }, { status: 201 });
}
