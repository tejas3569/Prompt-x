import { NextResponse } from "next/server";
import { getOpenAIBaseHost } from "@/lib/ai/providers/openai";
import { getProviderStatus } from "@/lib/ai/registry";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export async function GET() {
  const aiStatus = getProviderStatus();

  return NextResponse.json({
    ok: true,
    service: "Skillwick AI",
    ai: {
      ...aiStatus,
      openaiBaseHost: getOpenAIBaseHost(),
    },
    supabaseConfigured: isSupabaseConfigured(),
    timestamp: new Date().toISOString(),
  });
}
