"use client";

import React, { useCallback } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Film, Sparkles } from "lucide-react";
import { LiquidMetalButton } from "@/components/motion/LiquidMetalCta";
import { Reveal } from "@/components/motion/Reveal";
import { SkillwickBotAvatar } from "@/components/motion/SkillwickBotAvatar";
import { SkillwickOrb } from "@/components/motion/SkillwickOrbs";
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
      <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="editorial-kicker">Prompt Library &middot; 500+ Ready Templates</p>
          <h1 className="flex items-center gap-3 text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-ink">
            <SkillwickBotAvatar
              type="star"
              color="#34D399"
              size={30}
              state="default"
              label="Prompt library assistant"
            />
            <SkillwickOrb
              state="searching"
              size={32}
              color="#B83C0E"
              label="Prompt library thinking orb"
            />
            <TypewriterSplitText
              prefix="Prompt "
              highlight="Library"
              highlightClassName="font-[family-name:var(--font-editorial)] italic font-normal text-[1.1em] text-[#A6340B] tracking-normal"
              inline
              showUnderline
              underlineColorClass="bg-[#B83C0E]/80"
              typingKey="prompts-hub"
            />
          </h1>
          <p className="text-sm text-ink-secondary">
            Simple, ready-to-use prompts for images, videos, websites, writing, coding &amp; more.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <LiquidMetalButton borderRadius={10}>
            <Link
              href="/studio?view=storyboard"
              className="group inline-flex min-h-[40px] items-center gap-2 px-4 py-2 text-sm font-semibold text-[#FFFCF6] whitespace-nowrap"
            >
              <Film className="h-4 w-4 text-[#FBE1C8]" strokeWidth={1.75} />
              <span>Story → Visuals</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#FBE1C8] transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </LiquidMetalButton>
          <Link
            href="/studio"
            className={buttonVariants({ variant: "outline", size: "sm", className: "min-h-[40px]" })}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#B83C0E]" />
            Improve My Own Prompt
          </Link>
        </div>
      </Reveal>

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
