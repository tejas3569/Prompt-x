"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookmarkPlus,
  ChevronDown,
  Code2,
  Download,
  Eye,
  FileArchive,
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
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/FormControls";
import { EASE_SMOOTH, FloatingWindow } from "@/components/ui/MotionPrimitives";
import {
  SKILL_CATEGORIES,
  SKILL_TARGET_AGENTS,
} from "@/lib/constants/skill-config";
import { renderCanonicalSkillMd } from "@/lib/skills/ai-skills";
import { scanSkillSafety, slugifySkillName } from "@/lib/skills/parser";
import type {
  GeneratedSkillPayload,
  SkillTargetAgent,
} from "@/types/skill";

export function SkillGeneratorPanel({
  mode,
  existingNames,
  onSaved,
}: {
  mode: "generator" | "create";
  existingNames: string[];
  onSaved: () => Promise<void> | void;
}) {
  const { user, toast } = useApp();

  // Generator state
  const [goalPrompt, setGoalPrompt] = useState("");
  const [targetAgent, setTargetAgent] = useState<SkillTargetAgent>("Claude Code");
  const [category, setCategory] = useState("Web & Frontend");
  const [complexity, setComplexity] = useState<"focused" | "standard" | "comprehensive">(
    "standard"
  );
  const [includeSupportingFiles, setIncludeSupportingFiles] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState<GeneratedSkillPayload | null>(null);

  // Shared / Manual Create state
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [triggersText, setTriggersText] = useState("");
  const [instructionsText, setInstructionsText] = useState("");
  const [workflowsText, setWorkflowsText] = useState("");
  const [examplesText, setExamplesText] = useState("");
  const [skillMd, setSkillMd] = useState("");
  const [viewMode, setViewMode] = useState<"preview" | "raw">("preview");
  const [showEnhancedPrompt, setShowEnhancedPrompt] = useState(false);
  const [saving, setSaving] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setGenError(null);
    setGenerating(true);
    try {
      const res = await fetch("/api/skills/generate", {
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
      });
      const json = await res.json();
      if (!res.ok || !json.skill) {
        setGenError(json.error ?? "AI Skill Generator failed. Please retry.");
        return;
      }

      const payload = json.skill as GeneratedSkillPayload;
      setGenerated(payload);
      setName(payload.name);
      setDescription(payload.description);
      setSkillMd(payload.skillMd);
      toast(`Generated "${payload.name}"`, "success");
    } catch {
      setGenError("Network error while generating skill.");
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
      description: description.trim() || "Custom PromptX skill specification.",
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
      toast("Sign in to save skills to your PromptX library.", "info");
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
      const res = await fetch("/api/skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: activeName,
          description: description.trim() || "PromptX Skill",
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
              : "Created in PromptX Skill Builder",
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        toast(json.error ?? "Failed to save skill.", "error");
        return;
      }

      toast(`Saved "${activeName}" to My Skills!`, "success");
      await onSaved();
    } catch {
      toast("Network error while saving skill.", "error");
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
          <Badge variant="accent">
            {mode === "generator" ? "PromptX Enhanced Pipeline" : "Manual Spec"}
          </Badge>
        }
        className="lg:col-span-5"
      >
        <div className="p-5 space-y-4">
          <div className="rounded-xl border border-border-subtle bg-elevated/35 p-3 text-xs text-ink-secondary leading-relaxed">
            {mode === "generator" ? (
              <>
                <strong className="text-ink">How it works with PromptX:</strong> Your prompt is first enhanced inside <strong>PromptX Prompt Engine</strong> into a clearer technical specification, and then automatically used to build your complete <code>SKILL.md</code> pack.
              </>
            ) : (
              <>
                <strong className="text-ink">How to use:</strong> Enter a skill name, triggers, instructions, and workflows step-by-step, click <em>Compile into SKILL.md Preview</em>, then save or export.
              </>
            )}
          </div>
          {mode === "generator" ? (
            <>
              <Textarea
                label="What should this AI skill master?"
                rows={5}
                placeholder="e.g., Audit Next.js App Router API routes for authentication leaks, missing Zod input bounds, SQL injection patterns, and rate-limit gaps, then output actionable fix patches."
                helperText="This prompt will automatically be enhanced by PromptX before your skill is generated."
                value={goalPrompt}
                onChange={(e) => setGoalPrompt(e.target.value)}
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

              <div className="grid grid-cols-3 gap-2">
                {(["focused", "standard", "comprehensive"] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setComplexity(lvl)}
                    className={`rounded-xl border px-3 py-2 text-xs capitalize transition-colors ${
                      complexity === lvl
                        ? "border-[#FF7A2D] bg-[#FF7A2D]/15 text-ink font-semibold"
                        : "border-border-subtle bg-elevated/40 text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>

              <label className="flex items-center gap-2.5 text-xs text-ink-secondary cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeSupportingFiles}
                  onChange={(e) => setIncludeSupportingFiles(e.target.checked)}
                  className="h-4 w-4 rounded border-border-strong bg-surface accent-[#FF7A2D]"
                />
                Generate supporting checklist &amp; reference files for ZIP export
              </label>

              {genError && (
                <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-rose-300">
                  {genError}
                </div>
              )}

              <Button
                className="w-full"
                loading={generating}
                disabled={goalPrompt.trim().length < 8}
                onClick={handleGenerate}
              >
                <Wand2 className="h-4 w-4" />
                {generating
                  ? "Enhancing Prompt in PromptX & Creating Skill..."
                  : "Enhance in PromptX & Generate SKILL.md"}
              </Button>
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

              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  buildManualMarkdown();
                  toast("Compiled structured fields into SKILL.md", "info");
                }}
              >
                <PenTool className="h-4 w-4" />
                Compile into SKILL.md Preview
              </Button>
            </>
          )}
        </div>
      </FloatingWindow>

      <FloatingWindow
        animateIn={false}
        title="Generated / Custom SKILL.md Output"
        rightSlot={
          skillMd ? (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setViewMode("preview")}
                className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs ${
                  viewMode === "preview"
                    ? "bg-elevated text-ink font-medium"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                <Eye className="h-3.5 w-3.5" /> Preview
              </button>
              <button
                type="button"
                onClick={() => setViewMode("raw")}
                className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs ${
                  viewMode === "raw"
                    ? "bg-elevated text-ink font-medium"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                <Code2 className="h-3.5 w-3.5" /> Edit
              </button>
            </div>
          ) : null
        }
        className="lg:col-span-7 flex flex-col"
      >
        <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
          {!skillMd ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-16 space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-elevated text-[#FF7A2D]">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="text-base font-semibold text-ink">
                {mode === "generator"
                  ? "Describe any skill goal to generate a complete agent pack"
                  : "Fill the specification fields and click Compile or edit Markdown directly"}
              </h3>
              <p className="max-w-md text-xs text-ink-secondary">
                Generates valid YAML frontmatter, triggers, workflows, examples, guardrails, and optional supporting files ready to download or export as `.zip`.
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {generated?.enhancedPrompt && (
                  <div className="rounded-xl border border-[#FF7A2D]/30 bg-[#FF7A2D]/5 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setShowEnhancedPrompt((prev) => !prev)}
                      className="w-full px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-left hover:bg-[#FF7A2D]/10 transition-colors"
                    >
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#FF7A2D] flex items-center gap-1.5">
                        <Sparkles className="h-3.5 w-3.5 shrink-0" />
                        Prompt Enhanced via PromptX Engine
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
                    <AnimatePresence initial={false}>
                      {showEnhancedPrompt && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.32, ease: EASE_SMOOTH }}
                          className="overflow-hidden border-t border-[#FF7A2D]/20 px-3.5 py-3 text-xs text-ink-secondary whitespace-pre-wrap max-h-40 overflow-y-auto leading-relaxed"
                        >
                          {generated.enhancedPrompt}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}

                <div className="rounded-xl border border-border-subtle bg-elevated/35 p-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#FFC63E]">
                      About This Skill
                    </span>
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
                        <SafeSkillMarkdownPreview content={skillMd} />
                      </div>
                    ) : (
                      <Textarea
                        label="Markdown Content"
                        rows={16}
                        className="font-mono text-xs"
                        value={skillMd}
                        onChange={(e) => setSkillMd(e.target.value)}
                      />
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

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-border-subtle">
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      downloadSkillMarkdownFile(name || "promptx-skill", skillMd)
                    }
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download SKILL.md
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      downloadSkillZipBundle({
                        name: name || "promptx-skill",
                        skillMd,
                        supportingFiles: generated?.supportingFiles ?? [],
                      })
                    }
                  >
                    <FileArchive className="h-3.5 w-3.5" />
                    Export ZIP Pack
                  </Button>
                </div>

                <Button loading={saving} onClick={handleSave}>
                  <BookmarkPlus className="h-4 w-4" />
                  Save to My Skills
                </Button>
              </div>
            </>
          )}
        </div>
      </FloatingWindow>
    </div>
  );
}
