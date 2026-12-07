import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/button-variants";
import { Card } from "@/components/ui/Card";
import { FadeIn, ScrollReveal } from "@/components/ui/MotionPrimitives";
import { SKILLWICK_GUIDES } from "@/lib/seo/guides";
import { getSiteUrl, SITE_NAME } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "PromptX Guides — Prompt Engineering for Every AI & Mode",
  description:
    "Explore PromptX AI prompt engineering guides for ChatGPT, Google Gemini, Claude, DeepSeek, Microsoft Copilot, Developer Mode, Business, Academic, and Creative workflows.",
  keywords: [
    "PromptX",
    "PromptX AI",
    "PromptX guides",
    "PromptX prompt templates",
    "PromptX for ChatGPT",
    "PromptX for Gemini",
    "PromptX for Claude",
    "PromptX Developer Mode",
  ],
  alternates: {
    canonical: "/prompts",
  },
  openGraph: {
    title: "PromptX Guides & Use Cases — PromptX AI",
    description:
      "Dedicated PromptX prompt optimization guides across every leading AI assistant and engineering mode.",
    url: "/prompts",
  },
};

export default function PromptsHubPage() {
  const siteUrl = getSiteUrl();
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${SITE_NAME} Prompt Engineering Guides`,
    url: `${siteUrl}/prompts`,
    description:
      "Collection of PromptX AI prompt engineering guides for ChatGPT, Gemini, Claude, DeepSeek, Copilot, and specialized workflows.",
    hasPart: SKILLWICK_GUIDES.map((g) => ({
      "@type": "WebPage",
      name: g.title,
      url: `${siteUrl}/prompts/${g.slug}`,
      description: g.shortDescription,
    })),
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
      <JsonLd data={collectionSchema} />

      <FadeIn className="max-w-3xl space-y-4">
        <Badge variant="outline">PromptX AI Knowledge Hub</Badge>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
          PromptX Prompt Engineering Guides
        </h1>
        <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
          Learn how <strong>PromptX AI</strong> (PromptX) transforms rough ideas into
          structured prompts tailored for every major AI assistant and specialized
          workflow—free to launch inside PromptX Studio.
        </p>
        <div className="pt-1">
          <Link href="/studio" className={buttonVariants({ size: "lg" })}>
            <Sparkles className="h-4 w-4" />
            Open PromptX Studio
          </Link>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SKILLWICK_GUIDES.map((guide, idx) => (
          <ScrollReveal key={guide.slug} delay={(idx % 3) * 0.06} className="h-full">
            <Card
              className="h-full p-6 flex flex-col justify-between gap-4 hover:border-border-strong hover:-translate-y-1 transition-all duration-300 shadow-md"
            >
              <div className="space-y-3">
                <Badge variant="outline">{guide.badge}</Badge>
                <h2 className="text-lg font-semibold text-ink">{guide.headline}</h2>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {guide.shortDescription}
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-3 border-t border-border-subtle">
                <Link
                  href={`/prompts/${guide.slug}`}
                  className="text-sm font-medium text-[var(--accent-link)] hover:underline inline-flex items-center gap-1"
                >
                  Read PromptX guide
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/studio?mode=${guide.mode}&idea=${encodeURIComponent(guide.rawExample)}`}
                  className="text-xs text-ink-muted hover:text-ink"
                >
                  Try in Studio
                </Link>
              </div>
            </Card>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
