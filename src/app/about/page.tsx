import React from "react";
import type { Metadata } from "next";
import { TOTAL_SKILLS_LABEL } from "@/lib/constants/site-stats";
import Link from "next/link";
import {
  ArrowFwdIcon,
  DialGaugeIcon,
  ShieldBadgeIcon,
  SkillGridIcon,
  WickSparkIcon,
} from "@/components/icons/SkillwickIcons";
import { LiquidMetalButton } from "@/components/motion/LiquidMetalCta";
import { Reveal } from "@/components/motion/Reveal";
import { SkillwickBotRoster } from "@/components/motion/SkillwickBotAvatar";
import { SkillwickOrb } from "@/components/motion/SkillwickOrbs";
import { buttonVariants } from "@/components/ui/button-variants";
import { Card } from "@/components/ui/Card";
import { TypewriterSplitText } from "@/components/ui/TypewriterText";

export const metadata: Metadata = {
  title: "About Skillwick AI",
  description:
    "How Skillwick AI works under the hood: server-side multi-provider AI routing, reusable SKILL.md packs, and guest-first access.",
  alternates: {
    canonical: "/about",
  },
};

const SECONDARY_PILLARS = [
  {
    icon: SkillGridIcon,
    title: "Curated & Generated Agent Skills",
    detail:
      "Every curated pack follows a consistent frontmatter, trigger, workflow, and verification format. Exported .zip bundles drop directly into Claude Code (~/.claude/skills/) or Cursor (.cursor/rules/).",
  },
  {
    icon: ShieldBadgeIcon,
    title: "SSRF & Safety Validation",
    detail:
      "GitHub imports restrict hosts to verified raw/repo endpoints, uploaded files pass deterministic security pattern checks, and Supabase user saves enforce row-level security (RLS).",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
      <Reveal className="space-y-4">
        <p className="editorial-kicker">About Skillwick AI</p>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-ink">
          <TypewriterSplitText
            prefix="Write clearer prompts."
            highlight="Ship reusable agent skills."
            highlightClassName="font-[family-name:var(--font-editorial)] italic font-normal text-[1.1em] text-[#A6340B] tracking-normal"
            breakBeforeHighlight
            showUnderline
            underlineColorClass="bg-[#B83C0E]/80"
          />
        </h1>
        <p className="text-base text-ink-secondary leading-relaxed max-w-3xl">
          Skillwick AI grew out of a simple annoyance: getting consistent output from coding assistants and chat models shouldn&apos;t mean guessing phrasing or buying locked prompt packs.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <LiquidMetalButton borderRadius={10}>
            <Link
              href="/studio"
              className={buttonVariants({ size: "md", variant: "primary" })}
            >
              <WickSparkIcon className="h-4 w-4" />
              Try Prompt Studio
            </Link>
          </LiquidMetalButton>
          <LiquidMetalButton borderRadius={10} tone="paper">
            <Link
              href="/docs"
              className={buttonVariants({ size: "md", variant: "outline" })}
            >
              Read Technical Docs
              <ArrowFwdIcon className="h-3.5 w-3.5" />
            </Link>
          </LiquidMetalButton>
          <SkillwickBotRoster size={24} />
          <SkillwickOrb
            state="searching"
            size={32}
            color="#B83C0E"
            label="About thinking orb"
          />
        </div>
      </Reveal>

      <Reveal delay={0.08} className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
        <Card className="lg:col-span-7 p-6 sm:p-7 space-y-4 bg-surface border-[#C2410C]/40 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-strong bg-elevated text-[#C2410C]">
              <DialGaugeIcon className="h-4 w-4" />
            </div>
            <h2 className="text-xl font-bold text-ink">
              5-Provider Server-Side Fallback Engine
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Every enhancement, skill generation, and diagnostic call executes strictly on the server with automatic failover across five providers—keeping API keys private and requests resilient during rate spikes.
            </p>
          </div>
          <div className="rounded-xl border border-border-subtle bg-elevated/60 p-4 space-y-2">
            <div className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Automatic Routing Order
            </div>
            <div className="font-mono text-xs text-ink leading-relaxed">
              Groq (gpt-oss-120b) &rarr; Google Gemini &rarr; OpenRouter &rarr; Anthropic Claude &rarr; DeepSeek
            </div>
          </div>
        </Card>

        <Card className="lg:col-span-5 divide-y divide-border-subtle bg-surface flex flex-col justify-between overflow-hidden">
          {SECONDARY_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="p-6 space-y-2.5 flex-1">
                <div className="flex items-center gap-2.5">
                  <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-strong bg-elevated text-[#925107]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h2 className="text-base font-semibold text-ink">{item.title}</h2>
                </div>
                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </Card>
      </Reveal>

      <Reveal delay={0.12} className="paper-sheet paper-fold rounded-xl p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-bold text-ink">Design Principles</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 text-sm text-ink-secondary leading-relaxed">
          <div className="space-y-1.5">
            <h3 className="font-semibold text-ink">Guest-First Access</h3>
            <p>
              Core enhancement modes, the {TOTAL_SKILLS_LABEL} Skills Hub catalog, quality diagnostics, and file exports work right away with guest access. Accounts are optional for cloud sync.
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-semibold text-ink">Model-Agnostic Structure</h3>
            <p>
              Every prompt and skill pack avoids vendor lock-in syntax by default so you can run the exact same instructions in ChatGPT, Claude Code, Cursor, Gemini, Codex, or DeepSeek.
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-semibold text-ink">Deterministic Quality Audits</h3>
            <p>
              Skill packs are scored locally on completeness, trigger clarity, actionability, concrete examples, and safety patterns before any optional AI rewrite runs.
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-semibold text-ink">Server-Side Security</h3>
            <p>
              All AI calls, Zod schema validation checks, and PKZIP skill pack builds run strictly on the server so API keys never touch the browser.
            </p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
