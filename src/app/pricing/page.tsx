import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckMarkIcon,
  ClockRingIcon,
  InfoCircleIcon,
  WickSparkIcon,
} from "@/components/icons/SkillwickIcons";
import { LiquidMetalButton } from "@/components/motion/LiquidMetalCta";
import { SkillwickBotAvatar } from "@/components/motion/SkillwickBotAvatar";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/button-variants";
import { Card } from "@/components/ui/Card";
import { FadeIn, StaggerCard, StaggerContainer } from "@/components/ui/MotionPrimitives";
import { TypewriterSplitText } from "@/components/ui/TypewriterText";
import { buildPricingJsonLd } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "Pricing & Roadmap",
  description:
    "Transparent Skillwick AI pricing: Free tier live today with all 7 enhancement modes, 6 AI compatibility targets, exports, and saved prompt library, alongside planned Pro and Premium roadmap tiers.",
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: "Pricing & Roadmap — Skillwick AI",
    description:
      "Start free today with full Prompt Studio access. Clear separation between live Free capabilities and planned Pro/Premium tiers.",
    url: "/pricing",
  },
};

interface TierSpec {
  name: string;
  price: string;
  period: string;
  status: "Available Now" | "Planned Tier";
  description: string;
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
  features: Array<{
    text: string;
    implemented: boolean;
  }>;
}

const TIERS: TierSpec[] = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    status: "Available Now",
    description:
      "Full access to the core Prompt Studio, all 7 enhancement modes, and personal history when signed in.",
    ctaLabel: "Launch Prompt Studio",
    ctaHref: "/studio",
    features: [
      { text: "All 7 enhancement modes (Quick to Business)", implemented: true },
      { text: "6 AI platform compatibility targets", implemented: true },
      { text: "Improve Existing Prompt + Explanations", implemented: true },
      { text: "Alternative prompt variations & inline editing", implemented: true },
      { text: "Export to .md and .txt + Clipboard copy", implemented: true },
      { text: "Supabase auth, saved prompts & favorites", implemented: true },
    ],
  },
  {
    name: "Pro",
    price: "$19",
    period: "/ month (planned)",
    status: "Planned Tier",
    highlighted: true,
    description:
      "Designed for power users and solo builders needing higher rate limits and multi-model side-by-side runs.",
    ctaLabel: "Explore Current Features",
    ctaHref: "/studio",
    features: [
      { text: "Everything currently in Free", implemented: true },
      { text: "Higher API throughput & priority queue", implemented: false },
      { text: "Saved custom system-prompt presets", implemented: false },
      { text: "Side-by-side multi-provider output diff", implemented: false },
      { text: "Prompt version history & rollback", implemented: false },
      { text: "Billing portal (Stripe integration planned)", implemented: false },
    ],
  },
  {
    name: "Premium",
    price: "$49",
    period: "/ seat / month (planned)",
    status: "Planned Tier",
    description:
      "Built for engineering, marketing, and product teams sharing standardized prompt libraries.",
    ctaLabel: "View Architecture",
    ctaHref: "/dashboard",
    features: [
      { text: "Everything planned in Pro", implemented: false },
      { text: "Shared team prompt workspaces & RBAC", implemented: false },
      { text: "Prompt evaluation rubrics & batch testing", implemented: false },
      { text: "Custom organization style guides", implemented: false },
      { text: "Audit logs & team usage analytics", implemented: false },
      { text: "Dedicated SSO & enterprise SLA", implemented: false },
    ],
  },
];

export default function PricingPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
      <JsonLd data={buildPricingJsonLd()} />
      <FadeIn className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center justify-center gap-2.5">
          <SkillwickBotAvatar type="clover" color="#EA580C" size={32} state="default" glasses="round" label="Pricing assistant" />
          <Badge variant="accent">Transparent Pricing & Roadmap</Badge>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
          <TypewriterSplitText
            prefix="Free today. "
            highlight="No card required."
            highlightClassName="font-[family-name:var(--font-editorial)] italic font-normal text-[#B83B07] tracking-normal"
            inline
            showUnderline
            underlineColorClass="bg-[#C2410C]"
            charDelayMs={24}
            startDelayMs={60}
          />
        </h1>
        <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
          Every core tool—Prompt Studio, Skills Hub, Idea Matcher, exports, and saved history—works right now on the Free plan. Billing isn&apos;t active; Pro and Premium show planned roadmap tiers.
        </p>
      </FadeIn>

      <FadeIn delay={0.08} className="mx-auto max-w-3xl rounded-2xl border border-border-strong bg-surface px-4 py-3.5 flex items-start gap-3 text-xs sm:text-sm text-ink-secondary">
        <InfoCircleIcon className="h-4 w-4 text-ink-muted shrink-0 mt-0.5" />
        <span>
          Items marked <strong className="text-ink">Implemented</strong> work live
          today. Items marked <strong className="text-ink">Planned</strong> are
          upcoming roadmap milestones and do not charge or require a card.
        </span>
      </FadeIn>

      <StaggerContainer className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {TIERS.map((tier) => {
          const tierCard = (
            <Card
              className={
                tier.highlighted
                  ? "h-full p-6 sm:p-7 border-border-strong shadow-[0_16px_36px_-16px_rgba(66,41,24,0.2),0_5px_0_-2px_#EFE1D1,0_5px_0_-1px_#C7AF97] flex flex-col justify-between"
                  : "h-full p-6 sm:p-7 shadow-md flex flex-col justify-between"
              }
            >
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xl font-bold text-ink">{tier.name}</h2>
                <Badge
                  variant={tier.status === "Available Now" ? "success" : "outline"}
                >
                  {tier.status}
                </Badge>
              </div>

              <div className="flex items-baseline gap-1.5">
                <span className="text-4xl font-bold tracking-tight text-ink">
                  {tier.price}
                </span>
                <span className="text-xs text-ink-muted">{tier.period}</span>
              </div>

              <p className="text-sm text-ink-secondary leading-relaxed">
                {tier.description}
              </p>

              <ul className="space-y-2.5 pt-2 border-t border-border-subtle">
                {tier.features.map((feat) => (
                  <li
                    key={feat.text}
                    className="flex items-start justify-between gap-2 text-xs sm:text-sm"
                  >
                    <span className="flex items-start gap-2 text-ink-secondary">
                      {feat.implemented ? (
                        <CheckMarkIcon className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      ) : (
                        <ClockRingIcon className="h-4 w-4 text-ink-muted shrink-0 mt-0.5" />
                      )}
                      <span>{feat.text}</span>
                    </span>
                    <span className="text-[10px] font-medium uppercase tracking-wider text-ink-muted shrink-0 mt-0.5">
                      {feat.implemented ? "Live" : "Planned"}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 mt-6 border-t border-border-subtle">
              {tier.status === "Available Now" ? (
                <LiquidMetalButton fullWidth borderRadius={12}>
                  <Link
                    href={tier.ctaHref}
                    className={buttonVariants({ className: "w-full", variant: "primary" })}
                  >
                    <WickSparkIcon className="h-4 w-4" />
                    {tier.ctaLabel}
                  </Link>
                </LiquidMetalButton>
              ) : (
                <Link
                  href={tier.ctaHref}
                  className={buttonVariants({ className: "w-full", variant: "outline" })}
                >
                  {tier.ctaLabel}
                </Link>
              )}
            </div>
          </Card>
          );
          return (
            <StaggerCard key={tier.name} className="h-full">
              {tierCard}
            </StaggerCard>
          );
        })}
      </StaggerContainer>
    </div>
  );
}
