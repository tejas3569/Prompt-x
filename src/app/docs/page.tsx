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
import { LiquidMetalButton } from "@/components/motion/LiquidMetalCta";
import { SkillwickBotAvatar } from "@/components/motion/SkillwickBotAvatar";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/button-variants";
import { Card } from "@/components/ui/Card";
import { TypewriterSplitText } from "@/components/ui/TypewriterText";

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
        <div className="flex items-center gap-3">
          <SkillwickBotAvatar type="clover" color="#EA580C" size={34} state="default" glasses="round" label="Docs assistant" />
          <Badge variant="accent">Documentation</Badge>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
          <TypewriterSplitText
            prefix="Skillwick Documentation & "
            highlight="Skill Pack Spec"
            highlightClassName="font-[family-name:var(--font-editorial)] italic font-normal text-[#F97316] tracking-normal"
            breakBeforeHighlight
            showUnderline
            underlineColorClass="bg-[#EA580C]"
            charDelayMs={22}
            startDelayMs={60}
          />
        </h1>
        <p className="text-base text-ink-secondary leading-relaxed max-w-3xl">
          Install paths, folder layout, and the <code className="text-[#FDBA74]">SKILL.md</code> format for Claude Code, Cursor, Codex, and Gemini.
        </p>
      </section>

      {/* Quickstart Installation Paths */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-ink">1. Installing Exported Skill Packs</h2>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 items-stretch">
          <Card className="lg:col-span-7 p-6 space-y-3 bg-surface border-[#CC5500]/40 flex flex-col justify-between">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-base font-semibold text-ink">
                  <SkillGridIcon className="h-4 w-4 text-[#EA580C]" />
                  Claude Code (Recommended Workspace Format)
                </div>
                <span className="font-mono text-[11px] text-[#FFC63E]">Primary</span>
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Extract the downloaded Skillwick .zip bundle directly into your project or global Claude skills directory. Supporting checklists unpack automatically alongside the main skill file.
              </p>
            </div>
            <div className="rounded-xl border border-border-subtle bg-elevated p-4 font-mono text-xs text-ink space-y-1">
              <div>~/.claude/skills/&lt;skill-slug&gt;/SKILL.md</div>
              <div className="text-ink-muted">~/.claude/skills/&lt;skill-slug&gt;/references/checklist.md</div>
            </div>
          </Card>

          <Card className="lg:col-span-5 divide-y divide-border-subtle bg-surface overflow-hidden flex flex-col justify-between">
            <div className="p-5 space-y-2 flex-1">
              <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                <WickSparkIcon className="h-4 w-4 text-[#FFC63E]" />
                Cursor IDE Rules
              </div>
              <p className="text-xs text-ink-secondary leading-relaxed">
                Save exported rules directly inside your repository:
              </p>
              <div className="rounded-lg border border-border-subtle bg-elevated px-3 py-2 font-mono text-[11px] text-ink">
                .cursor/rules/&lt;skill-slug&gt;.mdc
              </div>
            </div>

            <div className="p-5 space-y-2 flex-1">
              <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                <PackZipIcon className="h-4 w-4 text-[#94A3B8]" />
                ChatGPT &amp; Gemini
              </div>
              <p className="text-xs text-ink-secondary leading-relaxed">
                Use Copy to Clipboard and paste straight into Custom Instructions, Projects, or Gemini Gems.
              </p>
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
          <LiquidMetalButton borderRadius={12}>
            <Link
              href="/skills"
              className={buttonVariants({ size: "sm", variant: "primary" })}
            >
              Open Skills Hub
              <ArrowFwdIcon className="h-3.5 w-3.5" />
            </Link>
          </LiquidMetalButton>
          <LiquidMetalButton borderRadius={12}>
            <Link
              href="/studio"
              className={buttonVariants({ size: "sm", variant: "outline" })}
            >
              Launch Prompt Studio
            </Link>
          </LiquidMetalButton>
        </div>
      </section>
    </div>
  );
}
