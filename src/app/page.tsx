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
import { Reveal, Stagger, StaggerItem } from "@/components/ui/MotionPrimitives";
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
    <div className="flex flex-col">
      <JsonLd data={buildHomeJsonLd()} />

      {/* Hero */}
      <section
        aria-labelledby="hero-heading"
        className="relative overflow-hidden border-b border-border-subtle bg-grid-subtle bg-[#020403] shadow-[inset_0_0_120px_32px_#020403]"
      >
        <div className="relative mx-auto max-w-6xl px-4 pt-5 pb-8 sm:px-6 sm:pt-6 sm:pb-10 lg:pt-4 lg:pb-10 lg:px-8 text-center">
          <Stagger immediate stagger={0.06}>
            <StaggerItem>
              <div className="mb-3 sm:mb-4 inline-flex max-w-full items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap border border-border-subtle bg-[#0a0d0b]/95 px-3 sm:px-3.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-mono uppercase tracking-wider sm:tracking-widest text-ink-secondary">
                <span className="h-1.5 w-1.5 rounded-full bg-[#CC5500] shrink-0" />
                <span className="shrink-0">Skillwick AI &middot;</span>
                <span className="text-[#EFF1F0]">AI Skills &amp; Prompts</span>
              </div>
            </StaggerItem>

            <StaggerItem>
              <h1
                id="hero-heading"
                className="mx-auto max-w-4xl text-[1.5rem] sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-ink leading-[1.24]"
              >
                <span>Your Ideas Deserve</span>
                <br />
                <span className="relative inline-block text-accent">
                  Better Skills &amp; Prompts.
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1 left-0 right-0 h-[3px] rounded-full bg-accent/60"
                  />
                </span>
              </h1>
            </StaggerItem>

            <StaggerItem>
              <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-ink-secondary leading-relaxed">
                Start with 100+ ready-to-use AI skills, build custom agent packs in minutes, and turn rough thoughts into clear prompts—simple enough for complete beginners.
              </p>
            </StaggerItem>

            <StaggerItem>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3 w-full">
                <Link
                  href="/skills"
                  className={buttonVariants({
                    variant: "primary",
                    size: "md",
                    className: "border border-[#FFC63E]/70 px-4 py-2.5 font-bold whitespace-nowrap",
                  })}
                >
                  <Boxes className="h-4 w-4 shrink-0" />
                  <span>Explore Skills Hub</span>
                  <span className="rounded-full bg-[#020403]/35 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#FFC63E]">
                    Main
                  </span>
                </Link>
                <Link
                  href="/studio"
                  className={buttonVariants({ variant: "outline", size: "md" })}
                >
                  <Sparkles className="h-4 w-4 text-[#FFC63E]" />
                  Open Skillwick Studio
                </Link>
              </div>
            </StaggerItem>
          </Stagger>

          <Reveal immediate delay={0.28} className="mt-5">
            <HeroPromptLauncher />
          </Reveal>

          <Reveal immediate delay={0.34}>
            <div className="hidden sm:flex flex-wrap items-center justify-center gap-5 mt-5 text-xs font-mono text-ink-muted">
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#CC5500]" />100+ Ready AI Skills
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
