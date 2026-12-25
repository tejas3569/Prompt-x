"use client";

import React, { useCallback } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Film, Sparkles } from "lucide-react";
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
            <p className="text-sm text-ink-secondary">
              Simple, ready-to-use prompts for images, videos, websites, writing, coding &amp; more.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/studio?view=storyboard"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            <Film className="h-3.5 w-3.5 text-[#F43F5E]" />
            Story → Visuals
          </Link>
          <Link
            href="/studio"
            className={buttonVariants({ variant: "outline", size: "sm" })}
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
