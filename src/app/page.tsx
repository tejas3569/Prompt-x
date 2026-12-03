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
  buildHomeJsonLd,
  SITE_DESCRIPTION,
  SITE_NAME,
} from "@/lib/seo/site";

export const metadata: Metadata = {
  title: `${SITE_NAME} — Turn Rough Ideas into Structured AI Prompts`,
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
        className="relative overflow-hidden border-b border-border-subtle bg-grid-subtle"
      >
        {/* Subtle edge vignette keeping center grid lines visible */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,#121713_96%)]"
        />
        {/* Soft warm glow behind headline & visible grid lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-8 sm:top-12 -translate-x-1/2 h-56 w-[36rem] sm:w-[46rem] rounded-full bg-[radial-gradient(circle,rgba(255,122,45,0.16)_0%,rgba(255,198,62,0.07)_42%,transparent_72%)] blur-2xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 pt-6 pb-10 sm:px-6 sm:pt-8 sm:pb-14 lg:pt-4 lg:pb-16 lg:px-8 text-center">
          <FadeIn y={8}>
            <div className="mb-4 sm:mb-6 inline-flex items-center gap-2.5 border border-border-subtle bg-[#181e1a]/90 px-3.5 py-1.5 rounded-lg text-[11px] font-mono uppercase tracking-widest text-ink-secondary">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF7A2D]" />
              PromptX AI · Prompt Engineering Workbench
            </div>
          </FadeIn>

          <FadeIn y={12} delay={0.04}>
            <h1
              id="hero-heading"
              className="mx-auto max-w-3xl text-balance text-3xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-[3.6rem] leading-[1.16]"
            >
              Your Ideas Deserve{" "}
              <span className="relative inline-block text-[#FF7A2D]">
                Better Prompts.
                <span
                  aria-hidden="true"
                  className="mt-1.5 block h-[2px] w-full rounded-full bg-[#FF7A2D]/85"
                />
              </span>
            </h1>
          </FadeIn>

          <FadeIn y={12} delay={0.08}>
            <p className="hidden sm:block mx-auto mt-5 max-w-2xl text-base lg:text-lg text-ink-secondary leading-relaxed">
              Transform simple thoughts into powerful, structured AI prompts with the
              help of intelligent prompt engineering.
            </p>
          </FadeIn>

          <FadeIn y={12} delay={0.05} className="mt-7 sm:mt-9">
            <HeroPromptLauncher />
          </FadeIn>

          <FadeIn y={8} delay={0.06}>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/skills"
                className={buttonVariants({
                  variant: "outline",
                  size: "md",
                  className:
                    "border-[#FF7A2D]/55 bg-[#FF7A2D]/10 text-[#EFF1F0] hover:bg-[#FF7A2D]/20",
                })}
              >
                <Boxes className="h-4 w-4 text-[#FF7A2D]" />
                Open PromptX Skills Hub
              </Link>
              <Link
                href="/studio"
                className={buttonVariants({ variant: "ghost", size: "md" })}
              >
                <Sparkles className="h-4 w-4 text-[#FFC63E]" />
                Prompt Studio Workbench
              </Link>
            </div>
          </FadeIn>

          <FadeIn y={8} delay={0.08}>
            <div className="hidden lg:flex items-center justify-center gap-6 mt-6 text-xs font-mono text-ink-muted">
              <span className="inline-flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[#FF7A2D]" />7 Specialized Modes
              </span>
              <span className="text-border-strong">/</span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[#FFC63E]" />6 AI Platforms
              </span>
              <span className="text-border-strong">/</span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[#636B7B]" />Intent Audit &amp; Alternatives
              </span>
              <span className="text-border-strong">/</span>
              <span>No Sign-Up Required</span>
            </div>
          </FadeIn>
        </div>
      </section>

      <BeforeAfterShowcase />
      <SkillsHubHomeSection />
      <FeaturesAndHowItWorks />
      <FAQSection />
    </div>
  );
}
