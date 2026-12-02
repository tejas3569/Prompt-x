"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  ExternalLink,
  FileText,
  GitBranch,
  Lock,
  ShieldAlert,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/FormControls";
import { FloatingWindow } from "@/components/ui/MotionPrimitives";
import { SafeSkillMarkdownPreview } from "@/components/skills/SkillPreviewRenderer";
import type { MarketplaceSkillDetail, SkillTargetAgent } from "@/types/skill";

export interface ImportedSourceDraft {
  sourceType: "mdskills" | "github" | "file";
  originalName: string;
  originalDescription: string;
  originalContent: string;
  category: string;
  targetAgent: SkillTargetAgent;
  supportedAgents: string[];
  tags: string[];
  sourceName: string;
  sourceUrl: string | null;
  repoUrl: string | null;
  author: string | null;
  license: string | null;
  safetyWarnings: string[];
}

export function SkillImportModal({
  initialMode,
  marketplaceSkill,
  loadingMarketplace,
  marketplaceError,
  onClose,
  onProceedToRewrite,
}: {
  initialMode: "marketplace" | "github" | "file";
  marketplaceSkill: MarketplaceSkillDetail | null;
  loadingMarketplace: boolean;
  marketplaceError: string | null;
  onClose: () => void;
  onProceedToRewrite: (draft: ImportedSourceDraft) => void;
}) {
  const { toast } = useApp();
  const [tab, setTab] = useState<"github" | "file">(
    initialMode === "file" ? "file" : "github"
  );
  const [githubUrl, setGithubUrl] = useState("");
  const [fileName, setFileName] = useState("SKILL.md");
  const [fileContent, setFileContent] = useState("");
  const [importing, setImporting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 200_000) {
      toast("File is too large. Keep SKILL.md under 200 KB.", "error");
      return;
    }
    const text = await file.text();
    setFileName(file.name);
    setFileContent(text);
    setError(null);
  };

  const handleRunCustomImport = async () => {
    setError(null);
    setImporting(true);
    try {
      const payload =
        tab === "github"
          ? { sourceType: "github", repoUrl: githubUrl.trim() }
          : {
              sourceType: "file",
              filename: fileName.trim() || "SKILL.md",
              content: fileContent.trim(),
            };

      const res = await fetch("/api/skills/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error ?? "Import failed.");
        return;
      }

      onProceedToRewrite(json as ImportedSourceDraft);
    } catch {
      setError("Network error while importing skill source.");
    } finally {
      setImporting(false);
    }
  };

  const handleImportMarketplaceSkill = () => {
    if (!marketplaceSkill) return;
    const effectiveContent =
      marketplaceSkill.skillMdContent || marketplaceSkill.readmeContent;
    if (!marketplaceSkill.isEligibleForImport || !effectiveContent) {
      toast("This listing cannot be imported automatically.", "error");
      return;
    }

    onProceedToRewrite({
      sourceType: "mdskills",
      originalName: marketplaceSkill.name,
      originalDescription: marketplaceSkill.description,
      originalContent: effectiveContent,
      category: marketplaceSkill.category,
      targetAgent: "Universal",
      supportedAgents: marketplaceSkill.platforms,
      tags: marketplaceSkill.tags,
      sourceName: "mdskills.ai Public Catalogue",
      sourceUrl: marketplaceSkill.sourceUrl,
      repoUrl: marketplaceSkill.repoUrl,
      author: marketplaceSkill.author,
      license: marketplaceSkill.license,
      safetyWarnings: marketplaceSkill.safetyWarnings,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Inspect and import skill"
    >
      <FloatingWindow
        highlighted
        animateIn={false}
        title={
          initialMode === "marketplace"
            ? "Marketplace Skill Inspection"
            : "Import External SKILL.md Source"
        }
        rightSlot={
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-ink-secondary hover:bg-elevated hover:text-ink"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        }
        className="w-full max-w-4xl max-h-[90vh] flex flex-col"
      >
        <div className="overflow-y-auto p-5 sm:p-6 space-y-5">
          {initialMode === "marketplace" ? (
            loadingMarketplace ? (
              <div className="space-y-3 py-8 text-center">
                <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[#FF7A2D] border-t-transparent" />
                <p className="text-sm text-ink-secondary">
                  Fetching verified listing details &amp; license metadata from mdskills.ai...
                </p>
              </div>
            ) : marketplaceError || !marketplaceSkill ? (
              <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-5 space-y-3">
                <div className="flex items-center gap-2 text-rose-300 font-medium text-sm">
                  <AlertTriangle className="h-4 w-4" />
                  Listing unavailable
                </div>
                <p className="text-sm text-ink-secondary">
                  {marketplaceError ?? "Unable to load listing from mdskills.ai."}
                </p>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="accent">{marketplaceSkill.category}</Badge>
                      <Badge variant="outline">
                        License: {marketplaceSkill.license}
                      </Badge>
                      {marketplaceSkill.isPaid && (
                        <Badge variant="warning">
                          <Lock className="h-3 w-3" /> Paid Listing
                        </Badge>
                      )}
                    </div>
                    <h2 className="text-xl font-bold text-ink">
                      {marketplaceSkill.name}
                    </h2>
                    <p className="text-xs text-ink-muted">
                      Author: {marketplaceSkill.author} &middot; {marketplaceSkill.githubStars.toLocaleString()} GitHub stars &middot; {marketplaceSkill.downloads.toLocaleString()} downloads
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={marketplaceSkill.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border-strong px-3 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink"
                    >
                      mdskills.ai
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    {marketplaceSkill.repoUrl && (
                      <a
                        href={marketplaceSkill.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-border-strong px-3 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink"
                      >
                        GitHub Repo
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-sm text-ink-secondary leading-relaxed">
                  {marketplaceSkill.description}
                </p>

                {marketplaceSkill.platforms.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                      Supported AI Agents
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {marketplaceSkill.platforms.map((p) => (
                        <Badge key={p} variant="default">
                          {p}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {marketplaceSkill.permissions && (
                  <div className="rounded-xl border border-border-subtle bg-elevated/40 p-3 text-xs text-ink-secondary flex flex-wrap items-center gap-3">
                    <span className="font-semibold text-ink">Declared Capabilities:</span>
                    {Object.entries(marketplaceSkill.permissions)
                      .filter(([, allowed]) => Boolean(allowed))
                      .map(([perm]) => (
                        <span
                          key={perm}
                          className="rounded-md bg-surface px-2 py-0.5 font-mono text-[11px] text-[#FFC63E] border border-border-subtle"
                        >
                          {perm}
                        </span>
                      ))}
                  </div>
                )}

                {marketplaceSkill.safetyWarnings.length > 0 && (
                  <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                      <ShieldAlert className="h-4 w-4" />
                      Untrusted Content Security Notice
                    </div>
                    <ul className="space-y-1 pl-5 text-xs text-amber-200/90 list-disc">
                      {marketplaceSkill.safetyWarnings.map((w, idx) => (
                        <li key={idx}>{w}</li>
                      ))}
                    </ul>
                    <p className="text-[11px] text-amber-200/80">
                      The PromptX AI Skill Rewriter automatically strips unsafe command patterns when creating your original skill.
                    </p>
                  </div>
                )}

                {!marketplaceSkill.isEligibleForImport ? (
                  <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="text-xs text-amber-200">
                      {marketplaceSkill.eligibilityReason}
                    </div>
                    <a
                      href={marketplaceSkill.purchaseUrl || marketplaceSkill.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#FF7A2D] px-3.5 py-2 text-xs font-semibold text-[#121713]"
                    >
                      View Original Listing
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                ) : (
                  <>
                    <div className="rounded-xl border border-border-subtle bg-elevated/35 p-4 max-h-72 overflow-y-auto">
                      <div className="mb-2 flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                        <span>Source Reference Preview (Read-Only)</span>
                        <span>{marketplaceSkill.skillPath}</span>
                      </div>
                      <SafeSkillMarkdownPreview
                        content={
                          marketplaceSkill.skillMdContent ||
                          marketplaceSkill.readmeContent
                        }
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border-subtle">
                      <p className="text-xs text-ink-muted">
                        Attribution &amp; license ({marketplaceSkill.license}) will be preserved automatically.
                      </p>
                      <Button onClick={handleImportMarketplaceSkill}>
                        <Sparkles className="h-4 w-4" />
                        Import &amp; Rewrite with AI
                      </Button>
                    </div>
                  </>
                )}
              </>
            )
          ) : (
            <div className="space-y-5">
              <div className="flex gap-2 border-b border-border-subtle pb-3">
                <button
                  type="button"
                  onClick={() => {
                    setTab("github");
                    setError(null);
                  }}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors ${
                    tab === "github"
                      ? "bg-[#FF7A2D] text-[#121713] font-semibold"
                      : "bg-elevated text-ink-secondary hover:text-ink"
                  }`}
                >
                  <GitBranch className="h-3.5 w-3.5" />
                  Public GitHub Repository / File
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTab("file");
                    setError(null);
                  }}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors ${
                    tab === "file"
                      ? "bg-[#FF7A2D] text-[#121713] font-semibold"
                      : "bg-elevated text-ink-secondary hover:text-ink"
                  }`}
                >
                  <Upload className="h-3.5 w-3.5" />
                  Upload or Paste SKILL.md
                </button>
              </div>

              {tab === "github" ? (
                <div className="space-y-3">
                  <Input
                    label="Public GitHub URL"
                    placeholder="https://github.com/owner/repo or .../blob/main/SKILL.md"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    helperText="Fetches public SKILL.md, AGENTS.md, or README.md with repository license metadata."
                  />
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="rounded-xl border border-dashed border-border-strong bg-elevated/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-[#FF7A2D]" />
                      <div>
                        <div className="text-sm font-medium text-ink">
                          Select a local SKILL.md or Markdown file
                        </div>
                        <div className="text-xs text-ink-muted">
                          Supported: .md, .markdown, .txt, .mdc (up to 200 KB)
                        </div>
                      </div>
                    </div>
                    <label className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-border-strong bg-surface px-3.5 py-2 text-xs font-medium text-ink hover:bg-elevated transition-colors">
                      <Upload className="h-3.5 w-3.5" />
                      Choose File
                      <input
                        type="file"
                        accept=".md,.markdown,.txt,.mdc"
                        className="sr-only"
                        onChange={handleFileUpload}
                      />
                    </label>
                  </div>

                  <Input
                    label="Filename"
                    value={fileName}
                    onChange={(e) => setFileName(e.target.value)}
                  />
                  <Textarea
                    label="SKILL.md Content"
                    rows={9}
                    placeholder="Paste your SKILL.md frontmatter and instructions here..."
                    value={fileContent}
                    onChange={(e) => setFileContent(e.target.value)}
                  />
                </div>
              )}

              {error && (
                <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-rose-300">
                  {error}
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2 border-t border-border-subtle">
                <Button variant="ghost" onClick={onClose}>
                  Cancel
                </Button>
                <Button
                  loading={importing}
                  disabled={
                    tab === "github"
                      ? githubUrl.trim().length < 10
                      : fileContent.trim().length < 10
                  }
                  onClick={handleRunCustomImport}
                >
                  <Sparkles className="h-4 w-4" />
                  Inspect &amp; Rewrite with AI
                </Button>
              </div>
            </div>
          )}
        </div>
      </FloatingWindow>
    </div>
  );
}
