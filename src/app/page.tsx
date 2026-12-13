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
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { SkillwickBorderBeam } from "@/components/motion/SkillwickBorderBeam";
import {
  TypewriterCycle,
  TypewriterSplitText,
} from "@/components/ui/TypewriterText";
import {
  buildHomeJsonLd,
  SITE_DESCRIPTION,
} from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "Skillwick AI: AI Agent Skills Hub & Beginner-Friendly Prompt Studio",
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      <JsonLd data={buildHomeJsonLd()} />

      {/* Hero */}
      <section
        aria-labelledby="hero-heading"
        className="relative overflow-hidden border-b border-border-subtle bg-grid-subtle bg-[#07090B] shadow-[inset_0_0_120px_32px_#07090B]"
      >
        {/* Subtle animated ambient aura glow behind Hero matter */}
        <div
          aria-hidden="true"
          className="hero-aura-glow pointer-events-none transform-gpu absolute left-1/2 top-4 sm:top-6 -translate-x-1/2 h-60 w-[24rem] sm:w-[44rem] rounded-full bg-[#EA580C]/24 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="hero-aura-glow pointer-events-none transform-gpu absolute left-1/2 top-14 -translate-x-1/2 h-36 w-64 sm:w-96 rounded-full bg-[#D97706]/18 blur-[80px]"
          style={{ animationDelay: "-5s" }}
        />
        <div className="relative mx-auto w-full max-w-6xl px-4 pt-5 pb-8 sm:px-6 sm:pt-6 sm:pb-10 lg:pt-4 lg:pb-10 lg:px-8 text-center">
          <div className="mb-3 sm:mb-4 inline-flex max-w-full items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap border border-border-subtle bg-[#0E1216]/95 px-3 sm:px-3.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-mono uppercase tracking-wider sm:tracking-widest text-ink-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C] shrink-0" />
            <span className="shrink-0">Skillwick AI &middot;</span>
            <TypewriterCycle
              phrases={[
                "AI Skills & Prompts",
                "100+ Ready AI Skills",
                "1-Click Skill Packs",
                "Beginner Prompt Hub",
              ]}
              className="text-[#EFF1F0]"
            />
          </div>

          <h1
            id="hero-heading"
            className="mx-auto max-w-4xl text-[1.5rem] sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-ink leading-[1.24]"
          >
            <TypewriterSplitText
              prefix="Your Ideas Deserve"
              highlight="Better Skills & Prompts."
              breakBeforeHighlight
              showUnderline
              charDelayMs={42}
              startDelayMs={260}
            />
          </h1>

          <Reveal y={12} delay={0.06}>
            <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-ink-secondary leading-relaxed">
              Start with 100+ ready-to-use AI skills, build custom agent packs in minutes, and turn rough thoughts into clear prompts—simple enough for complete beginners.
            </p>
          </Reveal>

          <Reveal y={8} delay={0.06}>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 w-full">
              <SkillwickBorderBeam
                energized
                fullWidth={false}
                borderRadius={12}
                className="rounded-xl"
              >
                <Link
                  href="/skills"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#EA580C] bg-[#EA580C] px-4 py-2.5 text-sm font-semibold text-[#F3F5F7] shadow-[0_0_20px_rgba(234,88,12,0.32)] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#F97316] active:scale-[0.98] whitespace-nowrap"
                >
                  <Boxes className="h-4 w-4 shrink-0" />
                  <span>Explore Skills Hub</span>
                  <span className="rounded-full bg-[#C2410C] border border-[#FB923C]/50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#FFF7ED]">
                    Main
                  </span>
                </Link>
              </SkillwickBorderBeam>
              <Link
                href="/studio"
                className={buttonVariants({ variant: "outline", size: "md" })}
              >
                <Sparkles className="h-4 w-4 text-[#FFC63E]" />
                Open Skillwick Studio
              </Link>
            </div>
          </Reveal>

          <Reveal y={12} delay={0.05} className="mt-5 w-full">
            <HeroPromptLauncher />
          </Reveal>

          <Reveal y={8} delay={0.08}>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 sm:gap-5 mt-5 text-[11px] sm:text-xs font-mono text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C]" />
                <CountUp to={100} suffix="+" /> Ready AI Skills
              </span>
              <span className="hidden sm:inline text-border-strong">/</span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />Easy Prompt Enhancer
              </span>
              <span className="hidden sm:inline text-border-strong">/</span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#64748B]" />Works with ChatGPT, Claude &amp; Cursor
              </span>
              <span className="hidden sm:inline text-border-strong">/</span>
              <span>Free · No Sign-Up Needed</span>
            </div>
          </Reveal>
        </div>
      </section>

      <SkillsHubHomeSection />
      <FeaturesAndHowItWorks />
      <BeforeAfterShowcase />
      <FAQSection />
    </div>
  );
}
