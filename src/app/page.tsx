import React from "react";
import { Sparkles } from "lucide-react";
import {
  BeforeAfterShowcase,
  FAQSection,
  FeaturesAndHowItWorks,
  HeroPromptLauncher,
} from "@/components/landing/LandingSections";
import { Badge } from "@/components/ui/Badge";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border-subtle bg-grid-subtle">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 text-center">
          <Badge variant="outline" className="mb-5">
            <Sparkles className="h-3.5 w-3.5" />
            AI-Powered Prompt Engineering Workspace
          </Badge>

          <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl leading-[1.08]">
            Your Ideas Deserve{" "}
            <span className="underline decoration-border-strong decoration-2 underline-offset-8">
              Better Prompts.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-ink-secondary leading-relaxed">
            Transform simple thoughts into powerful, structured AI prompts with the
            help of intelligent prompt engineering.
          </p>

          <div className="mt-9">
            <HeroPromptLauncher />
          </div>

          <p className="mt-4 text-xs text-ink-muted">
            No account required to try · Works with ChatGPT, Gemini, Claude, DeepSeek,
            Copilot & Grok
          </p>
        </div>
      </section>

      <BeforeAfterShowcase />
      <FeaturesAndHowItWorks />
      <FAQSection />
    </div>
  );
}
