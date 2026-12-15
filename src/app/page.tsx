import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SkillGridIcon, WickSparkIcon } from "@/components/icons/SkillwickIcons";
import { HeroFluxBackground } from "@/components/FluxLines/HeroFluxBackground";
import {
  BeforeAfterShowcase,
  FAQSection,
  FeaturesAndHowItWorks,
  HeroPromptLauncher,
  SkillsHubHomeSection,
} from "@/components/landing/LandingSections";
import { HeroPrismClient } from "@/components/three/HeroPrismClient";
import { buttonVariants } from "@/components/ui/button-variants";
import { JsonLd } from "@/components/seo/JsonLd";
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
        className="relative overflow-hidden border-b border-border-subtle bg-[#07090B] shadow-[inset_0_0_120px_32px_#07090B]"
      >
        {/* Interactive WebGL2 FluxLines backdrop + CSS obsidian/amber fallback */}
        <HeroFluxBackground />

        {/* Subtle desktop 3D floating prism accent above FluxLines */}
        <HeroPrismClient />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-5 pb-8 sm:px-6 sm:pt-6 sm:pb-10 lg:pt-6 lg:pb-12 lg:px-8 text-center">
          <div className="mb-3 sm:mb-4 inline-flex max-w-full items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap border border-border-subtle bg-[#0E1216]/95 px-3 sm:px-3.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-mono uppercase tracking-wider sm:tracking-widest text-ink-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C] shrink-0" />
            <span className="shrink-0">Skillwick AI &middot;</span>
            <TypewriterCycle
              phrases={[
                "AI Skills & Prompts",
                "1,500+ Ready AI Skills",
                "1-Click Skill Packs",
                "Beginner Prompt Hub",
              ]}
              className="text-[#EFF1F0]"
            />
          </div>

          <h1
            id="hero-heading"
            className="mx-auto max-w-4xl text-[1.5rem] sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-[-0.028em] text-ink leading-[1.22]"
          >
            <TypewriterSplitText
              prefix="Your Ideas Deserve"
              highlight="Better Skills & Prompts."
              highlightClassName="font-[family-name:var(--font-editorial)] italic font-normal text-[#F97316] tracking-normal"
              breakBeforeHighlight
              showUnderline
              charDelayMs={42}
              startDelayMs={260}
            />
          </h1>

          <p className="mx-auto mt-3.5 max-w-[60ch] text-sm sm:text-base text-ink-secondary leading-relaxed">
            Start with 1,500+ ready-to-use AI skills, build custom agent packs in minutes, and turn rough thoughts into clear prompts—simple enough for complete beginners.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 w-full">
            <Link
              href="/skills"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#EA580C] bg-[#EA580C] px-4 py-2.5 text-sm font-semibold text-[#F3F5F7] shadow-[0_0_20px_rgba(234,88,12,0.28)] transition-[transform,background-color,box-shadow] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[1px] hover:bg-[#F97316] active:translate-y-0 active:scale-[0.985] whitespace-nowrap"
            >
              <SkillGridIcon className="h-4 w-4 shrink-0" />
              <span>Explore Skills Hub</span>
              <span className="rounded-full bg-[#C2410C] border border-[#FB923C]/50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#FFF7ED]">
                Main
              </span>
            </Link>
            <Link
              href="/studio"
              className={buttonVariants({ variant: "outline", size: "md" })}
            >
              <WickSparkIcon className="h-4 w-4 text-[#FFC63E]" />
              Open Skillwick Studio
            </Link>
          </div>

          <div className="mt-5 w-full">
            <HeroPromptLauncher />
          </div>
        </div>
      </section>

      <SkillsHubHomeSection />
      <FeaturesAndHowItWorks />
      <BeforeAfterShowcase />
      <FAQSection />
    </div>
  );
}
