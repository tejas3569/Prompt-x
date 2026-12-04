import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Boxes, Sparkles } from "lucide-react";
import {
  BeforeAfterShowcase,
  FAQSection,
  FeaturesAndHowItWorks,
  HeroPromptLauncher,
  SkillsHubHomeSection,
} from "@/components/landing/LandingSections";
import { buttonVariants } from "@/components/ui/button-variants";
import { JsonLd } from "@/components/seo/JsonLd";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import {
  TypewriterCycle,
  TypewriterSplitText,
} from "@/components/ui/TypewriterText";
import {
  buildHomeJsonLd,
  SITE_DESCRIPTION,
  SITE_NAME,
} from "@/lib/seo/site";

export const metadata: Metadata = {
  title: `${SITE_NAME} — AI Skills Hub & Beginner-Friendly Prompt Studio`,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <JsonLd data={buildHomeJsonLd()} />

      {/* Hero */}
      <section
        aria-labelledby="hero-heading"
        className="relative overflow-hidden border-b border-border-subtle bg-grid-subtle bg-[#020403] shadow-[inset_0_0_120px_32px_#020403]"
      >
        {/* Subtle back ambient glow behind Hero matter (flat blurred circles, zero gradients) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-8 sm:top-10 -translate-x-1/2 h-52 w-[26rem] sm:w-[40rem] rounded-full bg-[#CC5500]/22 blur-[90px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-16 -translate-x-1/2 h-28 w-64 sm:w-80 rounded-full bg-[#FFC63E]/12 blur-[70px]"
        />
        <div className="relative mx-auto max-w-6xl px-4 pt-5 pb-8 sm:px-6 sm:pt-6 sm:pb-10 lg:pt-4 lg:pb-10 lg:px-8 text-center">
          <FadeIn y={8}>
            <div className="mb-3 sm:mb-4 inline-flex max-w-full items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap border border-border-subtle bg-[#0a0d0b]/95 px-3 sm:px-3.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-mono uppercase tracking-wider sm:tracking-widest text-ink-secondary">
              <span className="h-1.5 w-1.5 rounded-full bg-[#CC5500] shrink-0" />
              <span className="shrink-0">PromptX AI &middot;</span>
              <TypewriterCycle
                phrases={[
                  "AI Skills & Prompts",
                  "80+ Ready AI Skills",
                  "1-Click Skill Packs",
                  "Beginner Prompt Hub",
                ]}
                className="text-[#EFF1F0]"
              />
            </div>
          </FadeIn>

          <FadeIn y={12} delay={0.04}>
            <h1
              id="hero-heading"
              className="mx-auto max-w-4xl text-[1.5rem] sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-ink leading-[1.24]"
            >
              <TypewriterSplitText
                prefix="Your Ideas Deserve"
                highlight="Better Skills & Prompts."
                breakBeforeHighlight
                showUnderline
                charDelayMs={26}
                startDelayMs={80}
              />
            </h1>
          </FadeIn>

          <FadeIn y={12} delay={0.06}>
            <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-ink-secondary leading-relaxed">
              Start with 80+ ready-to-use AI skills, build custom agent packs in minutes, and turn rough thoughts into clear prompts—simple enough for complete beginners.
            </p>
          </FadeIn>

          <FadeIn y={8} delay={0.06}>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 w-full">
              <Link
                href="/skills"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#FFC63E]/70 bg-[#CC5500] px-4 py-2.5 text-sm font-bold text-[#EFF1F0] shadow-[0_0_18px_rgba(204,85,0,0.4)] transition-colors hover:bg-[#df620a] whitespace-nowrap"
              >
                <Boxes className="h-4 w-4 shrink-0" />
                <span>Explore AI Skills Hub</span>
                <span className="rounded-full bg-[#020403]/35 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#FFC63E]">
                  Main
                </span>
              </Link>
              <Link
                href="/studio"
                className={buttonVariants({ variant: "outline", size: "md" })}
              >
                <Sparkles className="h-4 w-4 text-[#FFC63E]" />
                Prompt Studio
              </Link>
            </div>
          </FadeIn>

          <FadeIn y={12} delay={0.05} className="mt-5">
            <HeroPromptLauncher />
          </FadeIn>

          <FadeIn y={8} delay={0.08}>
            <div className="hidden sm:flex flex-wrap items-center justify-center gap-5 mt-5 text-xs font-mono text-ink-muted">
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#CC5500]" />80+ Ready AI Skills
              </span>
              <span className="text-border-strong">/</span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFC63E]" />Easy Prompt Enhancer
              </span>
              <span className="text-border-strong">/</span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#636B7B]" />Works with ChatGPT, Claude &amp; Cursor
              </span>
              <span className="text-border-strong">/</span>
              <span>Free · No Sign-Up Needed</span>
            </div>
          </FadeIn>
        </div>
      </section>

      <SkillsHubHomeSection />
      <FeaturesAndHowItWorks />
      <BeforeAfterShowcase />
      <FAQSection />
    </div>
  );
}
