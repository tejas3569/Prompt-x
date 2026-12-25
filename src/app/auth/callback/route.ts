import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const next = searchParams.get("next") ?? "/studio";

  // Prevent open-redirect outside same origin (including backslash-normalized URLs)
  let safeNext = "/studio";
  if (
    next.startsWith("/") &&
    !next.startsWith("//") &&
    !next.includes("\\")
  ) {
    try {
      const candidate = new URL(next, origin);
      if (candidate.origin === origin) {
        safeNext = `${candidate.pathname}${candidate.search}${candidate.hash}`;
      }
    } catch {
      safeNext = "/studio";
    }
  }

  const supabase = await createSupabaseServerClient();

  if (supabase && code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${safeNext}`);
    }
  }

  if (supabase && tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type,
    });
    if (!error) {
      const target =
        type === "recovery" && next === "/studio"
          ? "/auth/reset-password"
          : safeNext;
      return NextResponse.redirect(`${origin}${target}`);
    }
  }

  return NextResponse.redirect(`${origin}/auth?error=auth_callback_failed`);
}
