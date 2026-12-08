"use client";

import React, { useState } from "react";
import { m, useReducedMotion } from "framer-motion";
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
import { MOTION_EASE, MOTION_TRANSITIONS } from "@/lib/motion";
import { useApp } from "@/components/providers/AppProviders";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/FormControls";
import { FloatingWindow } from "@/components/ui/MotionPrimitives";
import {
  downloadSkillMarkdownFile,
  downloadSkillZipBundle,
  SafeSkillMarkdownPreview,
} from "@/components/skills/SkillPreviewRenderer";
import { SkillLogo } from "@/components/skills/SkillLogo";
import { copyTextToClipboard } from "@/lib/utils/export";
import { safeJsonFetch } from "@/lib/utils/safe-fetch";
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
  const prefersReduced = useReducedMotion();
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
  const [githubSkills, setGithubSkills] = useState<ExtractedZipSkill[]>([]);
  const [githubRepoMeta, setGithubRepoMeta] = useState<{
    repoUrl: string | null;
    author: string | null;
    license: string | null;
  } | null>(null);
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

  const handleImportSingleExtracted = (
    item: ExtractedZipSkill,
    sourceKind: "file" | "github" = "file"
  ) => {
    const doc = parseSkillMarkdown(item.content, { name: item.name });
    onProceedToRewrite({
      sourceType: sourceKind,
      originalName: item.name,
      originalDescription: doc.description,
      originalContent: item.content,
      category: doc.category,
      targetAgent: doc.targetAgent,
      supportedAgents: doc.supportedAgents,
      tags: doc.tags,
      sourceName:
        sourceKind === "github"
          ? `GitHub (${item.relPath})`
          : `Uploaded Pack (${item.relPath})`,
      sourceUrl: sourceKind === "github" ? (githubRepoMeta?.repoUrl ?? null) : null,
      repoUrl: sourceKind === "github" ? (githubRepoMeta?.repoUrl ?? null) : null,
      author: sourceKind === "github" ? (githubRepoMeta?.author ?? null) : null,
      license: doc.license !== "Unspecified" ? doc.license : (githubRepoMeta?.license ?? doc.license),
      safetyWarnings: doc.safetyWarnings,
    });
  };

  const handleSaveAllExtractedSeparately = async (
    itemsToSave: ExtractedZipSkill[] = extractedZipSkills,
    sourceKind: "file" | "github" = "file"
  ) => {
    if (!user) {
      toast("Sign in to save extracted skills separately to My Skills.", "info");
      return;
    }
    if (itemsToSave.length === 0) return;

    setSavingAllExtracted(true);
    setError(null);
    let savedCount = 0;
    try {
      for (const item of itemsToSave) {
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
            original_repo_url: sourceKind === "github" ? githubRepoMeta?.repoUrl : undefined,
            original_author: sourceKind === "github" ? githubRepoMeta?.author : undefined,
            original_license:
              sourceKind === "github"
                ? (doc.license !== "Unspecified" ? doc.license : githubRepoMeta?.license)
                : doc.license,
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
      const res = await safeJsonFetch<{ skills?: MarketplaceSkillSummary[]; error?: string }>(
        `/api/skills/discover?${params.toString()}`
      );
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setRegistryResults(res.data.skills ?? []);
    } finally {
      setSearchingRegistry(false);
    }
  };

  const handleImportExternalSlug = async (slug: string) => {
    setError(null);
    setImporting(true);
    try {
      const res = await safeJsonFetch<ImportedSourceDraft>("/api/skills/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sourceType: "mdskills", slug }),
      });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      onProceedToRewrite(res.data);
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

      const res = await safeJsonFetch<
        ImportedSourceDraft & { discoveredSkills?: ExtractedZipSkill[] }
      >("/api/skills/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        setError(res.error);
        return;
      }

      if (
        tab === "github" &&
        Array.isArray(res.data.discoveredSkills) &&
        res.data.discoveredSkills.length >= 2
      ) {
        setGithubSkills(res.data.discoveredSkills);
        setGithubRepoMeta({
          repoUrl: res.data.repoUrl ?? githubUrl.trim(),
          author: res.data.author ?? null,
          license: res.data.license ?? null,
        });
        toast(
          `Found ${res.data.discoveredSkills.length} individual skills in this GitHub repository!`,
          "success"
        );
        return;
      }

      onProceedToRewrite(res.data);
    } finally {
      setImporting(false);
    }
  };

  const handleSaveCuratedDirect = async () => {
    if (!marketplaceSkill) return;
    if (!user) {
      toast("Sign in to save skills to your Skillwick library.", "info");
      return;
    }

    setSavingCurated(true);
    try {
      const res = await safeJsonFetch<{ error?: string }>("/api/skills", {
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
          change_note: `Added ${marketplaceSkill.name} from Skillwick Library`,
        }),
      });
      if (!res.ok) {
        toast(res.error, "error");
        return;
      }
      toast(`Saved "${marketplaceSkill.name}" to My Skills!`, "success");
      if (onSaved) await onSaved();
      onClose();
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
        ? "Skillwick Curated Skill"
        : "External Public Directory",
      sourceUrl: marketplaceSkill.isCurated ? null : marketplaceSkill.sourceUrl,
      repoUrl: marketplaceSkill.repoUrl,
      author: marketplaceSkill.isCurated ? "Skillwick Studio" : marketplaceSkill.author,
      license: marketplaceSkill.license,
      safetyWarnings: marketplaceSkill.safetyWarnings,
    });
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Inspect and use skill"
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
        className="w-full max-w-4xl flex flex-col"
      >
      <FloatingWindow
        highlighted
        animateIn={false}
        title={
          initialMode === "marketplace"
            ? marketplaceSkill?.isCurated
              ? "Skillwick Skill Details & Uses"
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
                <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[#CC5500] border-t-transparent" />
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
                            ? "Skillwick Built-In"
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
                          ? "Maintained by Skillwick Studio · Ready for instant export or AI tailoring"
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
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#CC5500] shrink-0 mt-0.5" />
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
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#CC5500] px-3.5 py-2 text-xs font-semibold text-[#EFF1F0] hover:bg-[#df620a]"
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
                            const ok = await copyTextToClipboard(
                              marketplaceSkill.skillMdContent ||
                                marketplaceSkill.readmeContent
                            );
                            if (ok) {
                              setCopiedMd(true);
                              toast("Copied SKILL.md! You can paste it into AI Skill Tools.", "info");
                              setTimeout(() => setCopiedMd(false), 1800);
                            } else {
                              toast("Clipboard unavailable. Select and copy manually.", "error");
                            }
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
                      ? "bg-[#CC5500] text-[#EFF1F0] font-semibold"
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
                      ? "bg-[#CC5500] text-[#EFF1F0] font-semibold"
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
                      ? "bg-[#CC5500] text-[#EFF1F0] font-semibold"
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
                    onChange={(e) => {
                      setGithubUrl(e.target.value);
                      if (githubSkills.length > 0) setGithubSkills([]);
                    }}
                    helperText="Imports single SKILL.md files or discovers multi-skill GitHub repositories individually."
                  />

                  {githubSkills.length >= 2 && (
                    <div className="rounded-xl border border-[#CC5500]/35 bg-[#CC5500]/5 p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="text-xs font-semibold text-[#CC5500]">
                            Detected {githubSkills.length} Individual Skills in Repository
                          </div>
                          <p className="text-[11px] text-ink-secondary">
                            Import any skill individually with Transform with AI, or save all {githubSkills.length} separately right now.
                          </p>
                        </div>
                        <Button
                          size="sm"
                          loading={savingAllExtracted}
                          onClick={() => void handleSaveAllExtractedSeparately(githubSkills, "github")}
                        >
                          <BookmarkPlus className="h-3.5 w-3.5" />
                          Save All {githubSkills.length} Separately
                        </Button>
                      </div>

                      <div className="max-h-56 overflow-y-auto space-y-2">
                        {githubSkills.map((item) => (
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
                              onClick={() => handleImportSingleExtracted(item, "github")}
                            >
                              <Sparkles className="h-3 w-3" />
                              Rewrite &amp; Import
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : tab === "file" ? (
                <div className="space-y-4">
                  <div className="rounded-xl border border-dashed border-border-strong bg-elevated/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-[#CC5500]" />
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
                    <div className="rounded-xl border border-[#CC5500]/35 bg-[#CC5500]/5 p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="text-xs font-semibold text-[#CC5500]">
                            Detected {extractedZipSkills.length} Separate Skills Inside ZIP
                          </div>
                          <p className="text-[11px] text-ink-secondary">
                            Import each extracted skill individually with AI Rewrite, or save all {extractedZipSkills.length} separately right now.
                          </p>
                        </div>
                        <Button
                          size="sm"
                          loading={savingAllExtracted}
                          onClick={() => void handleSaveAllExtractedSeparately(extractedZipSkills, "file")}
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
                    placeholder="Paste skill Markdown here to transform it into a custom Skillwick skill..."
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
                        Search public open listings to inspect and cleanly rewrite them with the Skillwick AI Skill Rewriter.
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
      </m.div>
    </m.div>
  );
}
