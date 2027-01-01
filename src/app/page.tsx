import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Compass } from "lucide-react";
import { SkillGridIcon, WickSparkIcon } from "@/components/icons/SkillwickIcons";
import { HeroFluxBackground } from "@/components/FluxLines/HeroFluxBackground";
import {
  FAQSection,
  FeaturesAndHowItWorks,
  HeroPromptLauncher,
} from "@/components/landing/LandingSections";
import { ShowcaseVideoSection } from "@/components/landing/ShowcaseVideoSection";
import { WebsiteExplorerSection } from "@/components/landing/WebsiteExplorerSection";
import { LiquidMetalButton } from "@/components/motion/LiquidMetalCta";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  TypewriterCycle,
  TypewriterSplitText,
} from "@/components/ui/TypewriterText";
import {
  MODE_AND_TARGET_SUMMARY,
  TOTAL_SKILLS_LABEL,
} from "@/lib/constants/site-stats";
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
        className="relative overflow-hidden border-b border-border-subtle bg-transparent min-h-[calc(100svh-4rem)] flex flex-col justify-start lg:justify-center lg:min-h-[calc(100dvh-4rem)]"
      >
        {/* Interactive WebGL2 FluxLines backdrop + warm parchment wash */}
        <HeroFluxBackground />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-10 pb-10 sm:px-6 sm:pt-14 sm:pb-12 lg:py-10 xl:py-12 lg:px-8 text-center flex flex-col items-center gap-5 sm:gap-6">
          <div className="inline-flex max-w-full items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap border border-border-strong bg-surface/95 px-3.5 py-1.5 rounded-full text-[10px] sm:text-[11px] font-mono uppercase tracking-wider sm:tracking-widest text-ink-secondary shadow-[0_1px_3px_rgba(66,41,24,0.06)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C2410C] shrink-0" />
            <span className="shrink-0">Skillwick AI &middot;</span>
            <TypewriterCycle
              phrases={[
                `${TOTAL_SKILLS_LABEL} Tested Skills`,
                "Structured SKILL.md Packs",
                MODE_AND_TARGET_SUMMARY,
                "Guest Access · Free to Try",
              ]}
              className="text-ink font-medium"
            />
          </div>

          <div className="space-y-4">
            <h1
              id="hero-heading"
              className="mx-auto max-w-4xl text-[1.75rem] sm:text-4xl lg:text-[2.75rem] xl:text-[3.25rem] font-extrabold tracking-[-0.028em] text-ink leading-[1.16]"
            >
              <TypewriterSplitText
                prefix="Turn rough prompts into"
                highlight="production-ready AI specs."
                highlightClassName="font-[family-name:var(--font-editorial)] italic font-normal text-[#B83B07] tracking-normal"
                breakBeforeHighlight
                showUnderline
                underlineColorClass="bg-[#C2410C]"
                charDelayMs={26}
                startDelayMs={60}
                typingKey="hero"
              />
            </h1>

            <p className="mx-auto max-w-2xl text-sm sm:text-[15px] xl:text-base text-ink-secondary leading-relaxed">
              Describe what you want — get matched skills and ready-to-paste prompts.
            </p>
          </div>

          <div className="mx-auto w-full max-w-[356px] sm:max-w-none flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-3.5">
            <LiquidMetalButton borderRadius={12} fullWidth className="sm:w-auto sm:inline-flex">
              <Link
                href="/finder"
                className="inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#C2410C] bg-[#C2410C] px-5 py-2 text-sm font-semibold text-[#FFFBF5] transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[1px] hover:bg-[#A63608] active:translate-y-0 active:scale-[0.985] whitespace-nowrap"
              >
                <Compass className="h-4 w-4 text-[#FDE6CE] shrink-0" />
                <span>Try Idea Matcher</span>
              </Link>
            </LiquidMetalButton>
            <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center sm:gap-3.5">
              <LiquidMetalButton borderRadius={12} fullWidth className="sm:w-auto sm:inline-flex">
                <Link
                  href="/skills"
                  className="inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2 rounded-xl border border-transparent bg-[#FBF5EC] px-3 sm:px-5 py-2 text-xs sm:text-sm font-semibold text-[#231812] transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[1px] hover:bg-[#F3E6D6] active:translate-y-0 active:scale-[0.985] whitespace-nowrap"
                >
                  <SkillGridIcon className="h-4 w-4 text-[#C2410C] shrink-0" />
                  <span className="sm:hidden">Skills Hub</span>
                  <span className="hidden sm:inline">Explore Skills Hub</span>
                </Link>
              </LiquidMetalButton>
              <LiquidMetalButton borderRadius={12} fullWidth className="sm:w-auto sm:inline-flex">
                <Link
                  href="/studio"
                  className="inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2 rounded-xl border border-transparent bg-[#FBF5EC] px-3 sm:px-5 py-2 text-xs sm:text-sm font-semibold text-[#231812] transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[1px] hover:bg-[#F3E6D6] active:translate-y-0 active:scale-[0.985] whitespace-nowrap"
                >
                  <WickSparkIcon className="h-4 w-4 text-[#925107] shrink-0" />
                  <span className="sm:hidden">Prompt Studio</span>
                  <span className="hidden sm:inline">Open Skillwick Studio</span>
                </Link>
              </LiquidMetalButton>
            </div>
          </div>

          <div className="w-full pt-2 sm:pt-3">
            <HeroPromptLauncher />
          </div>
        </div>
      </section>

      <ShowcaseVideoSection />
      <WebsiteExplorerSection />
      <FeaturesAndHowItWorks />
      <FAQSection />
    </div>
  );
}
