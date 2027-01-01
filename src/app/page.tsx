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
import { TypewriterSplitText } from "@/components/ui/TypewriterText";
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
        {/* Calm letterpress specimen-sheet backdrop with corner crop marks */}
        <HeroFluxBackground />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-8 pb-10 sm:px-6 sm:pt-10 sm:pb-12 lg:py-8 xl:py-12 lg:px-8 text-center flex flex-col items-center gap-4 sm:gap-5 xl:gap-6">
          <div className="editorial-kicker">
            <span className="sm:hidden">{TOTAL_SKILLS_LABEL} Skills &middot; 7 Modes &middot; 6 Targets</span>
            <span className="hidden sm:inline">{TOTAL_SKILLS_LABEL} Tested Skills &middot; {MODE_AND_TARGET_SUMMARY}</span>
          </div>

          <div className="space-y-3 sm:space-y-4">
            <h1
              id="hero-heading"
              className="mx-auto max-w-4xl text-[1.9rem] sm:text-[2.6rem] lg:text-[2.95rem] xl:text-[3.55rem] font-semibold tracking-[-0.03em] text-ink leading-[1.12]"
            >
              <TypewriterSplitText
                prefix="Turn rough prompts into"
                highlight="production-ready AI specs."
                highlightClassName="font-[family-name:var(--font-editorial)] italic font-normal text-[1.12em] text-[#A6340B] tracking-[-0.005em]"
                breakBeforeHighlight
                showUnderline
                underlineColorClass="bg-[#B83C0E]/80"
                startDelayMs={40}
                typingKey="hero"
              />
            </h1>

            <p className="mx-auto max-w-xl text-[15px] sm:text-base text-ink-secondary leading-relaxed">
              Describe what you want in plain words — get matched agent skills and ready-to-paste prompts, with no complex setup.
            </p>
          </div>

          <div className="mx-auto w-full max-w-[356px] sm:max-w-none flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-3.5 pt-1">
            <LiquidMetalButton borderRadius={10} fullWidth className="sm:w-auto sm:inline-flex">
              <Link
                href="/finder"
                className="inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2 px-5 py-2 text-sm font-semibold text-[#FFFCF6] whitespace-nowrap"
              >
                <Compass className="h-4 w-4 text-[#FBE1C8] shrink-0" strokeWidth={1.75} />
                <span>Try Idea Matcher</span>
              </Link>
            </LiquidMetalButton>
            <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center sm:gap-3">
              <LiquidMetalButton borderRadius={10} fullWidth tone="paper" className="sm:w-auto sm:inline-flex">
                <Link
                  href="/skills"
                  className="inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2 px-3 sm:px-5 py-2 text-xs sm:text-sm font-semibold text-[#1F1711] whitespace-nowrap"
                >
                  <SkillGridIcon className="h-4 w-4 text-[#B83C0E] shrink-0" />
                  <span className="sm:hidden">Skills Hub</span>
                  <span className="hidden sm:inline">Explore Skills Hub</span>
                </Link>
              </LiquidMetalButton>
              <LiquidMetalButton borderRadius={10} fullWidth tone="paper" className="sm:w-auto sm:inline-flex">
                <Link
                  href="/studio"
                  className="inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2 px-3 sm:px-5 py-2 text-xs sm:text-sm font-semibold text-[#1F1711] whitespace-nowrap"
                >
                  <WickSparkIcon className="h-4 w-4 text-[#8A520B] shrink-0" />
                  <span className="sm:hidden">Prompt Studio</span>
                  <span className="hidden sm:inline">Open Skillwick Studio</span>
                </Link>
              </LiquidMetalButton>
            </div>
          </div>

          <div className="w-full pt-3 sm:pt-4">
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
