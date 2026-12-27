"use client";

import React, { useDeferredValue, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Copy,
  Cpu,
  Download,
  FileText,
  Gauge,
  Languages,
  Sparkles,
  Tag,
  Upload,
  Wand2,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import {
  downloadSkillMarkdownFile,
  SafeSkillMarkdownPreview,
} from "@/components/skills/SkillPreviewRenderer";
import {
  QualityScoreRing,
  SafetyStatusBadge,
} from "@/components/skills/SkillQualityBadge";
import { prepareSkillFileForUpload, type ExtractedZipSkill } from "@/lib/skills/file-compress";
import { scanSkillSafety } from "@/lib/skills/parser";
import { evaluateSkillQualityDeterministic } from "@/lib/skills/quality";
import { copyTextToClipboard } from "@/lib/utils/export";
import { safeJsonFetch } from "@/lib/utils/safe-fetch";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/FormControls";
import { GooeyPills } from "@/components/motion/GooeyPills";
import { LiquidMetalButton } from "@/components/motion/LiquidMetalCta";
import { SkillwickBotAvatar } from "@/components/motion/SkillwickBotAvatar";
import { SkillwickOrb } from "@/components/motion/SkillwickOrbs";
import { EASE_SMOOTH, FloatingWindow } from "@/components/ui/MotionPrimitives";
import {
  SKILL_CATEGORIES,
  SKILL_TARGET_AGENTS,
} from "@/lib/constants/skill-config";
import type {
  SkillwickSkill,
  SkillCompatibilityReport,
  SkillNameSuggestion,
  SkillQualityReport,
  SkillTargetAgent,
} from "@/types/skill";

type ToolTab = "analyze" | "improve" | "compatibility" | "suggest_names" | "translate";

const SAMPLE_SKILL_MD = `---
name: "API Endpoint Reviewer"
description: "Reviews backend HTTP handlers for input validation, authentication checks, and predictable JSON error handling."
category: "API & Backend"
target_agent: "Universal"
platforms: ["Claude Code", "Cursor", "ChatGPT", "Universal"]
tags: ["api", "security", "validation"]
---

# API Endpoint Reviewer

## Purpose
Verify every new or modified route validates incoming payloads safely and protects user records.

## Trigger Conditions
- When creating or modifying backend route handlers
- When reviewing PRs touching authentication or database queries

## Core Instructions
- Parse JSON inside try/catch and validate with Zod schemas.
- Enforce authenticated user checks before querying or mutating records.
- Return clean 400/401/500 responses without leaking stack traces.

## Execution Workflow
1. Inspect request schema bounds and allowed values.
2. Verify authentication and per-user ownership filters.
3. Confirm negative error paths return safe JSON errors.
`;

const TOOL_TABS: Array<{
  id: ToolTab;
  label: string;
  icon: React.ReactNode;
  purpose: string;
  howToUse: string;
}> = [
  {
    id: "analyze",
    label: "Quality Analyzer",
    icon: <Gauge className="h-3.5 w-3.5" />,
    purpose: "Checks how complete, clear, and safe a SKILL.md is and gives a score out of 100.",
    howToUse: "1. Pick a saved skill (or paste SKILL.md). 2. Choose your target AI agent. 3. Click Run Quality Analyzer to view scores and recommended fixes.",
  },
  {
    id: "improve",
    label: "Skill Improver",
    icon: <Wand2 className="h-3.5 w-3.5" />,
    purpose: "Upgrades weak triggers, unclear rules, and missing examples in an existing skill.",
    howToUse: "1. Load a saved skill or paste Markdown. 2. Optionally type what to improve (e.g. strict edge cases). 3. Click Run Skill Improver to get an upgraded SKILL.md.",
  },
  {
    id: "compatibility",
    label: "Agent Compatibility",
    icon: <Cpu className="h-3.5 w-3.5" />,
    purpose: "Tests how well one skill will work across Claude Code, Cursor, Codex, ChatGPT, Gemini, Windsurf, and Copilot.",
    howToUse: "1. Load or paste your SKILL.md. 2. Click Run Agent Compatibility to see per-agent readiness scores and tips.",
  },
  {
    id: "suggest_names",
    label: "Name Generator",
    icon: <Tag className="h-3.5 w-3.5" />,
    purpose: "Generates 6 unique, memorable names and short taglines without clashing with your existing library.",
    howToUse: "1. Describe what your skill does and pick a category. 2. Click Run Name Generator to copy a creative name and slug.",
  },
  {
    id: "translate",
    label: "AI Translator",
    icon: <Languages className="h-3.5 w-3.5" />,
    purpose: "Translates a SKILL.md document into another language while keeping frontmatter keys and code blocks intact.",
    howToUse: "1. Load or paste SKILL.md. 2. Enter the target language (e.g. Hindi, Spanish, French). 3. Click Run AI Translator.",
  },
];

const TOOL_PILL_ITEMS = TOOL_TABS.map((t) => ({
  id: t.id,
  label: (
    <span className="inline-flex items-center gap-2">
      {t.icon}
      {t.label}
    </span>
  ),
}));

const SKILL_TOOLS_STORAGE_KEY = "skillwick:skill-tools-draft:v1";

interface SkillToolsDraft {
  activeTool?: ToolTab;
  selectedSkillId?: string;
  skillName?: string;
  skillMd?: string;
  targetAgent?: SkillTargetAgent;
  improveFocus?: string;
  nameTopic?: string;
  category?: string;
  targetLanguage?: string;
  qualityResult?: SkillQualityReport | null;
  compatResult?: SkillCompatibilityReport | null;
  improvedResult?: { improvedSkillMd: string; changesMade: string[] } | null;
  nameSuggestions?: SkillNameSuggestion[];
  translatedMd?: string | null;
}

function readSkillToolsDraft(): SkillToolsDraft | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(SKILL_TOOLS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SkillToolsDraft) : null;
  } catch {
    return null;
  }
}

export function SkillToolsPanel({
  savedSkills,
  existingNames,
}: {
  savedSkills: SkillwickSkill[];
  existingNames: string[];
}) {
  const { toast } = useApp();
  const [saved] = useState<SkillToolsDraft | null>(() => readSkillToolsDraft());
  const [activeTool, setActiveTool] = useState<ToolTab>(saved?.activeTool ?? "analyze");
  const [selectedSkillId, setSelectedSkillId] = useState(saved?.selectedSkillId ?? "");
  const [skillName, setSkillName] = useState(saved?.skillName ?? "Workspace Reviewer");
  const [skillMd, setSkillMd] = useState(saved?.skillMd ?? "");
  const [targetAgent, setTargetAgent] = useState<SkillTargetAgent>(
    saved?.targetAgent ?? "Universal"
  );
  const [improveFocus, setImproveFocus] = useState(saved?.improveFocus ?? "");
  const [nameTopic, setNameTopic] = useState(saved?.nameTopic ?? "");
  const [category, setCategory] = useState(saved?.category ?? "Web & Frontend");
  const [targetLanguage, setTargetLanguage] = useState(saved?.targetLanguage ?? "Spanish");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [qualityResult, setQualityResult] = useState<SkillQualityReport | null>(
    saved?.qualityResult ?? null
  );
  const [compatResult, setCompatResult] =
    useState<SkillCompatibilityReport | null>(saved?.compatResult ?? null);
  const [improvedResult, setImprovedResult] = useState<{
    improvedSkillMd: string;
    changesMade: string[];
  } | null>(saved?.improvedResult ?? null);
  const [nameSuggestions, setNameSuggestions] = useState<SkillNameSuggestion[]>(
    saved?.nameSuggestions ?? []
  );
  const [translatedMd, setTranslatedMd] = useState<string | null>(
    saved?.translatedMd ?? null
  );
  const [zipSubSkills, setZipSubSkills] = useState<ExtractedZipSkill[]>([]);

  const hasToolsDraft = Boolean(
    skillMd.trim() ||
      improveFocus.trim() ||
      nameTopic.trim() ||
      qualityResult ||
      compatResult ||
      improvedResult ||
      nameSuggestions.length > 0 ||
      translatedMd ||
      zipSubSkills.length > 0
  );

  const handleClearTools = () => {
    setSelectedSkillId("");
    setSkillName("Workspace Reviewer");
    setSkillMd("");
    setImproveFocus("");
    setNameTopic("");
    setError(null);
    setQualityResult(null);
    setCompatResult(null);
    setImprovedResult(null);
    setNameSuggestions([]);
    setTranslatedMd(null);
    setZipSubSkills([]);
    try {
      window.sessionStorage.removeItem(SKILL_TOOLS_STORAGE_KEY);
    } catch {
      // Ignore
    }
    toast("Cleared tool inputs and results.", "info");
  };

  useEffect(() => {
    try {
      const draft: SkillToolsDraft = {
        activeTool,
        selectedSkillId,
        skillName,
        skillMd,
        targetAgent,
        improveFocus,
        nameTopic,
        category,
        targetLanguage,
        qualityResult,
        compatResult,
        improvedResult,
        nameSuggestions,
        translatedMd,
      };
      window.sessionStorage.setItem(SKILL_TOOLS_STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    activeTool,
    selectedSkillId,
    skillName,
    skillMd,
    targetAgent,
    improveFocus,
    nameTopic,
    category,
    targetLanguage,
    qualityResult,
    compatResult,
    improvedResult,
    nameSuggestions,
    translatedMd,
  ]);

  const deferredSkillName = useDeferredValue(skillName);
  const deferredSkillMd = useDeferredValue(skillMd);

  const liveDraftQuality = useMemo(() => {
    if (!deferredSkillMd.trim() || deferredSkillMd.trim().length < 10) return null;
    return evaluateSkillQualityDeterministic(
      deferredSkillName.trim() || "Workspace Skill",
      deferredSkillMd,
      targetAgent
    );
  }, [deferredSkillName, deferredSkillMd, targetAgent]);

  const liveDraftSafety = useMemo(() => {
    if (!deferredSkillMd.trim()) return [];
    return scanSkillSafety(deferredSkillMd);
  }, [deferredSkillMd]);

  const handlePickSavedSkill = (id: string) => {
    setSelectedSkillId(id);
    const match = savedSkills.find((s) => s.id === id);
    if (match) {
      setSkillName(match.name);
      setSkillMd(match.skill_md);
      setTargetAgent((match.target_agent as SkillTargetAgent) || "Universal");
      setCategory(match.category || "General");
    }
  };

  const handleRunTool = async () => {
    setError(null);
    setLoading(true);
    try {
      const payload =
        activeTool === "suggest_names"
          ? {
              action: "suggest_names",
              topic: nameTopic.trim(),
              category,
              existingNames,
            }
          : activeTool === "translate"
            ? {
                action: "translate",
                name: skillName.trim(),
                skillMd: skillMd.trim(),
                targetLanguage: targetLanguage.trim(),
              }
            : activeTool === "improve"
              ? {
                  action: "improve",
                  name: skillName.trim(),
                  skillMd: skillMd.trim(),
                  targetAgent,
                  focus: improveFocus.trim() || undefined,
                }
              : {
                  action: activeTool,
                  name: skillName.trim(),
                  skillMd: skillMd.trim(),
                  targetAgent,
                };

      const res = await safeJsonFetch<{ result?: unknown; error?: string }>(
        "/api/skills/tools",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      if (!res.ok) {
        setError(res.error);
        return;
      }

      if (activeTool === "analyze") setQualityResult(res.data.result as SkillQualityReport);
      if (activeTool === "compatibility")
        setCompatResult(res.data.result as SkillCompatibilityReport);
      if (activeTool === "improve")
        setImprovedResult(
          res.data.result as { improvedSkillMd: string; changesMade: string[] }
        );
      if (activeTool === "suggest_names")
        setNameSuggestions(
          (res.data.result as { suggestions: SkillNameSuggestion[] }).suggestions ?? []
        );
      if (activeTool === "translate")
        setTranslatedMd(
          (res.data.result as { translatedSkillMd: string }).translatedSkillMd ?? ""
        );
      toast("AI skill analysis complete.", "success");
    } finally {
      setLoading(false);
    }
  };

  const handleLoadSample = () => {
    setSelectedSkillId("");
    setSkillName("API Endpoint Reviewer");
    setSkillMd(SAMPLE_SKILL_MD);
    setTargetAgent("Universal");
    toast("Loaded sample SKILL.md! Now click Run below.", "info");
  };

  const handleUploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    try {
      const prepared = await prepareSkillFileForUpload(file);
      const nextName = prepared.filename.replace(/\.(md|markdown|txt|mdc)$/i, "");
      setSelectedSkillId("");
      setSkillName(nextName);
      setSkillMd(prepared.content);
      setZipSubSkills(prepared.extractedSkills ?? []);
      toast(prepared.statusMessage, prepared.wasCompressed ? "success" : "info");

      if (activeTool === "analyze" && prepared.content.trim().length >= 10) {
        setLoading(true);
        try {
          const res = await safeJsonFetch<{ result?: SkillQualityReport }>(
            "/api/skills/tools",
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                action: "analyze",
                name: nextName,
                skillMd: prepared.content.trim(),
                targetAgent,
              }),
            }
          );
          if (res.ok && res.data.result) {
            setQualityResult(res.data.result);
          } else if (!res.ok) {
            setError(res.error);
          }
        } finally {
          setLoading(false);
        }
      }
    } catch {
      toast("Failed to extract or compress selected file.", "error");
    }
  };

  const activeToolMeta =
    TOOL_TABS.find((t) => t.id === activeTool) ?? TOOL_TABS[0];

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-white/12 bg-[linear-gradient(165deg,rgba(19,24,32,0.96)_0%,rgba(10,13,18,0.98)_100%)] p-1.5 shadow-xl shadow-black/40">
        <GooeyPills<ToolTab>
          items={TOOL_PILL_ITEMS}
          activeId={activeTool}
          onSelect={(next) => {
            setActiveTool(next);
            setError(null);
          }}
          fill="#EA580C"
          radius={10}
          className="block max-w-full"
          itemsClassName="flex flex-wrap items-center gap-1 sm:gap-1.5"
          buttonClassName="rounded-[10px] px-2.5 py-1.5 text-[11px] sm:px-3 sm:py-2 sm:text-xs font-medium"
        />
      </div>

      <div className="rounded-xl border border-white/[0.08] bg-[radial-gradient(ellipse_65%_120%_at_0%_50%,rgba(234,88,12,0.10),transparent_60%),linear-gradient(165deg,rgba(17,22,30,0.92)_0%,rgba(10,13,18,0.96)_100%)] px-4 py-3">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTool}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.24, ease: EASE_SMOOTH }}
            className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
          >
            <div className="flex items-start gap-2.5 min-w-0">
              <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-[#EA580C]/35 bg-[#EA580C]/12 text-[#FB923C]">
                {activeToolMeta.icon}
              </span>
              <div className="min-w-0 space-y-0.5">
                <p className="text-xs text-[#E2E8F0] leading-snug">
                  <strong className="text-[#F3F5F7]">{activeToolMeta.label}:</strong>{" "}
                  {activeToolMeta.purpose}
                </p>
                <p className="text-[11px] text-ink-muted leading-snug">
                  {activeToolMeta.howToUse}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <FloatingWindow
          highlighted
          animateIn={false}
          title="Input Configuration"
          badge={
            hasToolsDraft ? (
              <button
                type="button"
                onClick={handleClearTools}
                className="rounded-md border border-border-subtle bg-elevated/60 px-2.5 py-0.5 text-[11px] font-medium text-ink-secondary hover:border-border-strong hover:text-ink transition-colors cursor-pointer"
              >
                Clear
              </button>
            ) : undefined
          }
          className="lg:col-span-5 lg:shadow-md lg:[contain:layout_style]"
        >
          <div className="p-5 space-y-4">
            {activeTool === "suggest_names" ? (
              <>
                <Textarea
                  label="Describe Skill Purpose or Capabilities"
                  rows={4}
                  placeholder="e.g., Reviews database migrations for zero-downtime lock safety in PostgreSQL"
                  value={nameTopic}
                  onChange={(e) => setNameTopic(e.target.value)}
                />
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
              </>
            ) : (
              <>
                {savedSkills.length > 0 && (
                  <Select
                    label="Load From Saved Skills"
                    value={selectedSkillId}
                    onChange={(e) => handlePickSavedSkill(e.target.value)}
                  >
                    <option value="">-- Paste custom SKILL.md below --</option>
                    {savedSkills.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} (v{s.version_number})
                      </option>
                    ))}
                  </Select>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Input
                    label="Skill Name"
                    value={skillName}
                    onChange={(e) => setSkillName(e.target.value)}
                  />
                  {activeTool === "translate" ? (
                    <Input
                      label="Target Language"
                      value={targetLanguage}
                      onChange={(e) => setTargetLanguage(e.target.value)}
                    />
                  ) : (
                    <Select
                      label="Target Agent"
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
                  )}
                </div>

                {activeTool === "improve" && (
                  <Input
                    label="Improvement Focus (Optional)"
                    placeholder="e.g., Add strict verification gates & failure fallback steps"
                    value={improveFocus}
                    onChange={(e) => setImproveFocus(e.target.value)}
                  />
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-ink-secondary">
                    <FileText className="h-3.5 w-3.5 text-[#FDBA74]" />
                    Quick Load
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="h-7 px-2.5 text-[11px] border-white/12 bg-white/[0.03] hover:border-[#EA580C]/50 hover:bg-[#EA580C]/10 hover:text-[#FDBA74]"
                      onClick={handleLoadSample}
                    >
                      Load Sample
                    </Button>
                    <label className="cursor-pointer inline-flex h-7 items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.03] px-2.5 text-[11px] font-medium text-ink hover:border-[#EA580C]/50 hover:bg-[#EA580C]/10 hover:text-[#FDBA74] transition-colors">
                      <Upload className="h-3 w-3" />
                      Upload .md / .zip
                      <input
                        type="file"
                        accept=".md,.markdown,.txt,.mdc,.zip"
                        className="sr-only"
                        onChange={handleUploadFile}
                      />
                    </label>
                  </div>
                </div>

                {zipSubSkills.length >= 2 && (
                  <div className="rounded-xl border border-[#CC5500]/35 bg-[#CC5500]/5 p-3 space-y-2">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#CC5500]">
                      Extracted {zipSubSkills.length} Sub-Skills From ZIP (Click Any)
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {zipSubSkills.map((sub) => (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => {
                            setSkillName(sub.name);
                            setSkillMd(sub.content);
                            toast(`Loaded "${sub.name}" into editor`, "info");
                          }}
                          className={`rounded-lg px-2.5 py-1 text-[11px] border transition-colors ${
                            skillName === sub.name
                              ? "border-[#CC5500] bg-[#CC5500]/15 text-ink font-semibold"
                              : "border-border-subtle bg-surface text-ink-secondary hover:text-ink"
                          }`}
                        >
                          {sub.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <Textarea
                  label="SKILL.md Content"
                  rows={6}
                  className="font-mono text-xs"
                  placeholder="Paste any SKILL.md content here (Ctrl+V / Cmd+V) or click Load Sample above..."
                  value={skillMd}
                  onChange={(e) => setSkillMd(e.target.value)}
                />
              </>
            )}

            {error && (
              <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-rose-300">
                {error}
              </div>
            )}

            <LiquidMetalButton fullWidth borderRadius={12}>
              <Button
                className="w-full h-auto min-h-[44px] py-2.5 px-3 text-center leading-tight"
                disabled={
                  loading ||
                  (activeTool === "suggest_names"
                    ? nameTopic.trim().length < 3
                    : skillMd.trim().length < 10)
                }
                onClick={handleRunTool}
              >
                {loading ? (
                  <SkillwickOrb state="working" size={20} color="#F3F5F7" />
                ) : (
                  <Sparkles className="h-4 w-4 shrink-0" />
                )}
                Run {TOOL_TABS.find((t) => t.id === activeTool)?.label}
              </Button>
            </LiquidMetalButton>
          </div>
        </FloatingWindow>

        <FloatingWindow
          animateIn={false}
          title="Tool Diagnostics & Output"
          rightSlot={
            <SkillwickBotAvatar
              type="mech"
              color="#38BDF8"
              size={26}
              state={loading ? "working" : "default"}
              label={loading ? "Diagnostics agent working" : "Diagnostics agent ready"}
            />
          }
          className="lg:col-span-7 h-full w-full lg:shadow-md lg:[contain:layout_style]"
        >
          <div className="p-5 space-y-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${loading}:${activeTool}:${Boolean(qualityResult)}:${Boolean(compatResult)}:${Boolean(improvedResult)}:${nameSuggestions.length}:${Boolean(translatedMd)}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: EASE_SMOOTH }}
                className="space-y-4"
              >
            {loading ? (
              <div className="py-16 flex flex-col items-center justify-center text-center space-y-4">
                <SkillwickOrb
                  state="searching"
                  size={64}
                  color="#EA580C"
                  label="Running Skillwick AI diagnostic"
                />
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-ink">
                    Running Skillwick AI diagnostic...
                  </p>
                  <p className="text-xs text-ink-secondary">
                    Auditing SKILL.md structure, clarity, safety &amp; compatibility
                  </p>
                </div>
              </div>
            ) : activeTool === "analyze" && qualityResult ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-elevated/50 p-4">
                  <div className="flex items-center gap-3.5">
                    <QualityScoreRing score={qualityResult.overallScore} size="md" />
                    <div className="space-y-1">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">
                        Overall Skill Quality Score
                      </div>
                      <div className="text-sm font-semibold text-ink">
                        {qualityResult.overallScore}/100 &middot;{" "}
                        {qualityResult.overallScore >= 80 ? "Production Ready" : "Needs Polish"}
                      </div>
                      <SafetyStatusBadge warnings={liveDraftSafety} />
                    </div>
                  </div>
                  <Badge
                    variant={
                      qualityResult.overallScore >= 80
                        ? "success"
                        : qualityResult.overallScore >= 60
                          ? "accent"
                          : "warning"
                    }
                  >
                    {qualityResult.overallScore >= 80 ? "Production Ready" : "Needs Polish"}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                  {Object.entries(qualityResult.dimensions).map(([dim, score]) => {
                    const pct = Math.max(0, Math.min(100, Math.round(score)));
                    return (
                      <div
                        key={dim}
                        className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 space-y-2"
                      >
                        <div className="text-[10px] font-mono uppercase tracking-wider text-ink-muted truncate">
                          {dim.replace(/([A-Z])/g, " $1")}
                        </div>
                        <div className="text-lg font-bold text-[#F3F5F7] tabular-nums leading-none">
                          {pct}
                        </div>
                        <div className="h-1 w-full rounded-full bg-white/[0.08] overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              pct >= 80
                                ? "bg-emerald-400"
                                : pct >= 60
                                  ? "bg-[#EA580C]"
                                  : "bg-amber-400"
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold text-emerald-300">
                      Strengths
                    </div>
                    <ul className="space-y-1 text-xs text-ink-secondary">
                      {qualityResult.strengths.length > 0 ? (
                        qualityResult.strengths.map((s, i) => (
                          <li key={i}>&bull; {s}</li>
                        ))
                      ) : (
                        <li className="text-ink-muted">No notable strengths flagged yet.</li>
                      )}
                    </ul>
                  </div>
                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold text-rose-300">
                      Detected Gaps
                    </div>
                    <ul className="space-y-1 text-xs text-ink-secondary">
                      {qualityResult.gaps.length > 0 ? (
                        qualityResult.gaps.map((g, i) => (
                          <li key={i}>&bull; {g}</li>
                        ))
                      ) : (
                        <li className="text-ink-muted">No major structural gaps detected.</li>
                      )}
                    </ul>
                  </div>
                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold text-[#FFC63E]">
                      Recommended Upgrades
                    </div>
                    <ul className="space-y-1 text-xs text-ink-secondary">
                      {qualityResult.recommendations.map((r, i) => (
                        <li key={i}>&bull; {r}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ) : activeTool === "compatibility" && compatResult ? (
              <div className="space-y-4">
                <p className="text-sm text-ink-secondary">{compatResult.summary}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {compatResult.compatibleAgents.map((a) => (
                    <div
                      key={a.agent}
                      className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3.5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#F3F5F7]">{a.agent}</span>
                        <Badge
                          variant={
                            a.status === "optimal"
                              ? "success"
                              : a.status === "compatible"
                                ? "accent"
                                : "warning"
                          }
                        >
                          {a.score}% &middot; {a.status}
                        </Badge>
                      </div>
                      <div className="h-1 w-full rounded-full bg-white/[0.08] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            a.status === "optimal"
                              ? "bg-emerald-400"
                              : a.status === "compatible"
                                ? "bg-[#EA580C]"
                                : "bg-amber-400"
                          }`}
                          style={{ width: `${Math.max(0, Math.min(100, a.score))}%` }}
                        />
                      </div>
                      <p className="text-xs text-ink-secondary leading-relaxed">{a.notes}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : activeTool === "improve" && improvedResult ? (
              <div className="space-y-4">
                <div className="rounded-xl border border-border-subtle bg-elevated/40 p-3 space-y-1">
                  <div className="text-xs font-semibold text-[#CC5500]">
                    Improvements Applied
                  </div>
                  {improvedResult.changesMade.map((c, i) => (
                    <div key={i} className="text-xs text-ink-secondary flex gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{c}</span>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl border border-border-subtle bg-elevated/35 p-4 max-h-96 overflow-y-auto">
                  <SafeSkillMarkdownPreview content={improvedResult.improvedSkillMd} />
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={async () => {
                      const ok = await copyTextToClipboard(improvedResult.improvedSkillMd);
                      if (ok) {
                        toast("Copied improved SKILL.md!", "info");
                      } else {
                        toast("Clipboard unavailable. Select text and copy manually.", "error");
                      }
                    }}
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy Improved SKILL.md
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      downloadSkillMarkdownFile(
                        skillName || "improved-skill",
                        improvedResult.improvedSkillMd
                      )
                    }
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download .md
                  </Button>
                </div>
              </div>
            ) : activeTool === "suggest_names" && nameSuggestions.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {nameSuggestions.map((item) => (
                  <div
                    key={item.slug}
                    className="rounded-xl border border-border-subtle bg-elevated/35 p-4 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-ink">{item.name}</span>
                      <span className="font-mono text-[10px] text-ink-muted">
                        /{item.slug}
                      </span>
                    </div>
                    <p className="text-xs text-ink-secondary">{item.tagline}</p>
                  </div>
                ))}
              </div>
            ) : activeTool === "translate" && translatedMd ? (
              <div className="space-y-4">
                <div className="rounded-xl border border-border-subtle bg-elevated/35 p-4 max-h-[420px] overflow-y-auto">
                  <SafeSkillMarkdownPreview content={translatedMd} />
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={async () => {
                      const ok = await copyTextToClipboard(translatedMd);
                      if (ok) {
                        toast("Copied translated SKILL.md!", "info");
                      } else {
                        toast("Clipboard unavailable. Select text and copy manually.", "error");
                      }
                    }}
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy Translated SKILL.md
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      downloadSkillMarkdownFile(
                        `${skillName || "skill"}-${targetLanguage.toLowerCase()}`,
                        translatedMd
                      )
                    }
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download .md
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {activeTool !== "suggest_names" && liveDraftQuality && (
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.09] bg-[#0A0E13] px-4 py-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <QualityScoreRing score={liveDraftQuality.overallScore} size="sm" />
                      <div className="min-w-0 space-y-1">
                        <div className="text-xs font-semibold text-ink truncate">
                          Draft pre-check: {liveDraftQuality.overallScore}/100
                        </div>
                        <SafetyStatusBadge warnings={liveDraftSafety} />
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-emerald-400 shrink-0">Ready</span>
                  </div>
                )}

                {/* Authentic Miniature Tool Output Preview */}
                <div className="rounded-xl border border-white/[0.09] bg-[#0A0E13] overflow-hidden shadow-inner shadow-black/40">
                  <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] bg-white/[0.02] px-4 py-2.5">
                    <span className="font-mono text-[11px] text-ink-secondary">
                      Sample output · {activeToolMeta.label}
                    </span>
                    <button
                      type="button"
                      onClick={handleLoadSample}
                      className="text-[11px] font-semibold text-[#FB923C] hover:text-[#FDBA74] transition-colors cursor-pointer"
                    >
                      Load sample &rarr;
                    </button>
                  </div>

                  {activeTool === "analyze" && (
                    <div className="p-4 sm:p-5 space-y-4">
                      <div className="flex items-center gap-3.5">
                        <QualityScoreRing score={88} size="md" />
                        <div className="space-y-0.5">
                          <div className="text-sm font-semibold text-ink">API Endpoint Reviewer</div>
                          <div className="text-xs text-ink-muted">Clear triggers · missing 1 edge-case example</div>
                        </div>
                      </div>
                      <div className="space-y-2.5">
                        {[
                          { label: "Clarity", score: 92, color: "bg-emerald-400" },
                          { label: "Trigger precision", score: 89, color: "bg-emerald-400" },
                          { label: "Workflow depth", score: 84, color: "bg-[#EA580C]" },
                          { label: "Examples coverage", score: 74, color: "bg-amber-400" },
                          { label: "Safety hygiene", score: 100, color: "bg-emerald-400" },
                        ].map((row) => (
                          <div key={row.label} className="grid grid-cols-12 items-center gap-3 text-xs">
                            <span className="col-span-5 text-ink-secondary">{row.label}</span>
                            <div className="col-span-5 h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
                              <div className={`h-full rounded-full ${row.color}`} style={{ width: `${row.score}%` }} />
                            </div>
                            <span className="col-span-2 text-right font-mono text-[11px] text-ink tabular-nums">{row.score}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTool === "compatibility" && (
                    <div className="divide-y divide-white/[0.06] px-4 sm:px-5 py-1">
                      {[
                        { agent: "Claude Code", path: ".claude/skills/", score: 96 },
                        { agent: "Cursor", path: ".cursor/rules/*.mdc", score: 91 },
                        { agent: "Codex CLI", path: "AGENTS.md", score: 88 },
                        { agent: "ChatGPT", path: "System prompt", score: 84 },
                        { agent: "Gemini", path: "Gems instructions", score: 86 },
                      ].map((row) => (
                        <div key={row.agent} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                          <div className="min-w-0">
                            <div className="font-medium text-ink">{row.agent}</div>
                            <div className="font-mono text-[10px] text-ink-muted">{row.path}</div>
                          </div>
                          <div className="flex items-center gap-3 shrink-0">
                            <div className="hidden sm:block w-24 h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
                              <div className="h-full rounded-full bg-emerald-400" style={{ width: `${row.score}%` }} />
                            </div>
                            <span className="font-mono text-[11px] text-emerald-300 tabular-nums w-8 text-right">{row.score}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTool === "improve" && (
                    <div className="p-4 sm:p-5 font-mono text-[11px] sm:text-xs leading-[1.8] space-y-1">
                      <div className="text-rose-300/85 bg-rose-500/[0.07] px-2.5 py-0.5 rounded">- Handle errors properly in API routes.</div>
                      <div className="text-emerald-300 bg-emerald-500/[0.08] px-2.5 py-0.5 rounded">+ Parse JSON inside try/catch with Zod schemas.</div>
                      <div className="text-emerald-300 bg-emerald-500/[0.08] px-2.5 py-0.5 rounded">+ Return 400 field errors; never leak stack traces.</div>
                      <div className="text-ink-muted px-2.5 pt-2 font-sans text-xs">
                        Turns vague rules into concrete, testable instructions while keeping your YAML frontmatter intact.
                      </div>
                    </div>
                  )}

                  {activeTool === "suggest_names" && (
                    <div className="divide-y divide-white/[0.06] px-4 sm:px-5 py-1">
                      {[
                        { name: "Schema Drift Pilot", slug: "schema-drift-pilot", line: "Catches unsafe SQL changes before deploys." },
                        { name: "Route Guardrail", slug: "route-guardrail", line: "Audits auth and payload validation in APIs." },
                        { name: "Ledger Check", slug: "ledger-check", line: "Verifies idempotent billing & DB mutations." },
                      ].map((row) => (
                        <div key={row.slug} className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                          <div>
                            <div className="text-xs font-semibold text-ink">{row.name}</div>
                            <div className="text-[11px] text-ink-muted">{row.line}</div>
                          </div>
                          <span className="font-mono text-[10px] text-[#FDBA74]">/{row.slug}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTool === "translate" && (
                    <div className="p-4 sm:p-5 font-mono text-[11px] sm:text-xs leading-[1.75] space-y-2.5">
                      <div className="text-ink-muted">{"// YAML keys & code blocks stay untouched"}</div>
                      <div className="text-ink-secondary">
                        <div><span className="text-[#FDBA74]">name:</span> &quot;Revisor de Endpoints API&quot;</div>
                        <div><span className="text-[#FDBA74]">target_agent:</span> &quot;Claude Code&quot;</div>
                      </div>
                      <div className="border-t border-white/[0.06] pt-2.5 text-ink">
                        Verifica que cada nueva ruta valide los datos con <span className="text-sky-300">Zod</span> antes de consultar la base de datos.
                      </div>
                    </div>
                  )}

                  <div className="border-t border-white/[0.06] bg-white/[0.015] px-4 py-2 text-[11px] text-ink-muted">
                    Preview only — run the tool on the left for your real SKILL.md result.
                  </div>
                </div>
              </div>
            )}
              </motion.div>
            </AnimatePresence>
          </div>
        </FloatingWindow>
      </div>
    </div>
  );
}
