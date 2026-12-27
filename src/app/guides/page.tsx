import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { LiquidMetalButton } from "@/components/motion/LiquidMetalCta";
import { SkillwickBotAvatar } from "@/components/motion/SkillwickBotAvatar";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/button-variants";
import { Card } from "@/components/ui/Card";
import { TypewriterSplitText } from "@/components/ui/TypewriterText";
import { FadeIn, ScrollReveal } from "@/components/ui/MotionPrimitives";
import { SKILLWICK_GUIDES } from "@/lib/seo/guides";
import { getSiteUrl, SITE_NAME } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "Skillwick Guides — Prompt Engineering for Every AI & Mode",
  description:
    "Explore Skillwick AI prompt engineering guides for ChatGPT, Google Gemini, Claude, DeepSeek, Microsoft Copilot, Developer Mode, Business, Academic, and Creative workflows.",
  keywords: [
    "Skillwick",
    "Skillwick AI",
    "Skillwick Guides",
    "Skillwick prompt templates",
    "Skillwick for ChatGPT",
    "Skillwick for Gemini",
    "Skillwick for Claude",
    "Skillwick Developer Mode",
  ],
  alternates: {
    canonical: "/guides",
  },
  openGraph: {
    title: "Skillwick Guides & Use Cases — Skillwick AI",
    description:
      "Dedicated Skillwick prompt optimization guides across every leading AI assistant and engineering mode.",
    url: "/guides",
  },
};

export default function GuidesHubPage() {
  const siteUrl = getSiteUrl();
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${SITE_NAME} Prompt Engineering Guides`,
    url: `${siteUrl}/guides`,
    description:
      "Collection of Skillwick AI prompt engineering guides for ChatGPT, Gemini, Claude, DeepSeek, Copilot, and specialized workflows.",
    hasPart: SKILLWICK_GUIDES.map((g) => ({
      "@type": "WebPage",
      name: g.title,
      url: `${siteUrl}/guides/${g.slug}`,
      description: g.shortDescription,
    })),
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
      <JsonLd data={collectionSchema} />

      <FadeIn className="max-w-3xl space-y-4">
        <div className="flex items-center gap-3">
          <SkillwickBotAvatar type="clover" color="#EA580C" size={32} state="default" glasses="round" label="Guides assistant" />
          <Badge variant="outline">Skillwick AI Knowledge Hub</Badge>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
          <TypewriterSplitText
            prefix="Skillwick Prompt Engineering "
            highlight="Guides"
            highlightClassName="font-[family-name:var(--font-editorial)] italic font-normal text-[#F97316] tracking-normal"
            inline
            showUnderline
            underlineColorClass="bg-[#EA580C]"
            charDelayMs={24}
            startDelayMs={60}
          />
        </h1>
        <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
          Practical prompt guides for ChatGPT, Claude, Gemini, DeepSeek, Copilot, and software workflows—ready to open directly in Skillwick Studio.
        </p>
        <div className="pt-1">
          <LiquidMetalButton borderRadius={12}>
            <Link
              href="/studio"
              className={buttonVariants({
                size: "lg",
                className: "border-transparent bg-[#0E1216] text-[#F3F5F7] hover:bg-[#14191F]",
              })}
            >
              <Sparkles className="h-4 w-4 text-[#FFC63E]" />
              Open Skillwick Studio
            </Link>
          </LiquidMetalButton>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SKILLWICK_GUIDES.map((guide, idx) => (
          <ScrollReveal key={guide.slug} delay={(idx % 3) * 0.06} className="h-full">
            <Card
              className="h-full p-6 flex flex-col justify-between gap-4 hover:border-border-strong hover:-translate-y-1 transition-[transform,border-color] duration-200 shadow-md"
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
                  href={`/guides/${guide.slug}`}
                  className="text-sm font-medium text-[var(--accent-link)] hover:underline inline-flex items-center gap-1"
                >
                  Read guide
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
