import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowFwdIcon,
  DialGaugeIcon,
  RepoBranchIcon,
  ShieldBadgeIcon,
  SkillGridIcon,
  WickSparkIcon,
} from "@/components/icons/SkillwickIcons";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/button-variants";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "About Skillwick AI",
  description:
    "How Skillwick AI (formerly PromptX) works under the hood: server-side multi-provider AI routing, reusable SKILL.md packs, and zero-signup guest access.",
  alternates: {
    canonical: "/about",
  },
};

const ARCHITECTURE_PILLARS = [
  {
    icon: SkillGridIcon,
    title: "Curated & Generated Agent Skills",
    detail:
      "Every curated pack follows a consistent frontmatter, trigger, workflow, and verification format. Exported .zip bundles drop directly into Claude Code (~/.claude/skills/) or Cursor (.cursor/rules/).",
  },
  {
    icon: DialGaugeIcon,
    title: "5-Provider Server-Side Fallback",
    detail:
      "API requests execute strictly on the server with automatic failover across Groq, Google Gemini, OpenRouter, Anthropic Claude, and DeepSeek—never exposing provider secrets to the browser.",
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
      <section className="space-y-4">
        <Badge variant="accent">About Skillwick AI</Badge>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
          Built to turn plain ideas into repeatable AI instructions.
        </h1>
        <p className="text-base text-ink-secondary leading-relaxed max-w-3xl">
          Skillwick AI (originally launched as PromptX) started from a practical frustration: getting reliable results out of coding assistants and chat models shouldn&apos;t require memorizing magic phrasing or buying closed prompt templates.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            href="/studio"
            className={buttonVariants({ size: "md", variant: "primary" })}
          >
            <WickSparkIcon className="h-4 w-4" />
            Try Prompt Studio
          </Link>
          <Link
            href="/docs"
            className={buttonVariants({ size: "md", variant: "outline" })}
          >
            Read Technical Docs
            <ArrowFwdIcon className="h-3.5 w-3.5" />
          </Link>
          <a
            href="https://github.com/tejas3569/Prompt-x"
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ size: "md", variant: "outline" })}
          >
            <RepoBranchIcon className="h-4 w-4 text-[#FFC63E]" />
            View Source on GitHub
          </a>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {ARCHITECTURE_PILLARS.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title} className="p-6 space-y-3 bg-surface">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-strong bg-elevated text-[#EA580C]">
                <Icon className="h-4 w-4" />
              </div>
              <h2 className="text-base font-semibold text-ink">{item.title}</h2>
              <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                {item.detail}
              </p>
            </Card>
          );
        })}
      </section>

      <section className="rounded-2xl border border-border-strong bg-surface p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-bold text-ink">Design Principles</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 text-sm text-ink-secondary leading-relaxed">
          <div className="space-y-1.5">
            <h3 className="font-semibold text-ink">Guest-First Access</h3>
            <p>
              Core enhancement modes, the 100+ Skills Hub catalog, quality diagnostics, and file exports work right away with zero account required. Accounts are strictly optional for cloud sync.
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
            <h3 className="font-semibold text-ink">Open Codebase</h3>
            <p>
              Inspect the Next.js App Router source, Zod schemas, PKZIP packager, and AI fallback engine directly in the{" "}
              <a
                href="https://github.com/tejas3569/Prompt-x"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#CC5500] hover:underline"
              >
                Prompt-x GitHub repository
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
