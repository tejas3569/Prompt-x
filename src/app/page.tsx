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
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-22 lg:px-8 text-center">
          <FadeIn y={10}>
            <Badge variant="outline" className="mb-5">
              <Sparkles className="h-3.5 w-3.5" />
              AI-Powered Prompt Engineering Workspace
            </Badge>
          </FadeIn>

          <FadeIn y={14} delay={0.05}>
            <h1
              id="hero-heading"
              className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl leading-[1.08]"
            >
              Your Ideas Deserve{" "}
              <span className="underline decoration-border-strong decoration-2 underline-offset-8">
                Better Prompts.
              </span>
            </h1>
          </FadeIn>

          <FadeIn y={14} delay={0.1}>
            <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-ink-secondary leading-relaxed">
              Transform simple thoughts into powerful, structured AI prompts with the
              help of intelligent prompt engineering.
            </p>
          </FadeIn>

          <FadeIn y={18} delay={0.15} className="mt-9">
            <HeroPromptLauncher />
          </FadeIn>

          <FadeIn y={8} delay={0.22}>
            <p className="mt-4 text-xs text-ink-muted">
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
