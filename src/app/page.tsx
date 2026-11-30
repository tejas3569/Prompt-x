import React from "react";
import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import {
  BeforeAfterShowcase,
  FAQSection,
  FeaturesAndHowItWorks,
  HeroPromptLauncher,
} from "@/components/landing/LandingSections";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/Badge";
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
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16 lg:py-20 lg:px-8 text-center">
          <FadeIn y={8}>
            <Badge variant="outline" className="mb-4 sm:mb-5">
              <Sparkles className="h-3.5 w-3.5 text-[#FF7A2D]" />
              PromptX AI Studio
            </Badge>
          </FadeIn>

          <FadeIn y={12} delay={0.04}>
            <h1
              id="hero-heading"
              className="mx-auto max-w-3xl text-balance text-3xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-[3.5rem] leading-[1.15]"
            >
              Your Ideas Deserve{" "}
              <span className="text-[#c9520e] dark:text-[#FF7A2D]">
                Better Prompts.
              </span>
            </h1>
          </FadeIn>

          <FadeIn y={12} delay={0.08}>
            <p className="mx-auto mt-3 sm:mt-5 max-w-2xl text-sm sm:text-lg text-ink-secondary leading-relaxed">
              Transform simple thoughts into powerful, structured AI prompts
              <span className="hidden sm:inline">
                {" "}
                with the help of intelligent prompt engineering
              </span>
              .
            </p>
          </FadeIn>

          <FadeIn y={16} delay={0.12} className="mt-6 sm:mt-9">
            <HeroPromptLauncher />
          </FadeIn>

          <FadeIn y={8} delay={0.18}>
            <p className="hidden sm:block mt-4 text-xs text-ink-muted">
              No account required to try · Works with ChatGPT, Gemini, Claude, DeepSeek,
              Copilot &amp; Grok
            </p>
          </FadeIn>
        </div>
      </section>

      <BeforeAfterShowcase />
      <FeaturesAndHowItWorks />
      <FAQSection />
    </div>
  );
}
