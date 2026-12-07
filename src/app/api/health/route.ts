import { NextResponse } from "next/server";
import { getProviderStatus } from "@/lib/ai/registry";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export async function GET() {
  const aiStatus = getProviderStatus();

  return NextResponse.json({
    ok: true,
    service: "Skillwick AI",
    ai: aiStatus,
    supabaseConfigured: isSupabaseConfigured(),
    timestamp: new Date().toISOString(),
  });
}
