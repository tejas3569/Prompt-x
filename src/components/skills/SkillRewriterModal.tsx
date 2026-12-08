"use client";

import React, { useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BookmarkPlus,
  Check,
  Code2,
  Download,
  Eye,
  FileArchive,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Wand2,
  X,
} from "lucide-react";
import { MOTION_EASE, MOTION_TRANSITIONS } from "@/lib/motion";
import { useApp } from "@/components/providers/AppProviders";
import type { ImportedSourceDraft } from "@/components/skills/SkillImportModal";
import {
  downloadSkillMarkdownFile,
  downloadSkillZipBundle,
  SafeSkillMarkdownPreview,
} from "@/components/skills/SkillPreviewRenderer";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/FormControls";
import { FloatingWindow } from "@/components/ui/MotionPrimitives";
import {
  REWRITE_MODES,
  SKILL_TARGET_AGENTS,
} from "@/lib/constants/skill-config";
import { copyTextToClipboard } from "@/lib/utils/export";
import { safeJsonFetch } from "@/lib/utils/safe-fetch";
import type {
  RewriteMode,
  RewrittenSkillPayload,
  SkillTargetAgent,
} from "@/types/skill";

export function SkillRewriterModal({
  sourceDraft,
  existingNames,
  onClose,
  onSaved,
}: {
  sourceDraft: ImportedSourceDraft;
  existingNames: string[];
  onClose: () => void;
  onSaved: () => Promise<void> | void;
}) {
  const prefersReduced = useReducedMotion();
  const { user, toast } = useApp();
  const [rewriteMode, setRewriteMode] = useState<RewriteMode>("professional");
  const [targetAgent, setTargetAgent] = useState<SkillTargetAgent>(
    sourceDraft.targetAgent ?? "Universal"
  );
  const [customInstructions, setCustomInstructions] = useState("");
  const [isRewriting, setIsRewriting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<RewrittenSkillPayload | null>(null);

  // Editable transformed output fields
  const [editedName, setEditedName] = useState("");
  const [editedDescription, setEditedDescription] = useState("");
  const [editedSkillMd, setEditedSkillMd] = useState("");
  const [viewMode, setViewMode] = useState<"preview" | "edit">("preview");
  const [copied, setCopied] = useState(false);

  const handleRunRewrite = async () => {
    setError(null);
    setIsRewriting(true);
    try {
      const res = await safeJsonFetch<{ skill?: RewrittenSkillPayload; error?: string }>(
        "/api/skills/rewrite",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            originalName: sourceDraft.originalName,
            originalDescription: sourceDraft.originalDescription,
            originalContent: sourceDraft.originalContent,
            category: sourceDraft.category,
            targetAgent,
            rewriteMode,
            customInstructions:
              rewriteMode === "custom" ? customInstructions : undefined,
            originalSourceName: sourceDraft.sourceName,
            originalSourceUrl: sourceDraft.sourceUrl,
            originalRepoUrl: sourceDraft.repoUrl,
            originalAuthor: sourceDraft.author,
            originalLicense: sourceDraft.license,
            existingNames,
          }),
        }
      );
      if (!res.ok || !res.data.skill) {
        setError(res.ok ? "AI Skill Rewriter failed. Please retry." : res.error);
        return;
      }

      const transformed = res.data.skill;
      setResult(transformed);
      setEditedName(transformed.name);
      setEditedDescription(transformed.description);
      setEditedSkillMd(transformed.skillMd);
      toast(`Transformed into original skill "${transformed.name}"`, "success");
    } finally {
      setIsRewriting(false);
    }
  };

  const handleSaveSkill = async () => {
    if (!result) return;
    if (!user) {
      toast("Sign in to save skills to your Skillwick library.", "info");
      return;
    }

    setIsSaving(true);
    try {
      const res = await safeJsonFetch<{ error?: string }>("/api/skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: editedName.trim() || result.name,
          description: editedDescription.trim() || result.description,
          category: result.category,
          target_agent: targetAgent,
          supported_agents: result.supportedAgents,
          tags: result.tags,
          origin_type: "imported_rewritten",
          rewrite_mode: rewriteMode,
          skill_md: editedSkillMd,
          supporting_files: result.supportingFiles,
          structured_sections: result.sections,
          original_source_name: sourceDraft.sourceName,
          original_source_url: sourceDraft.sourceUrl,
          original_repo_url: sourceDraft.repoUrl,
          original_author: sourceDraft.author,
          original_license: sourceDraft.license,
          attribution_text: result.attribution.attributionText,
          safety_warnings: result.safetyWarnings,
          change_note: `AI ${rewriteMode} rewrite from ${sourceDraft.originalName}`,
        }),
      });
      if (!res.ok) {
        toast(res.error, "error");
        return;
      }

      toast("Original Skillwick skill saved to My Skills!", "success");
      await onSaved();
      onClose();
    } finally {
      setIsSaving(false);
    }
  };

  const handleCopy = async () => {
    if (!editedSkillMd) return;
    const ok = await copyTextToClipboard(editedSkillMd);
    if (ok) {
      setCopied(true);
      toast("Copied transformed SKILL.md", "info");
      setTimeout(() => setCopied(false), 1800);
    } else {
      toast("Clipboard unavailable. Select and copy manually.", "error");
    }
  };

  return (
    <m.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: {
          duration: prefersReduced ? 0.08 : 0.18,
          ease: MOTION_EASE,
        },
      }}
      exit={{
        opacity: 0,
        transition: {
          duration: prefersReduced ? 0.06 : 0.12,
          ease: MOTION_EASE,
        },
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-2 sm:p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Skillwick AI Skill Rewriter"
    >
      <m.div
        initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
          transition: prefersReduced
            ? { duration: 0.08 }
            : MOTION_TRANSITIONS.modalEnter,
        }}
        exit={
          prefersReduced
            ? { opacity: 0, transition: { duration: 0.06 } }
            : { opacity: 0, y: 8, scale: 0.98, ...MOTION_TRANSITIONS.modalExit }
        }
        className="w-full max-w-6xl flex flex-col"
      >
      <FloatingWindow
        highlighted
        animateIn={false}
        title="Skillwick AI Skill Rewriter Engine"
        badge={<Badge variant="accent">Original Synthesis</Badge>}
        rightSlot={
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-ink-secondary hover:bg-elevated hover:text-ink"
            aria-label="Close rewriter"
          >
            <X className="h-4 w-4" />
          </button>
        }
        className="w-full max-h-[94vh] flex flex-col"
      >
        {/* Top Controls Bar */}
        <div className="border-b border-border-subtle bg-elevated/40 p-4 space-y-3">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12 items-end">
            <div className="md:col-span-5 space-y-1.5">
              <div className="text-xs font-medium uppercase tracking-wider text-ink-secondary">
                Rewrite Depth Mode
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {REWRITE_MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setRewriteMode(m.id)}
                    className={`rounded-xl px-2.5 py-2 text-left text-xs transition-colors border ${
                      rewriteMode === m.id
                        ? "border-[#CC5500] bg-[#CC5500]/15 text-ink font-semibold"
                        : "border-border-subtle bg-surface text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {m.label.replace(" Rewrite", "")}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-4">
              <Select
                label="Target AI Agent"
                value={targetAgent}
                onChange={(e) => setTargetAgent(e.target.value as SkillTargetAgent)}
              >
                {SKILL_TARGET_AGENTS.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.label} ({a.installPath})
                  </option>
                ))}
              </Select>
            </div>

            <div className="md:col-span-3 flex justify-end">
              <Button
                className="w-full"
                loading={isRewriting}
                onClick={handleRunRewrite}
              >
                <Wand2 className="h-4 w-4" />
                {result ? "Transform with AI Again" : "Transform with AI"}
              </Button>
            </div>
          </div>

          {rewriteMode === "custom" && (
            <Input
              label="Custom Rewrite Focus"
              placeholder="e.g., Focus on TypeScript strictness, App Router security checks, and concise step output..."
              value={customInstructions}
              onChange={(e) => setCustomInstructions(e.target.value)}
            />
          )}

          {error && (
            <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-rose-300">
              {error}
            </div>
          )}
        </div>

        {/* Side-by-Side Comparison Workspace */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border-subtle">
          {/* Left: Original Source */}
          <div className="lg:col-span-5 p-4 sm:p-5 space-y-4 bg-[#141916]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                1. Original Reference Source
              </span>
              <Badge variant="outline">{sourceDraft.license || "Unspecified"}</Badge>
            </div>

            <div className="rounded-xl border border-border-subtle bg-surface p-3.5 space-y-1.5">
              <div className="text-sm font-semibold text-ink">
                {sourceDraft.originalName}
              </div>
              <p className="text-xs text-ink-secondary">
                {sourceDraft.originalDescription || "No description provided."}
              </p>
              <div className="pt-1 text-[11px] text-ink-muted">
                Source: {sourceDraft.sourceName}
                {sourceDraft.author ? ` · Author: ${sourceDraft.author}` : ""}
              </div>
            </div>

            {sourceDraft.safetyWarnings.length > 0 && (
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200 space-y-1">
                <div className="flex items-center gap-1.5 font-semibold">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  Stripped / Flagged Patterns
                </div>
                {sourceDraft.safetyWarnings.map((w, i) => (
                  <div key={i}>&bull; {w}</div>
                ))}
              </div>
            )}

            <div className="rounded-xl border border-border-subtle bg-surface/70 p-3 max-h-[360px] overflow-y-auto">
              <pre className="whitespace-pre-wrap text-[11px] font-mono leading-relaxed text-ink-muted">
                {sourceDraft.originalContent.slice(0, 8000)}
              </pre>
            </div>
          </div>

          {/* Right: Transformed Original Skillwick Skill */}
          <div className="lg:col-span-7 p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#CC5500] flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                2. New Skillwick Original Skill
              </span>

              {result && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setViewMode("preview")}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs ${
                      viewMode === "preview"
                        ? "bg-elevated text-ink font-medium"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    <Eye className="h-3.5 w-3.5" /> Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("edit")}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs ${
                      viewMode === "edit"
                        ? "bg-elevated text-ink font-medium"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    <Code2 className="h-3.5 w-3.5" /> Edit Markdown
                  </button>
                </div>
              )}
            </div>

            {!result ? (
              <div className="rounded-2xl border border-dashed border-border-strong bg-elevated/30 p-8 text-center space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#CC5500]/15 text-[#CC5500]">
                  <ArrowRight className="h-6 w-6" />
                </div>
                <div className="space-y-1.5 max-w-md mx-auto">
                  <h3 className="text-base font-semibold text-ink">
                    Ready to Synthesize an Original Skill
                  </h3>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    Skillwick AI analyzes the reference architecture, invents a unique domain name, rewrites triggers, reorganizes workflows, writes fresh examples, and preserves original attribution.
                  </p>
                </div>
                <Button loading={isRewriting} onClick={handleRunRewrite}>
                  <Wand2 className="h-4 w-4" />
                  Transform with AI
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Input
                    label="New Unique Skill Name"
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                  />
                  <div className="space-y-1.5">
                    <div className="text-xs font-medium uppercase tracking-wider text-ink-secondary">
                      Provenance &amp; Engine
                    </div>
                    <div className="h-10 rounded-xl border border-border-subtle bg-elevated/40 px-3 flex items-center justify-between text-xs text-ink-secondary">
                      <span>{result.provider} / {result.model}</span>
                      <Badge variant="success">Unique Name</Badge>
                    </div>
                  </div>
                </div>

                <Textarea
                  label="Rewritten Description"
                  rows={2}
                  value={editedDescription}
                  onChange={(e) => setEditedDescription(e.target.value)}
                />

                {result.transformationSummary.length > 0 && (
                  <div className="rounded-xl border border-border-subtle bg-elevated/40 p-3 space-y-1">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#FFC63E]">
                      What Changed
                    </div>
                    <ul className="space-y-1 text-xs text-ink-secondary">
                      {result.transformationSummary.map((item, idx) => (
                        <li key={idx}>&bull; {item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {viewMode === "preview" ? (
                  <div className="rounded-xl border border-border-subtle bg-elevated/35 p-4 max-h-72 overflow-y-auto">
                    <SafeSkillMarkdownPreview content={editedSkillMd} />
                  </div>
                ) : (
                  <Textarea
                    label="SKILL.md Source"
                    rows={12}
                    className="font-mono text-xs"
                    value={editedSkillMd}
                    onChange={(e) => setEditedSkillMd(e.target.value)}
                  />
                )}

                <div className="rounded-xl border border-border-subtle bg-surface p-3 text-[11px] text-ink-muted">
                  <strong className="text-ink-secondary">Attribution preserved:</strong>{" "}
                  {result.attribution.attributionText}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border-subtle">
                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" size="sm" onClick={handleCopy}>
                      {copied ? <Check className="h-3.5 w-3.5" /> : <RefreshCw className="h-3.5 w-3.5" />}
                      {copied ? "Copied" : "Copy SKILL.md"}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        downloadSkillMarkdownFile(
                          editedName || result.name,
                          editedSkillMd
                        )
                      }
                    >
                      <Download className="h-3.5 w-3.5" />
                      SKILL.md
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        downloadSkillZipBundle({
                          name: editedName || result.name,
                          skillMd: editedSkillMd,
                          supportingFiles: result.supportingFiles,
                          attributionText: result.attribution.attributionText,
                          originalLicense: sourceDraft.license,
                          originalUrl: sourceDraft.sourceUrl,
                        })
                      }
                    >
                      <FileArchive className="h-3.5 w-3.5" />
                      Export ZIP
                    </Button>
                  </div>

                  <Button loading={isSaving} onClick={handleSaveSkill}>
                    <BookmarkPlus className="h-4 w-4" />
                    Save to My Skills
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </FloatingWindow>
      </m.div>
    </m.div>
  );
}
