"use client";

import React, { useDeferredValue, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookmarkPlus,
  ChevronDown,
  Code2,
  Download,
  Eye,
  FileArchive,
  Gauge,
  PenTool,
  Sparkles,
  Wand2,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import {
  downloadSkillMarkdownFile,
  downloadSkillZipBundle,
  SafeSkillMarkdownPreview,
} from "@/components/skills/SkillPreviewRenderer";
import {
  QualityScoreRing,
  SafetyStatusBadge,
} from "@/components/skills/SkillQualityBadge";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/FormControls";
import { GooeyPills } from "@/components/motion/GooeyPills";
import { LiquidMetalButton } from "@/components/motion/LiquidMetalCta";
import { SkillwickBorderBeam } from "@/components/motion/SkillwickBorderBeam";
import { SkillwickBotAvatar } from "@/components/motion/SkillwickBotAvatar";
import { SkillwickOrb } from "@/components/motion/SkillwickOrbs";
import { EASE_SMOOTH, FloatingWindow } from "@/components/ui/MotionPrimitives";
import {
  SKILL_CATEGORIES,
  SKILL_TARGET_AGENTS,
} from "@/lib/constants/skill-config";
import { renderCanonicalSkillMd } from "@/lib/skills/ai-skills";
import { scanSkillSafety, slugifySkillName } from "@/lib/skills/parser";
import { evaluateSkillQualityDeterministic } from "@/lib/skills/quality";
import { safeJsonFetch } from "@/lib/utils/safe-fetch";
import type {
  GeneratedSkillPayload,
  SkillTargetAgent,
} from "@/types/skill";

const SKILL_STARTERS = [
  {
    label: "API Security Audit",
    prompt: "Audit Next.js App Router API routes for authentication leaks, missing Zod input validation, SQL injection patterns, and rate-limit gaps, then output actionable fix patches.",
  },
  {
    label: "UI Polish Reviewer",
    prompt: "Review React & Tailwind components for visual hierarchy, spacing consistency, responsive mobile layout issues, contrast ratios, and micro-interaction smoothness.",
  },
  {
    label: "SQL Migration Guard",
    prompt: "Inspect PostgreSQL schema migrations for lock risks, missing indexes, RLS policy gaps, and safe rollback steps before production deploys.",
  },
  {
    label: "Motion Graphics Director",
    prompt: "Design beat-synced 2D/3D explainer storyboards with camera moves, typography pacing, sound cues, and crisp scene transitions.",
  },
];

const COMPLEXITY_ITEMS = [
  { id: "focused" as const, label: "Focused" },
  { id: "standard" as const, label: "Standard" },
  { id: "comprehensive" as const, label: "Comprehensive" },
];

const VIEW_MODE_ITEMS = [
  {
    id: "preview" as const,
    label: (
      <span className="inline-flex items-center gap-1">
        <Eye className="h-3.5 w-3.5" /> Preview
      </span>
    ),
  },
  {
    id: "raw" as const,
    label: (
      <span className="inline-flex items-center gap-1">
        <Code2 className="h-3.5 w-3.5" /> Edit
      </span>
    ),
  },
  {
    id: "quality" as const,
    label: (
      <span className="inline-flex items-center gap-1">
        <Gauge className="h-3.5 w-3.5" /> Score
      </span>
    ),
  },
];

interface SkillGeneratorDraft {
  goalPrompt?: string;
  targetAgent?: SkillTargetAgent;
  category?: string;
  complexity?: "focused" | "standard" | "comprehensive";
  includeSupportingFiles?: boolean;
  generated?: GeneratedSkillPayload | null;
  name?: string;
  description?: string;
  triggersText?: string;
  instructionsText?: string;
  workflowsText?: string;
  examplesText?: string;
  skillMd?: string;
  viewMode?: "preview" | "raw" | "quality";
}

function readGeneratorDraft(storageKey: string): SkillGeneratorDraft | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(storageKey);
    return raw ? (JSON.parse(raw) as SkillGeneratorDraft) : null;
  } catch {
    return null;
  }
}

export function SkillGeneratorPanel({
  mode,
  existingNames,
  onSaved,
  paused = false,
}: {
  mode: "generator" | "create";
  existingNames: string[];
  onSaved: () => Promise<void> | void;
  paused?: boolean;
}) {
  const { user, toast } = useApp();
  const storageKey = `skillwick:skill-draft:${mode}:v1`;
  const [saved] = useState<SkillGeneratorDraft | null>(() => readGeneratorDraft(storageKey));

  // Generator state
  const [goalPrompt, setGoalPrompt] = useState(saved?.goalPrompt ?? "");
  const [targetAgent, setTargetAgent] = useState<SkillTargetAgent>(
    saved?.targetAgent ?? "Claude Code"
  );
  const [category, setCategory] = useState(saved?.category ?? "Web & Frontend");
  const [complexity, setComplexity] = useState<"focused" | "standard" | "comprehensive">(
    saved?.complexity ?? "standard"
  );
  const [includeSupportingFiles, setIncludeSupportingFiles] = useState(
    saved?.includeSupportingFiles ?? true
  );
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState<GeneratedSkillPayload | null>(
    saved?.generated ?? null
  );

  // Shared / Manual Create state
  const [name, setName] = useState(saved?.name ?? "");
  const [description, setDescription] = useState(saved?.description ?? "");
  const [triggersText, setTriggersText] = useState(saved?.triggersText ?? "");
  const [instructionsText, setInstructionsText] = useState(saved?.instructionsText ?? "");
  const [workflowsText, setWorkflowsText] = useState(saved?.workflowsText ?? "");
  const [examplesText, setExamplesText] = useState(saved?.examplesText ?? "");
  const [skillMd, setSkillMd] = useState(saved?.skillMd ?? "");
  const [viewMode, setViewMode] = useState<"preview" | "raw" | "quality">(
    saved?.viewMode ?? "preview"
  );
  const [showEnhancedPrompt, setShowEnhancedPrompt] = useState(false);
  const [saving, setSaving] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);

  const hasDraftContent = Boolean(
    goalPrompt.trim() ||
      name.trim() ||
      description.trim() ||
      triggersText.trim() ||
      instructionsText.trim() ||
      workflowsText.trim() ||
      examplesText.trim() ||
      skillMd.trim() ||
      generated
  );

  const handleClearDraft = () => {
    setGoalPrompt("");
    setName("");
    setDescription("");
    setTriggersText("");
    setInstructionsText("");
    setWorkflowsText("");
    setExamplesText("");
    setSkillMd("");
    setGenerated(null);
    setGenError(null);
    setShowEnhancedPrompt(false);
    setViewMode("preview");
    try {
      window.sessionStorage.removeItem(storageKey);
    } catch {
      // Ignore
    }
    toast("Draft cleared.", "info");
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const draft: SkillGeneratorDraft = {
          goalPrompt,
          targetAgent,
          category,
          complexity,
          includeSupportingFiles,
          generated,
          name,
          description,
          triggersText,
          instructionsText,
          workflowsText,
          examplesText,
          skillMd,
          viewMode,
        };
        window.sessionStorage.setItem(storageKey, JSON.stringify(draft));
      } catch {
        // Ignore storage quota errors
      }
    }, 300);
    return () => window.clearTimeout(timer);
  }, [
    storageKey,
    goalPrompt,
    targetAgent,
    category,
    complexity,
    includeSupportingFiles,
    generated,
    name,
    description,
    triggersText,
    instructionsText,
    workflowsText,
    examplesText,
    skillMd,
    viewMode,
  ]);

  const deferredName = useDeferredValue(name);
  const deferredSkillMd = useDeferredValue(skillMd);

  const liveQuality = useMemo(() => {
    if (!deferredSkillMd.trim()) return null;
    return evaluateSkillQualityDeterministic(
      deferredName.trim() || "Skillwick Skill",
      deferredSkillMd,
      targetAgent
    );
  }, [deferredName, deferredSkillMd, targetAgent]);

  const liveSafetyWarnings = useMemo(() => {
    if (!deferredSkillMd.trim()) return [];
    return scanSkillSafety(deferredSkillMd);
  }, [deferredSkillMd]);

  const handleGenerate = async () => {
    setGenError(null);
    setGenerating(true);
    try {
      const res = await safeJsonFetch<{ skill?: GeneratedSkillPayload }>(
        "/api/skills/generate",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            prompt: goalPrompt.trim(),
            targetAgent,
            category,
            includeSupportingFiles,
            complexity,
            existingNames,
          }),
        }
      );
      if (!res.ok || !res.data.skill) {
        setGenError(res.ok ? "AI Skill Generator failed. Please retry." : res.error);
        return;
      }

      const payload = res.data.skill;
      setGenerated(payload);
      setName(payload.name);
      setDescription(payload.description);
      setSkillMd(payload.skillMd);
      toast(`Generated "${payload.name}"`, "success");
    } finally {
      setGenerating(false);
    }
  };

  const buildManualMarkdown = () => {
    const cleanName = name.trim() || "Custom Agent Skill";
    const splitLines = (text: string) =>
      text
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean);

    const rendered = renderCanonicalSkillMd({
      name: cleanName,
      slug: slugifySkillName(cleanName),
      description: description.trim() || "Custom Skillwick skill specification.",
      category,
      targetAgent,
      supportedAgents: [targetAgent, "Universal"],
      tags: [slugifySkillName(category)],
      sections: {
        purpose: description.trim() || "Structured custom skill guidelines.",
        triggers: splitLines(triggersText),
        instructions: splitLines(instructionsText),
        workflows: splitLines(workflowsText),
        examples: splitLines(examplesText),
        guidelines: ["Verify assumptions before modifying workspace files."],
        outputFormat: "Provide concise summary, diffs/decisions, and verification output.",
      },
    });
    setSkillMd(rendered);
    return rendered;
  };

  const handleSave = async () => {
    if (!user) {
      toast("Sign in to save skills to your Skillwick library.", "info");
      return;
    }

    const activeMarkdown =
      mode === "create" && !skillMd.trim() ? buildManualMarkdown() : skillMd.trim();
    const activeName = name.trim();

    if (activeName.length < 2 || activeMarkdown.length < 15) {
      toast("Provide a skill name and valid SKILL.md content before saving.", "error");
      return;
    }

    setSaving(true);
    try {
      const res = await safeJsonFetch("/api/skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: activeName,
          description: description.trim() || "Skillwick Skill",
          category,
          target_agent: targetAgent,
          supported_agents: generated?.supportedAgents ?? [targetAgent, "Universal"],
          tags: generated?.tags ?? [slugifySkillName(category)],
          origin_type: mode === "generator" ? "generated" : "created",
          skill_md: activeMarkdown,
          supporting_files: generated?.supportingFiles ?? [],
          structured_sections: generated?.sections ?? {},
          safety_warnings: scanSkillSafety(activeMarkdown),
          change_note:
            mode === "generator"
              ? `Generated with AI for ${targetAgent}`
              : "Created in Skillwick Skill Builder",
        }),
      });
      if (!res.ok) {
        toast(res.error, "error");
        return;
      }

      toast(`Saved "${activeName}" to My Skills!`, "success");
      await onSaved();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <FloatingWindow
        highlighted
        animateIn={false}
        title={
          mode === "generator"
            ? "Automatic AI Skill Generator"
            : "Create Your Own Skill (SKILL.md Authoring)"
        }
        badge={
          <div className="flex items-center gap-2">
            {hasDraftContent && (
              <button
                type="button"
                onClick={handleClearDraft}
                className="rounded-md border border-border-subtle bg-elevated/60 px-2 py-0.5 text-[11px] font-medium text-ink-secondary hover:border-border-strong hover:text-ink transition-colors cursor-pointer"
              >
                Clear
              </button>
            )}
            <Badge variant="accent">
              {mode === "generator" ? "Skillwick Enhanced Pipeline" : "Manual Spec"}
            </Badge>
          </div>
        }
        className="lg:col-span-5 lg:shadow-md lg:[contain:layout_style]"
      >
        <div className="p-5 space-y-3.5">
          <div className="flex items-start gap-2.5 rounded-xl border border-[#DECBB7] bg-[#EBDACA]/35 px-3 py-2.5 text-[11px] text-ink-secondary leading-relaxed">
            <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C2410C] shadow-[0_0_8px_rgba(234,88,12,0.8)]" />
            <span>
              {mode === "generator" ? (
                <>
                  Enhanced in <strong className="text-ink">Skillwick Engine</strong> first, then compiled into a complete <code>SKILL.md</code> pack.
                </>
              ) : (
                <>
                  Fill your structured fields below, click <em className="text-[#9A3412]">Compile into SKILL.md</em>, then preview, score, or export.
                </>
              )}
            </span>
          </div>
          {mode === "generator" ? (
            <>
              <div className="space-y-2">
                <Textarea
                  label="What should this AI skill master?"
                  rows={4}
                  placeholder="Describe the workflow, stack, rules, and output format you want this AI agent skill to execute..."
                  value={goalPrompt}
                  onChange={(e) => setGoalPrompt(e.target.value)}
                />
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-ink-muted mr-0.5">
                    Try:
                  </span>
                  {SKILL_STARTERS.map((starter) => (
                    <button
                      key={starter.label}
                      type="button"
                      onClick={() => setGoalPrompt(starter.prompt)}
                      className="rounded-full border border-[#D2B9A0] bg-[#EBDACA]/45 px-2.5 py-0.5 text-[11px] text-ink-secondary hover:border-[#C2410C]/50 hover:bg-[#C2410C]/10 hover:text-[#9A3412] transition-colors cursor-pointer"
                    >
                      {starter.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Select
                  label="Target AI Agent"
                  value={targetAgent}
                  onChange={(e) =>
                    setTargetAgent(e.target.value as SkillTargetAgent)
                  }
                >
                  {SKILL_TARGET_AGENTS.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.label}
                    </option>
                  ))}
                </Select>

                <Select
                  label="Category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {SKILL_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </Select>
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-medium text-ink-secondary">Complexity</span>
                <GooeyPills<"focused" | "standard" | "comprehensive">
                  items={COMPLEXITY_ITEMS}
                  activeId={complexity}
                  onSelect={setComplexity}
                  fill="#C2410C"
                  radius={8}
                  className="rounded-xl border border-border-subtle bg-elevated/40 p-1"
                  itemsClassName="grid grid-cols-3 gap-1"
                  buttonClassName="w-full rounded-lg px-1.5 sm:px-3 py-2 text-[11px] sm:text-xs font-medium text-center truncate"
                />
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-elevated/35 p-3">
                <div className="flex flex-col">
                  <span className="text-xs font-medium text-ink">
                    Include supporting reference files
                  </span>
                  <span className="text-[11px] text-ink-muted">
                    Bundles checklist &amp; templates for ZIP export
                  </span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={includeSupportingFiles}
                  aria-label="Include supporting reference files"
                  onClick={() => setIncludeSupportingFiles((prev) => !prev)}
                  className={`flex h-5 w-10 shrink-0 items-center rounded-full p-0.5 transition-colors cursor-pointer ${
                    includeSupportingFiles
                      ? "justify-end bg-[#C2410C]"
                      : "justify-start bg-surface border border-border-strong"
                  }`}
                >
                  <span className="h-4 w-4 rounded-full bg-[#EFE2D3]" />
                </button>
              </div>

              {genError && (
                <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-[#9F1239]">
                  {genError}
                </div>
              )}

              <LiquidMetalButton fullWidth borderRadius={12}>
                <Button
                  className="w-full h-auto min-h-[44px] py-2.5 px-3 text-center leading-tight"
                  disabled={generating || goalPrompt.trim().length < 8}
                  onClick={handleGenerate}
                >
                  {generating ? (
                    <SkillwickOrb state="working" size={20} color="#F3F5F7" />
                  ) : (
                    <Wand2 className="h-4 w-4 shrink-0" />
                  )}
                  {generating ? (
                    <span>
                      <span className="sm:hidden">Generating SKILL.md...</span>
                      <span className="hidden sm:inline">
                        Enhancing Prompt in Skillwick &amp; Creating Skill...
                      </span>
                    </span>
                  ) : (
                    <span>
                      <span className="sm:hidden">Generate SKILL.md</span>
                      <span className="hidden sm:inline">
                        Enhance in Skillwick &amp; Generate SKILL.md
                      </span>
                    </span>
                  )}
                </Button>
              </LiquidMetalButton>
            </>
          ) : (
            <>
              <Input
                label="Skill Name"
                placeholder="e.g., Postgres Migration Auditor"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Select
                  label="Target AI Agent"
                  value={targetAgent}
                  onChange={(e) =>
                    setTargetAgent(e.target.value as SkillTargetAgent)
                  }
                >
                  {SKILL_TARGET_AGENTS.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.label}
                    </option>
                  ))}
                </Select>

                <Select
                  label="Category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {SKILL_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </Select>
              </div>

              <Textarea
                label="Purpose & Description"
                rows={2}
                placeholder="Summarize what the agent should accomplish and its scope..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <Textarea
                label="Trigger Conditions (one per line)"
                rows={2}
                placeholder="When modifying SQL schema migrations&#10;When adding new database tables or indexes"
                value={triggersText}
                onChange={(e) => setTriggersText(e.target.value)}
              />
              <Textarea
                label="Core Instructions (one per line)"
                rows={3}
                placeholder="Verify RLS policies match user_id&#10;Always include explicit grants for authenticated roles"
                value={instructionsText}
                onChange={(e) => setInstructionsText(e.target.value)}
              />
              <Textarea
                label="Step-by-Step Workflows (one per line)"
                rows={2}
                placeholder="Inspect schema diff&#10;Validate constraints and indexes&#10;Verify rollback safety"
                value={workflowsText}
                onChange={(e) => setWorkflowsText(e.target.value)}
              />
              <Textarea
                label="Examples (optional, one per line)"
                rows={2}
                placeholder="Adding a favorites table -> enable RLS + create user_id policy"
                value={examplesText}
                onChange={(e) => setExamplesText(e.target.value)}
              />

              <LiquidMetalButton fullWidth borderRadius={12}>
                <Button
                  className="w-full h-auto min-h-[44px] py-2.5 px-3 text-center leading-tight"
                  onClick={() => {
                    buildManualMarkdown();
                    toast("Compiled structured fields into SKILL.md", "info");
                  }}
                >
                  <PenTool className="h-4 w-4 shrink-0" />
                  Compile into SKILL.md Preview
                </Button>
              </LiquidMetalButton>
            </>
          )}
        </div>
      </FloatingWindow>

      <FloatingWindow
        animateIn={false}
        title="Generated / Custom SKILL.md Output"
        rightSlot={
          <SkillwickBotAvatar
            type="droid"
            color="#F59E0B"
            size={26}
            state={generating ? "working" : "default"}
            headphones
            paused={paused}
            label={generating ? "Skill builder agent working" : "Skill builder agent ready"}
          />
        }
        className="lg:col-span-7 h-full w-full flex flex-col lg:shadow-md lg:[contain:layout_style]"
      >
        <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
          {skillMd && !generating && (
            <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
              <span className="text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                Output View
              </span>
              <SkillwickBorderBeam borderRadius={12} fullWidth={false}>
                <GooeyPills<"preview" | "raw" | "quality">
                  items={VIEW_MODE_ITEMS}
                  activeId={viewMode}
                  onSelect={setViewMode}
                  fill="#C2410C"
                  radius={8}
                  className="rounded-xl border border-border-subtle bg-elevated/50 p-1"
                  itemsClassName="flex items-center gap-1"
                  buttonClassName="rounded-lg px-2.5 py-1.5 text-xs font-medium"
                />
              </SkillwickBorderBeam>
            </div>
          )}
          {generating ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-16 space-y-4">
              <SkillwickOrb
                state="weaving"
                size={64}
                color="#EA580C"
                label="Compiling SKILL.md"
              />
              <div className="space-y-1">
                <p className="text-sm font-semibold text-ink">
                  Compiling SKILL.md &amp; agent pack...
                </p>
                <p className="text-xs text-ink-secondary">
                  Structuring YAML frontmatter, triggers, workflows &amp; safety rules
                </p>
              </div>
            </div>
          ) : !skillMd ? (
            <div className="flex-1 flex flex-col justify-between gap-6 rounded-xl border border-dashed border-[#C5AB92] bg-[#EFE2D3]/65 p-6 sm:p-8">
              <div className="flex-1 flex flex-col items-center justify-center text-center gap-5 py-6 sm:py-10">
                <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#F59E0B]/35 bg-[#FBF5EC] px-10 py-6 sm:px-14 sm:py-8">
                  <SkillwickBotAvatar
                    type="droid"
                    color="#F59E0B"
                    size={44}
                    state="default"
                    headphones
                    paused={paused}
                    label="Skill builder bot ready"
                  />
                  <span className="font-mono text-[11px] font-medium text-ink-secondary">
                    {mode === "generator" ? "AI Skill Builder" : "Manual SKILL.md"}
                  </span>
                </div>

                <div className="space-y-1.5 max-w-sm">
                  <h3 className="text-base sm:text-lg font-semibold text-ink tracking-tight">
                    {mode === "generator"
                      ? "Your SKILL.md pack appears here"
                      : "Your compiled skill appears here"}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {mode === "generator" ? (
                      <>
                        Describe what your agent should do on the left and click{" "}
                        <strong className="text-ink">Generate SKILL.md</strong>.
                      </>
                    ) : (
                      <>
                        Fill in the fields on the left and click{" "}
                        <strong className="text-ink">Compile into SKILL.md</strong>.
                      </>
                    )}
                  </p>
                </div>
              </div>

              <div className="space-y-3.5">
                <div className="grid grid-cols-3 gap-4 border-y border-[#D6BFA8] py-3.5 text-left">
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-[11px] text-ink-muted">Agent</div>
                    <div className="text-xs font-medium text-ink truncate">{targetAgent}</div>
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-[11px] text-ink-muted">Category</div>
                    <div className="text-xs font-medium text-ink truncate">{category}</div>
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-[11px] text-ink-muted">
                      {mode === "generator" ? "Complexity" : "Export"}
                    </div>
                    <div className="text-xs font-medium text-ink truncate capitalize">
                      {mode === "generator" ? complexity : ".md / .zip"}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-ink-secondary leading-relaxed">
                  <strong className="text-ink">Includes:</strong> Frontmatter, trigger rules, step workflow, examples, and safety checks — ready to download as <span className="font-mono text-ink">SKILL.md</span> or <span className="font-mono text-ink">.zip</span>.
                </p>
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {generated?.enhancedPrompt && (
                  <div className="rounded-xl border border-[#C2410C]/30 bg-[#C2410C]/5 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setShowEnhancedPrompt((prev) => !prev)}
                      className="w-full px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-left hover:bg-[#C2410C]/10 transition-colors"
                    >
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C2410C] flex items-center gap-1.5">
                        <Sparkles className="h-3.5 w-3.5 shrink-0" />
                        Prompt Enhanced via Skillwick Engine
                      </span>
                      <span className="inline-flex items-center gap-2">
                        {generated.detectedIntent && (
                          <Badge variant="outline">{generated.detectedIntent}</Badge>
                        )}
                        <ChevronDown
                          className={`h-3.5 w-3.5 text-ink-muted transition-transform ${
                            showEnhancedPrompt ? "rotate-180" : ""
                          }`}
                        />
                      </span>
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        showEnhancedPrompt ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                      aria-hidden={!showEnhancedPrompt}
                    >
                      <div className="overflow-hidden">
                        <div className="border-t border-[#C2410C]/20 px-3.5 py-3 text-xs text-ink-secondary whitespace-pre-wrap max-h-40 overflow-y-auto leading-relaxed">
                          {generated.enhancedPrompt}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="rounded-xl border border-border-subtle bg-elevated/35 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {liveQuality && (
                        <QualityScoreRing score={liveQuality.overallScore} size="sm" />
                      )}
                      <div className="flex flex-col gap-1">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[#D97706]">
                          Skill Spec Ready
                        </span>
                        <SafetyStatusBadge warnings={liveSafetyWarnings} />
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <Badge variant="accent">{category}</Badge>
                      <Badge variant="outline">{targetAgent}</Badge>
                    </div>
                  </div>
                  <Input
                    label="Skill Title"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  {description && (
                    <p className="text-xs text-ink-secondary leading-relaxed break-words pt-1">
                      {description}
                    </p>
                  )}
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={viewMode}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3, ease: EASE_SMOOTH }}
                  >
                    {viewMode === "preview" ? (
                      <div className="rounded-xl border border-border-subtle bg-elevated/35 p-4 sm:p-5 max-h-[460px] overflow-y-auto">
                        <SafeSkillMarkdownPreview content={deferredSkillMd} />
                      </div>
                    ) : viewMode === "raw" ? (
                      <Textarea
                        label="Markdown Content"
                        rows={16}
                        className="font-mono text-xs"
                        value={skillMd}
                        onChange={(e) => setSkillMd(e.target.value)}
                      />
                    ) : (
                      <div className="rounded-xl border border-border-subtle bg-elevated/35 p-4 space-y-4">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          <div className="rounded-lg border border-border-subtle bg-surface p-3">
                            <div className="text-[11px] text-ink-muted">Clarity</div>
                            <div className="text-lg font-semibold text-ink tabular-nums">
                              {liveQuality?.dimensions.clarity ?? 0}%
                            </div>
                          </div>
                          <div className="rounded-lg border border-border-subtle bg-surface p-3">
                            <div className="text-[11px] text-ink-muted">Triggers</div>
                            <div className="text-lg font-semibold text-ink tabular-nums">
                              {liveQuality?.dimensions.triggerPrecision ?? 0}%
                            </div>
                          </div>
                          <div className="rounded-lg border border-border-subtle bg-surface p-3">
                            <div className="text-[11px] text-ink-muted">Workflow</div>
                            <div className="text-lg font-semibold text-ink tabular-nums">
                              {liveQuality?.dimensions.workflowDepth ?? 0}%
                            </div>
                          </div>
                          <div className="rounded-lg border border-border-subtle bg-surface p-3">
                            <div className="text-[11px] text-ink-muted">Safety</div>
                            <div className="text-lg font-semibold text-[#166534] tabular-nums">
                              {liveQuality?.dimensions.safetyHygiene ?? 100}%
                            </div>
                          </div>
                        </div>
                        {liveQuality && liveQuality.recommendations.length > 0 && (
                          <div className="rounded-lg border border-border-subtle bg-surface p-3 space-y-1.5">
                            <div className="text-xs font-medium text-ink">Recommendations</div>
                            <ul className="list-disc pl-4 space-y-1 text-xs text-ink-secondary">
                              {liveQuality.recommendations.map((rec, i) => (
                                <li key={i}>{rec}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {generated?.supportingFiles && generated.supportingFiles.length > 0 && (
                <div className="rounded-xl border border-border-subtle bg-elevated/40 p-3 text-xs text-ink-secondary">
                  <span className="font-semibold text-ink">Included Supporting Files: </span>
                  {generated.supportingFiles.map((f) => f.path).join(", ")}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t border-[#DECBB7]">
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-[#C1A68C] bg-[#EBDACA]/45 hover:border-[#C2410C]/50 hover:bg-[#C2410C]/10"
                    onClick={() =>
                      downloadSkillMarkdownFile(name || "skillwick-skill", skillMd)
                    }
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download SKILL.md
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-[#C1A68C] bg-[#EBDACA]/45 hover:border-[#C2410C]/50 hover:bg-[#C2410C]/10"
                    onClick={() =>
                      downloadSkillZipBundle({
                        name: name || "skillwick-skill",
                        skillMd,
                        supportingFiles: generated?.supportingFiles ?? [],
                      })
                    }
                  >
                    <FileArchive className="h-3.5 w-3.5" />
                    Export ZIP Pack
                  </Button>
                </div>

                <LiquidMetalButton borderRadius={10} className="w-full sm:w-auto">
                  <Button loading={saving} onClick={handleSave} className="w-full sm:w-auto">
                    <BookmarkPlus className="h-4 w-4" />
                    Save to My Skills
                  </Button>
                </LiquidMetalButton>
              </div>
            </>
          )}
        </div>
      </FloatingWindow>
    </div>
  );
}
