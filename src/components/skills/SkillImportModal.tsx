"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  BookmarkPlus,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileArchive,
  FileText,
  GitBranch,
  Globe,
  Lock,
  Search,
  ShieldAlert,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/FormControls";
import { EASE_SMOOTH, FloatingWindow } from "@/components/ui/MotionPrimitives";
import {
  downloadSkillMarkdownFile,
  downloadSkillZipBundle,
  SafeSkillMarkdownPreview,
} from "@/components/skills/SkillPreviewRenderer";
import { SkillLogo } from "@/components/skills/SkillLogo";
import { prepareSkillFileForUpload, type ExtractedZipSkill } from "@/lib/skills/file-compress";
import { parseSkillMarkdown } from "@/lib/skills/parser";
import type {
  MarketplaceSkillDetail,
  MarketplaceSkillSummary,
  SkillTargetAgent,
} from "@/types/skill";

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
  onSaved,
}: {
  initialMode: "marketplace" | "github" | "file" | "registry";
  marketplaceSkill: MarketplaceSkillDetail | null;
  loadingMarketplace: boolean;
  marketplaceError: string | null;
  onClose: () => void;
  onProceedToRewrite: (draft: ImportedSourceDraft) => void;
  onSaved?: () => Promise<void> | void;
}) {
  const { user, toast } = useApp();
  const [tab, setTab] = useState<"github" | "file" | "registry">(
    initialMode === "file"
      ? "file"
      : initialMode === "registry"
        ? "registry"
        : "github"
  );
  const [githubUrl, setGithubUrl] = useState("");
  const [fileName, setFileName] = useState("SKILL.md");
  const [fileContent, setFileContent] = useState("");
  const [compressedPayload, setCompressedPayload] = useState<string | undefined>(
    undefined
  );
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);
  const [preparingFile, setPreparingFile] = useState(false);
  const [extractedZipSkills, setExtractedZipSkills] = useState<ExtractedZipSkill[]>([]);
  const [savingAllExtracted, setSavingAllExtracted] = useState(false);
  const [registryQuery, setRegistryQuery] = useState("");
  const [registryResults, setRegistryResults] = useState<
    MarketplaceSkillSummary[]
  >([]);
  const [searchingRegistry, setSearchingRegistry] = useState(false);
  const [importing, setImporting] = useState(false);
  const [savingCurated, setSavingCurated] = useState(false);
  const [copiedMd, setCopiedMd] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setPreparingFile(true);
    try {
      const prepared = await prepareSkillFileForUpload(file);
      setFileName(prepared.filename);
      setFileContent(prepared.content);
      setCompressedPayload(prepared.compressedGzipBase64);
      setUploadNotice(prepared.statusMessage);
      setExtractedZipSkills(prepared.extractedSkills ?? []);
      toast(
        prepared.wasCompressed
          ? prepared.statusMessage
          : `Loaded "${prepared.filename}" cleanly.`,
        prepared.wasCompressed ? "success" : "info"
      );
    } catch {
      setError("Failed to read or compress that file. Make sure it contains readable Markdown or text.");
    } finally {
      setPreparingFile(false);
    }
  };

  const handleImportSingleExtracted = (item: ExtractedZipSkill) => {
    const doc = parseSkillMarkdown(item.content, { name: item.name });
    onProceedToRewrite({
      sourceType: "file",
      originalName: item.name,
      originalDescription: doc.description,
      originalContent: item.content,
      category: doc.category,
      targetAgent: doc.targetAgent,
      supportedAgents: doc.supportedAgents,
      tags: doc.tags,
      sourceName: `Uploaded Pack (${item.relPath})`,
      sourceUrl: null,
      repoUrl: null,
      author: null,
      license: doc.license,
      safetyWarnings: doc.safetyWarnings,
    });
  };

  const handleSaveAllExtractedSeparately = async () => {
    if (!user) {
      toast("Sign in to save extracted skills separately to My Skills.", "info");
      return;
    }
    if (extractedZipSkills.length === 0) return;

    setSavingAllExtracted(true);
    setError(null);
    let savedCount = 0;
    try {
      for (const item of extractedZipSkills) {
        const doc = parseSkillMarkdown(item.content, { name: item.name });
        const res = await fetch("/api/skills", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: item.name,
            description: doc.description,
            category: doc.category,
            target_agent: doc.targetAgent,
            supported_agents: doc.supportedAgents,
            tags: doc.tags,
            origin_type: "imported_raw",
            skill_md: item.content,
            safety_warnings: doc.safetyWarnings,
            change_note: `Extracted separately from ${item.relPath}`,
          }),
        });
        if (res.ok) savedCount += 1;
      }

      if (savedCount > 0) {
        toast(`Saved ${savedCount} separate skills to My Skills!`, "success");
        if (onSaved) await onSaved();
        onClose();
      } else {
        setError("Could not save extracted skills. Check your connection or sign in again.");
      }
    } catch {
      setError("Network error while saving extracted skills.");
    } finally {
      setSavingAllExtracted(false);
    }
  };

  const handleSearchRegistry = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSearchingRegistry(true);
    try {
      const params = new URLSearchParams({
        source: "external",
        q: registryQuery.trim(),
        pageSize: "8",
      });
      const res = await fetch(`/api/skills/discover?${params.toString()}`);
      const json = await res.json();
      if (!res.ok) {
        setError(json.error ?? "External directory search is temporarily unavailable.");
        return;
      }
      setRegistryResults(json.skills ?? []);
    } catch {
      setError("Network error querying external skill directory.");
    } finally {
      setSearchingRegistry(false);
    }
  };

  const handleImportExternalSlug = async (slug: string) => {
    setError(null);
    setImporting(true);
    try {
      const res = await fetch("/api/skills/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sourceType: "mdskills", slug }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error ?? "Unable to import selected skill.");
        return;
      }
      onProceedToRewrite(json as ImportedSourceDraft);
    } catch {
      setError("Network error while importing skill.");
    } finally {
      setImporting(false);
    }
  };

  const handleRunCustomImport = async () => {
    setError(null);
    setImporting(true);
    try {
      const payload =
        tab === "github"
          ? { sourceType: "github", repoUrl: githubUrl.trim() }
          : compressedPayload
            ? {
                sourceType: "file",
                filename: fileName.trim() || "SKILL.md",
                compressedGzipBase64: compressedPayload,
              }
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

  const handleSaveCuratedDirect = async () => {
    if (!marketplaceSkill) return;
    if (!user) {
      toast("Sign in to save skills to your PromptX library.", "info");
      return;
    }

    setSavingCurated(true);
    try {
      const res = await fetch("/api/skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: marketplaceSkill.name,
          description: marketplaceSkill.description,
          category: marketplaceSkill.category,
          target_agent: "Universal",
          supported_agents: marketplaceSkill.platforms,
          tags: marketplaceSkill.tags,
          origin_type: "created",
          skill_md: marketplaceSkill.skillMdContent,
          safety_warnings: marketplaceSkill.safetyWarnings,
          change_note: `Added ${marketplaceSkill.name} from PromptX Library`,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        toast(json.error ?? "Failed to save skill.", "error");
        return;
      }
      toast(`Saved "${marketplaceSkill.name}" to My Skills!`, "success");
      if (onSaved) await onSaved();
      onClose();
    } catch {
      toast("Network error while saving skill.", "error");
    } finally {
      setSavingCurated(false);
    }
  };

  const handleCustomizeWithAI = () => {
    if (!marketplaceSkill) return;
    const effectiveContent =
      marketplaceSkill.skillMdContent || marketplaceSkill.readmeContent;
    if (!marketplaceSkill.isEligibleForImport || !effectiveContent) {
      toast("This item cannot be imported automatically.", "error");
      return;
    }

    onProceedToRewrite({
      sourceType: marketplaceSkill.isCurated ? "file" : "mdskills",
      originalName: marketplaceSkill.name,
      originalDescription: marketplaceSkill.description,
      originalContent: effectiveContent,
      category: marketplaceSkill.category,
      targetAgent: "Universal",
      supportedAgents: marketplaceSkill.platforms,
      tags: marketplaceSkill.tags,
      sourceName: marketplaceSkill.isCurated
        ? "PromptX Curated Skill"
        : "External Public Directory",
      sourceUrl: marketplaceSkill.isCurated ? null : marketplaceSkill.sourceUrl,
      repoUrl: marketplaceSkill.repoUrl,
      author: marketplaceSkill.isCurated ? "PromptX Studio" : marketplaceSkill.author,
      license: marketplaceSkill.license,
      safetyWarnings: marketplaceSkill.safetyWarnings,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28, ease: EASE_SMOOTH }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Inspect and use skill"
    >
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.965 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 14, scale: 0.975 }}
        transition={{ duration: 0.35, ease: EASE_SMOOTH }}
        className="w-full max-w-4xl flex flex-col"
      >
      <FloatingWindow
        highlighted
        animateIn={false}
        title={
          initialMode === "marketplace"
            ? marketplaceSkill?.isCurated
              ? "PromptX Skill Details & Uses"
              : "Skill Inspection"
            : "Import & Transform External Skill"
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
        className="w-full max-h-[90vh] flex flex-col"
      >
        <div className="overflow-y-auto p-5 sm:p-6 space-y-5">
          {initialMode === "marketplace" ? (
            loadingMarketplace ? (
              <div className="space-y-3 py-8 text-center">
                <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[#FF7A2D] border-t-transparent" />
                <p className="text-sm text-ink-secondary">
                  Loading full SKILL.md specification...
                </p>
              </div>
            ) : marketplaceError || !marketplaceSkill ? (
              <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-5 space-y-3">
                <div className="flex items-center gap-2 text-rose-300 font-medium text-sm">
                  <AlertTriangle className="h-4 w-4" />
                  Skill unavailable
                </div>
                <p className="text-sm text-ink-secondary">
                  {marketplaceError ?? "Unable to load selected skill."}
                </p>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <SkillLogo
                      slug={marketplaceSkill.slug}
                      logoKey={marketplaceSkill.logoKey}
                      category={marketplaceSkill.category}
                      name={marketplaceSkill.name}
                      size="lg"
                    />
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="accent">{marketplaceSkill.category}</Badge>
                        <Badge variant="outline">
                          {marketplaceSkill.isCurated
                            ? "PromptX Built-In"
                            : `License: ${marketplaceSkill.license}`}
                        </Badge>
                        {marketplaceSkill.isPaid && (
                          <Badge variant="warning">
                            <Lock className="h-3 w-3" /> Restricted Listing
                          </Badge>
                        )}
                      </div>
                      <h2 className="text-xl font-bold text-ink break-words">
                        {marketplaceSkill.name}
                      </h2>
                      <p className="text-xs text-ink-muted">
                        {marketplaceSkill.isCurated
                          ? "Maintained by PromptX Studio · Ready for instant export or AI tailoring"
                          : `Author: ${marketplaceSkill.author} · ${marketplaceSkill.githubStars.toLocaleString()} stars`}
                      </p>
                    </div>
                  </div>

                  {!marketplaceSkill.isCurated && marketplaceSkill.repoUrl && (
                    <a
                      href={marketplaceSkill.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border-strong px-3 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink"
                    >
                      Source Repository
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                <p className="text-sm text-ink-secondary leading-relaxed">
                  {marketplaceSkill.description}
                </p>

                {marketplaceSkill.uses && marketplaceSkill.uses.length > 0 && (
                  <div className="rounded-xl border border-border-subtle bg-elevated/40 p-4 space-y-2">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#FFC63E]">
                      Where &amp; Why to Use This Skill
                    </div>
                    <ul className="space-y-1.5 text-xs text-ink-secondary">
                      {marketplaceSkill.uses.map((useCase, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#FF7A2D] shrink-0 mt-0.5" />
                          <span>{useCase}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {marketplaceSkill.platforms.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                      Compatible AI Agents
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

                {marketplaceSkill.safetyWarnings.length > 0 && (
                  <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                      <ShieldAlert className="h-4 w-4" />
                      Security Advisory
                    </div>
                    <ul className="space-y-1 pl-5 text-xs text-amber-200/90 list-disc">
                      {marketplaceSkill.safetyWarnings.map((w, idx) => (
                        <li key={idx}>{w}</li>
                      ))}
                    </ul>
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
                      View Source Listing
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                ) : (
                  <>
                    <div className="rounded-xl border border-border-subtle bg-elevated/35 p-4 max-h-72 overflow-y-auto">
                      <div className="mb-2 flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                        <span>SKILL.md Specification Preview</span>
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
                      <div className="flex flex-wrap gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={async () => {
                            await navigator.clipboard.writeText(
                              marketplaceSkill.skillMdContent ||
                                marketplaceSkill.readmeContent
                            );
                            setCopiedMd(true);
                            toast("Copied SKILL.md! You can paste it into AI Skill Tools.", "info");
                            setTimeout(() => setCopiedMd(false), 1800);
                          }}
                        >
                          {copiedMd ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          {copiedMd ? "Copied!" : "Copy SKILL.md"}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            downloadSkillMarkdownFile(
                              marketplaceSkill.name,
                              marketplaceSkill.skillMdContent
                            )
                          }
                        >
                          <Download className="h-3.5 w-3.5" />
                          Download SKILL.md
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            downloadSkillZipBundle({
                              name: marketplaceSkill.name,
                              slug: marketplaceSkill.slug,
                              skillMd: marketplaceSkill.skillMdContent,
                            })
                          }
                        >
                          <FileArchive className="h-3.5 w-3.5" />
                          Export ZIP
                        </Button>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {marketplaceSkill.isCurated && (
                          <Button
                            size="sm"
                            variant="outline"
                            loading={savingCurated}
                            onClick={handleSaveCuratedDirect}
                          >
                            <BookmarkPlus className="h-3.5 w-3.5" />
                            Save to My Skills
                          </Button>
                        )}
                        <Button size="sm" onClick={handleCustomizeWithAI}>
                          <Sparkles className="h-3.5 w-3.5" />
                          {marketplaceSkill.isCurated
                            ? "Customize with AI"
                            : "Rewrite with AI"}
                        </Button>
                      </div>
                    </div>
                  </>
                )}
              </>
            )
          ) : (
            <div className="space-y-5">
              <div className="flex flex-wrap gap-2 border-b border-border-subtle pb-3">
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
                  Public GitHub Repo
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
                  Upload / Paste SKILL.md
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTab("registry");
                    setError(null);
                  }}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors ${
                    tab === "registry"
                      ? "bg-[#FF7A2D] text-[#121713] font-semibold"
                      : "bg-elevated text-ink-secondary hover:text-ink"
                  }`}
                >
                  <Globe className="h-3.5 w-3.5" />
                  External Directory
                </button>
              </div>

              {tab === "github" ? (
                <div className="space-y-3">
                  <Input
                    label="Public GitHub URL"
                    placeholder="https://github.com/owner/repo or .../blob/main/SKILL.md"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    helperText="Imports public Markdown and transforms it into an original PromptX skill with AI."
                  />
                </div>
              ) : tab === "file" ? (
                <div className="space-y-4">
                  <div className="rounded-xl border border-dashed border-border-strong bg-elevated/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-[#FF7A2D]" />
                      <div>
                        <div className="text-sm font-medium text-ink">
                          Select any SKILL.md, Markdown, or .zip skill pack
                        </div>
                        <div className="text-xs text-ink-muted">
                          Supported: .md, .markdown, .txt, .mdc, .zip — .zip packs are automatically converted to .md and large files are compressed
                        </div>
                      </div>
                    </div>
                    <label className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-border-strong bg-surface px-3.5 py-2 text-xs font-medium text-ink hover:bg-elevated transition-colors">
                      <Upload className="h-3.5 w-3.5" />
                      {preparingFile ? "Processing..." : "Choose File"}
                      <input
                        type="file"
                        accept=".md,.markdown,.txt,.mdc,.zip"
                        className="sr-only"
                        onChange={handleFileUpload}
                      />
                    </label>
                  </div>

                  {uploadNotice && (
                    <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs text-emerald-300">
                      {uploadNotice}
                    </div>
                  )}

                  {extractedZipSkills.length >= 2 && (
                    <div className="rounded-xl border border-[#FF7A2D]/35 bg-[#FF7A2D]/5 p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="text-xs font-semibold text-[#FF7A2D]">
                            Detected {extractedZipSkills.length} Separate Skills Inside ZIP
                          </div>
                          <p className="text-[11px] text-ink-secondary">
                            Import each extracted skill individually with AI Rewrite, or save all {extractedZipSkills.length} separately right now.
                          </p>
                        </div>
                        <Button
                          size="sm"
                          loading={savingAllExtracted}
                          onClick={handleSaveAllExtractedSeparately}
                        >
                          <BookmarkPlus className="h-3.5 w-3.5" />
                          Save All {extractedZipSkills.length} Separately
                        </Button>
                      </div>

                      <div className="max-h-48 overflow-y-auto space-y-2">
                        {extractedZipSkills.map((item) => (
                          <div
                            key={item.id}
                            className="rounded-lg border border-border-subtle bg-surface px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs"
                          >
                            <div className="min-w-0">
                              <div className="font-medium text-ink truncate">
                                {item.name}
                              </div>
                              <div className="text-[10px] text-ink-muted truncate">
                                {item.relPath} &middot; {item.wordCount} words
                              </div>
                            </div>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleImportSingleExtracted(item)}
                            >
                              <Sparkles className="h-3 w-3" />
                              Rewrite &amp; Import
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <Input
                    label="Filename"
                    value={fileName}
                    onChange={(e) => setFileName(e.target.value)}
                  />
                  <Textarea
                    label="SKILL.md Content"
                    rows={8}
                    placeholder="Paste skill Markdown here to transform it into a custom PromptX skill..."
                    value={fileContent}
                    onChange={(e) => {
                      setFileContent(e.target.value);
                      setCompressedPayload(undefined);
                    }}
                  />
                </div>
              ) : (
                <div className="space-y-4">
                  <form onSubmit={handleSearchRegistry} className="flex gap-2 items-end">
                    <Input
                      label="Search External Open Directory"
                      placeholder="React, Postgres, Tailwind, Docker..."
                      value={registryQuery}
                      onChange={(e) => setRegistryQuery(e.target.value)}
                    />
                    <Button type="submit" loading={searchingRegistry}>
                      <Search className="h-4 w-4" />
                      Search
                    </Button>
                  </form>

                  <div className="max-h-72 overflow-y-auto space-y-2">
                    {registryResults.length === 0 ? (
                      <div className="rounded-xl border border-border-subtle bg-elevated/30 p-6 text-center text-xs text-ink-muted">
                        Search public open listings to inspect and cleanly rewrite them with the PromptX AI Skill Rewriter.
                      </div>
                    ) : (
                      registryResults.map((item) => (
                        <div
                          key={item.slug}
                          className="rounded-xl border border-border-subtle bg-elevated/30 p-3.5 flex items-center justify-between gap-3"
                        >
                          <div className="space-y-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-ink truncate">
                                {item.name}
                              </span>
                              <Badge variant="outline">{item.license}</Badge>
                            </div>
                            <p className="text-xs text-ink-secondary line-clamp-1">
                              {item.description}
                            </p>
                          </div>
                          {item.isEligibleForImport ? (
                            <Button
                              size="sm"
                              variant="outline"
                              loading={importing}
                              onClick={() => void handleImportExternalSlug(item.slug)}
                            >
                              Import &amp; Rewrite
                            </Button>
                          ) : (
                            <Badge variant="warning">Restricted</Badge>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {error && (
                <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-rose-300">
                  {error}
                </div>
              )}

              {tab !== "registry" && (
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
              )}
            </div>
          )}
        </div>
      </FloatingWindow>
      </motion.div>
    </motion.div>
  );
}
