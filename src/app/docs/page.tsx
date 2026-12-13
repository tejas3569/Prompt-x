import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowFwdIcon,
  PackZipIcon,
  ShieldBadgeIcon,
  SkillGridIcon,
  WickSparkIcon,
} from "@/components/icons/SkillwickIcons";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/button-variants";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Documentation & SKILL.md Spec",
  description:
    "Reference guide for installing Skillwick .md and .zip skill packs in Claude Code, Cursor, Codex, and Gemini, plus prompt enhancement modes and quality scoring.",
  alternates: {
    canonical: "/docs",
  },
};

const SKILL_SECTIONS = [
  {
    name: "Metadata Header",
    purpose: "Defines the slug name, one-line trigger summary, and supported agent targets.",
  },
  {
    name: "Purpose & Scope",
    purpose: "States the concrete problem solved and when the assistant should ignore the skill.",
  },
  {
    name: "Trigger Conditions",
    purpose: "Explicit file patterns, error classes, or user phrases that activate the workflow.",
  },
  {
    name: "Core Instructions & Guardrails",
    purpose: "Testable do/don't rules preventing silent assumptions or destructive actions.",
  },
  {
    name: "Execution Workflow & Examples",
    purpose: "Numbered verification steps and sample expected findings or diff outputs.",
  },
];

export default function DocsPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
      <section className="space-y-4">
        <Badge variant="accent">Documentation</Badge>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
          Skillwick Documentation &amp; Skill Pack Spec
        </h1>
        <p className="text-base text-ink-secondary leading-relaxed max-w-3xl">
          Everything you need to craft clear prompts in Prompt Studio, generate reusable skill bundles in Skills Hub, and install exported files into local AI coding tools.
        </p>
      </section>

      {/* Quickstart Installation Paths */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-ink">1. Installing Exported Skill Packs</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card className="p-5 space-y-2.5 bg-surface">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <SkillGridIcon className="h-4 w-4 text-[#EA580C]" />
              Claude Code
            </div>
            <p className="text-xs text-ink-secondary leading-relaxed">
              Extract the downloaded .zip bundle into your project or global skills folder:
            </p>
            <div className="rounded-lg border border-border-subtle bg-elevated px-3 py-2 font-mono text-[11px] text-ink">
              ~/.claude/skills/&lt;skill-slug&gt;/SKILL.md
            </div>
          </Card>

          <Card className="p-5 space-y-2.5 bg-surface">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <WickSparkIcon className="h-4 w-4 text-[#FFC63E]" />
              Cursor IDE
            </div>
            <p className="text-xs text-ink-secondary leading-relaxed">
              Drop the exported Markdown file inside your workspace rules directory:
            </p>
            <div className="rounded-lg border border-border-subtle bg-elevated px-3 py-2 font-mono text-[11px] text-ink">
              .cursor/rules/&lt;skill-slug&gt;.mdc
            </div>
          </Card>

          <Card className="p-5 space-y-2.5 bg-surface">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <PackZipIcon className="h-4 w-4 text-[#94A3B8]" />
              ChatGPT &amp; Gemini
            </div>
            <p className="text-xs text-ink-secondary leading-relaxed">
              Click Copy to Clipboard and paste directly into Custom Instructions or Gems.
            </p>
            <div className="rounded-lg border border-border-subtle bg-elevated px-3 py-2 font-mono text-[11px] text-ink">
              Universal Markdown / Plain Prompt
            </div>
          </Card>
        </div>
      </section>

      {/* Skill Spec Breakdown */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-ink">2. Anatomy of a High-Scoring Skill Pack</h2>
        <div className="rounded-2xl border border-border-strong bg-surface divide-y divide-border-subtle overflow-hidden">
          {SKILL_SECTIONS.map((sec, idx) => (
            <div
              key={sec.name}
              className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#EA580C]">
                  0{idx + 1}
                </span>
                <span className="text-sm font-semibold text-ink">{sec.name}</span>
              </div>
              <p className="text-xs sm:text-sm text-ink-secondary max-w-xl">
                {sec.purpose}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Quality & Safety Notes */}
      <section className="rounded-2xl border border-border-strong bg-surface p-6 space-y-4">
        <div className="flex items-center gap-2 text-base font-bold text-ink">
          <ShieldBadgeIcon className="h-5 w-5 text-emerald-400" />
          3. Quality Scoring &amp; Safety Checks
        </div>
        <p className="text-sm text-ink-secondary leading-relaxed">
          Before you export or share a skill, Skill Tools evaluates structure across Clarity, Completeness, Determinism, Actionability, and Safety (0–100). Any pattern suggesting destructive shell commands, secret exfiltration, or unverified remote script execution is flagged automatically.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href="/skills"
            className={buttonVariants({ size: "sm", variant: "primary" })}
          >
            Open Skills Hub
            <ArrowFwdIcon className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/studio"
            className={buttonVariants({ size: "sm", variant: "outline" })}
          >
            Launch Prompt Studio
          </Link>
        </div>
      </section>
    </div>
  );
}
