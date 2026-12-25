"use client";

import React, { useCallback } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Film, Sparkles } from "lucide-react";
import { DesktopMetalText } from "@/components/motion/DesktopMetalAccents";
import { LiquidMetalButton } from "@/components/motion/LiquidMetalCta";
import { SkillwickBotAvatar } from "@/components/motion/SkillwickBotAvatar";
import { useApp } from "@/components/providers/AppProviders";
import { PromptLibraryPanel } from "@/components/studio/PromptLibraryPanel";
import { buttonVariants } from "@/components/ui/Button";
import { TypewriterSplitText } from "@/components/ui/TypewriterText";
import type { LibraryPrompt } from "@/types/prompt-library";

export function PromptsPageClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useApp();

  const handleOpenInEnhancer = useCallback(
    (
      prompt: LibraryPrompt,
      resolvedText: string
    ) => {
      const compactIdea = resolvedText.slice(0, 1800);
      const qs = new URLSearchParams();
      qs.set("idea", compactIdea);
      toast(`Opening "${prompt.title}" in Prompt Enhancer...`, "info");
      router.push(`/studio?${qs.toString()}`);
    },
    [router, toast]
  );

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 flex-1 flex flex-col gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface">
            <SkillwickBotAvatar
              type="clover"
              color="#EA580C"
              size={30}
              state="default"
              glasses="round"
              label="Skillwick Prompts agent"
            />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-ink">
                <TypewriterSplitText
                  prefix="Prompt "
                  highlight="Library"
                  inline
                  showUnderline
                  charDelayMs={52}
                  startDelayMs={140}
                  typingKey="prompts-hub"
                />
              </h1>
              <DesktopMetalText
                label="Pro"
                font="700 13px/1 Inter, ui-sans-serif, system-ui, sans-serif"
                className="rounded-md border border-white/10 bg-[#0E1216] px-2 py-1"
              />
            </div>
            <p className="text-sm text-ink-secondary">
              Simple, ready-to-use prompts for images, videos, websites, writing, coding &amp; more.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <LiquidMetalButton borderRadius={12}>
            <Link
              href="/studio?view=storyboard"
              className="group inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#F43F5E]/40 bg-[linear-gradient(120deg,rgba(244,63,94,0.18),rgba(234,88,12,0.22))] px-4 py-2 text-sm font-semibold text-[#F3F5F7] transition-[background-color,transform] duration-150 hover:bg-[linear-gradient(120deg,rgba(244,63,94,0.26),rgba(234,88,12,0.3))] whitespace-nowrap"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#F43F5E]/25 text-[#FDA4AF]">
                <Film className="h-3.5 w-3.5" />
              </span>
              <span>Story → Visuals</span>
              <span className="rounded-full bg-[#EA580C] px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-white">
                Featured
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-[#FB923C] transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </LiquidMetalButton>
          <Link
            href="/studio"
            className={buttonVariants({ variant: "outline", size: "sm", className: "min-h-[40px]" })}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#EA580C]" />
            Improve My Own Prompt
          </Link>
        </div>
      </div>

      <PromptLibraryPanel
        initialPromptSlug={searchParams.get("prompt")}
        initialCategory={searchParams.get("category")}
        initialLlm={searchParams.get("llm")}
        onOpenInEnhancer={handleOpenInEnhancer}
        onToast={toast}
      />
    </div>
  );
}
