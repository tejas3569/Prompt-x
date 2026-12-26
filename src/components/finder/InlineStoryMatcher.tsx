"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Boxes,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  FileArchive,
  FileCode2,
  Sparkles,
  Wand2,
} from "lucide-react";
import {
  downloadSkillMarkdownFile,
  downloadSkillZipBundle,
} from "@/components/skills/SkillPreviewRenderer";
import { SkillwickOrb } from "@/components/motion/SkillwickOrbs";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";
import { copyTextToClipboard } from "@/lib/utils/export";
import { parseSafeJsonResponse, safeJsonFetch } from "@/lib/utils/safe-fetch";
import type {
  FinderMatchResponse,
  GeneratedPackResponse,
  MatchedSkillItem,
} from "@/types/finder";
import type { MarketplaceSkillDetail } from "@/types/skill";
import type { StoryboardOutputType } from "@/types/storyboard";

interface InlineStoryMatcherProps {
  story: string;
  outputType: StoryboardOutputType;
  styleLabel: string;
  moodLabel: string;
  targetToolLabel: string;
  aspectRatio: string;
  onUsePrompt?: (promptText: string, label: string) => void;
  onToast: (message: string, type?: "success" | "error" | "info") => void;
}

export function InlineStoryMatcher({
  story,
  outputType,
  styleLabel,
  moodLabel,
  targetToolLabel,
  aspectRatio,
  onUsePrompt,
  onToast,
}: InlineStoryMatcherProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [match, setMatch] = useState<FinderMatchResponse | null>(null);
  const [generated, setGenerated] = useState<GeneratedPackResponse | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [loadingSlug, setLoadingSlug] = useState<string | null>(null);

  const buildQueryIdea = () => {
    const base = story.trim() || `${styleLabel} ${outputType} visual story`;
    return `${base} — ${outputType === "image" ? "image set" : "video scenes"}, ${styleLabel}, ${moodLabel}, ${aspectRatio}`;
  };

  const buildAnswers = (): Record<string, string> => ({
    visualOutput: outputType,
    visualStyle: styleLabel,
    visualMood: moodLabel,
    targetTool: targetToolLabel,
    extraDetails: `Aspect ratio ${aspectRatio}`,
  });

  const handleFind = async () => {
    setOpen(true);
    setLoading(true);
    try {
      const res = await fetch("/api/finder/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idea: buildQueryIdea(),
          domain: "story-visual",
          answers: buildAnswers(),
          context: "storyboard",
          outputType,
          limit: 3,
        }),
      });
      const parsed = await parseSafeJsonResponse<FinderMatchResponse>(res);
      if (!parsed.ok || !parsed.data) {
        onToast(parsed.error ?? "Could not search Skill & Prompt matches.", "error");
        return;
      }
      setMatch(parsed.data);
    } catch {
      onToast("Network error while matching Skills & Prompts.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async (mode: "ai" | "instant") => {
    setGenerating(true);
    try {
      const res = await fetch("/api/finder/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idea: buildQueryIdea(),
          domain: "story-visual",
          answers: buildAnswers(),
          context: "storyboard",
          outputType,
          mode,
        }),
      });
      const parsed = await parseSafeJsonResponse<GeneratedPackResponse>(res);
      if (!parsed.ok || !parsed.data) {
        onToast(
          mode === "ai"
            ? "Live AI unavailable — creating Instant Blueprint instead."
            : parsed.error ?? "Could not generate pack.",
          "info"
        );
        if (mode === "ai") {
          await handleGenerate("instant");
        }
        return;
      }
      setGenerated(parsed.data);
      onToast(
        parsed.data.sourceMode === "ai"
          ? "Custom visual Skill + Prompt generated!"
          : "Custom visual Skill + Prompt blueprint ready!",
        "success"
      );
    } catch {
      onToast("Could not connect to generator.", "error");
    } finally {
      setGenerating(false);
    }
  };

  const copyItem = async (key: string, text: string, label: string) => {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedKey(key);
      onToast(`${label} copied!`, "success");
      window.setTimeout(() => {
        setCopiedKey((curr) => (curr === key ? null : curr));
      }, 1500);
    } else {
      onToast("Could not copy automatically.", "error");
    }
  };

  const handleCopySkill = async (skill: MatchedSkillItem) => {
    setLoadingSlug(skill.slug);
    try {
      const res = await safeJsonFetch<{ skill?: MarketplaceSkillDetail }>(
        `/api/skills/discover?slug=${encodeURIComponent(skill.slug)}`
      );
      if (res.ok && res.data?.skill?.skillMdContent) {
        await copyItem(`s-${skill.slug}`, res.data.skill.skillMdContent, `${skill.name} SKILL.md`);
      } else {
        onToast("Could not load full SKILL.md.", "error");
      }
    } finally {
      setLoadingSlug(null);
    }
  };

  return (
    <div className="rounded-2xl border border-[#EA580C]/55 bg-[linear-gradient(110deg,rgba(234,88,12,0.12)_0%,rgba(14,18,22,0.98)_48%,rgba(14,18,22,1)_100%)] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5">
        <button
          type="button"
          onClick={() => {
            if (!open && !match) {
              void handleFind();
            } else {
              setOpen((prev) => !prev);
            }
          }}
          className="flex items-center gap-2.5 text-left cursor-pointer min-w-0 flex-1"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EA580C] text-white">
            <Sparkles className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-ink">
                Find Matching Skills &amp; Prompts
              </span>
              <span className="rounded-full bg-[#EA580C] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                New
              </span>
            </div>
            <p className="text-xs text-ink-secondary line-clamp-1">
              Get ready {outputType === "image" ? "image" : "video"} Skills + Prompts for this story—or generate a custom pair.
            </p>
          </div>
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            size="sm"
            variant="primary"
            disabled={loading}
            onClick={() => void handleFind()}
          >
            {loading ? (
              <SkillwickOrb state="working" size={20} color="#F3F5F7" />
            ) : (
              <Sparkles className="h-3.5 w-3.5" />
            )}
            {match ? "Refresh" : "Find Skill & Prompt"}
          </Button>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#EA580C]/40 bg-[#07090B]/70 text-ink hover:border-[#EA580C] cursor-pointer"
            aria-label={open ? "Collapse matcher" : "Expand matcher"}
          >
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform duration-150",
                open && "rotate-180"
              )}
            />
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-border-subtle"
          >
            <div className="p-4 sm:p-5 space-y-4 bg-[#07090B]/50">
              {loading && (
                <div className="flex items-center justify-center gap-3 py-6">
                  <SkillwickOrb state="working" size={20} color="#EA580C" />
                  <span className="text-xs text-ink-secondary">
                    Matching {outputType} skills &amp; prompts for your story...
                  </span>
                </div>
              )}

              {!loading && match && (
                <>
                  {/* Coverage Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge
                        variant={
                          match.coverage === "strong"
                            ? "success"
                            : match.coverage === "partial"
                              ? "warning"
                              : "default"
                        }
                      >
                        {match.coverage === "strong"
                          ? "Strong Match Found"
                          : match.coverage === "partial"
                            ? "Partial Match"
                            : "No Exact Match"}
                      </Badge>
                      <span className="text-xs text-ink-secondary">
                        {match.skills.length} skill{match.skills.length === 1 ? "" : "s"} &middot;{" "}
                        {match.prompts.length} prompt{match.prompts.length === 1 ? "" : "s"}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={generating}
                        onClick={() => void handleGenerate("instant")}
                      >
                        <FileCode2 className="h-3.5 w-3.5" />
                        Generate Custom Pair
                      </Button>
                      <Button
                        size="sm"
                        variant="primary"
                        disabled={generating}
                        onClick={() => void handleGenerate("ai")}
                      >
                        {generating ? (
                          <SkillwickOrb state="working" size={20} color="#F3F5F7" />
                        ) : (
                          <Wand2 className="h-3.5 w-3.5" />
                        )}
                        AI Generate Pair
                      </Button>
                    </div>
                  </div>

                  {/* Existing Matches Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Matched Skills */}
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                        <Boxes className="h-3.5 w-3.5 text-[#EA580C]" />
                        Best Matching Skills
                      </div>
                      {match.skills.length > 0 ? (
                        match.skills.map((skill) => (
                          <div
                            key={skill.slug}
                            className="rounded-xl border border-border-subtle bg-surface p-3.5 space-y-2"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <div className="text-xs font-semibold text-ink truncate">
                                  {skill.name}
                                </div>
                                <p className="text-[11px] text-ink-secondary line-clamp-2 mt-0.5">
                                  {skill.description}
                                </p>
                              </div>
                              <span className="rounded-md bg-elevated px-1.5 py-0.5 text-[10px] font-mono text-ink-secondary shrink-0">
                                {skill.score}%
                              </span>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                disabled={loadingSlug === skill.slug}
                                onClick={() => void handleCopySkill(skill)}
                                className="inline-flex items-center gap-1 rounded-lg border border-border-subtle bg-[#07090B] px-2.5 py-1 text-[11px] font-medium text-ink hover:border-[#EA580C]/60 cursor-pointer"
                              >
                                {copiedKey === `s-${skill.slug}` ? (
                                  <Check className="h-3 w-3 text-emerald-400" />
                                ) : (
                                  <Copy className="h-3 w-3" />
                                )}
                                Copy SKILL.md
                              </button>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="rounded-xl border border-dashed border-border-subtle p-3.5 text-xs text-ink-muted">
                          No close visual skill yet — click Generate Custom Pair above!
                        </p>
                      )}
                    </div>

                    {/* Matched Prompts */}
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                        <BookOpen className="h-3.5 w-3.5 text-[#FB923C]" />
                        Best Matching Prompts
                      </div>
                      {match.prompts.length > 0 ? (
                        match.prompts.map((item) => (
                          <div
                            key={item.prompt.id}
                            className="rounded-xl border border-border-subtle bg-surface p-3.5 space-y-2"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <div className="text-xs font-semibold text-ink truncate">
                                  {item.prompt.title}
                                </div>
                                <p className="text-[11px] text-ink-secondary line-clamp-2 mt-0.5">
                                  {item.prompt.summary}
                                </p>
                              </div>
                              <span className="rounded-md bg-elevated px-1.5 py-0.5 text-[10px] font-mono text-ink-secondary shrink-0">
                                {item.score}%
                              </span>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  void copyItem(
                                    `p-${item.prompt.id}`,
                                    item.prompt.prompt,
                                    item.prompt.title
                                  )
                                }
                                className="inline-flex items-center gap-1 rounded-lg border border-border-subtle bg-[#07090B] px-2.5 py-1 text-[11px] font-medium text-ink hover:border-[#EA580C]/60 cursor-pointer"
                              >
                                {copiedKey === `p-${item.prompt.id}` ? (
                                  <Check className="h-3 w-3 text-emerald-400" />
                                ) : (
                                  <Copy className="h-3 w-3" />
                                )}
                                Copy Prompt
                              </button>
                              {onUsePrompt && (
                                <button
                                  type="button"
                                  onClick={() => onUsePrompt(item.prompt.prompt, item.prompt.title)}
                                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#FB923C] hover:underline cursor-pointer"
                                >
                                  Improve with AI
                                </button>
                              )}
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="rounded-xl border border-dashed border-border-subtle p-3.5 text-xs text-ink-muted">
                          No close visual prompt yet — click Generate Custom Pair above!
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Generated Custom Skill + Prompt Pack inside Story -> Visuals */}
                  {generated && (
                    <div className="rounded-xl border border-[#EA580C]/40 bg-[#EA580C]/[0.07] p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant={generated.sourceMode === "ai" ? "success" : "warning"}>
                            {generated.sourceMode === "ai"
                              ? "AI Generated Pack"
                              : "Instant Blueprint"}
                          </Badge>
                          <span className="text-xs font-semibold text-ink">
                            {generated.skill.name}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            void copyItem(
                              "sb-pack",
                              `# SKILL.md\n${generated.skill.skillMd}\n\n---\n\n# PROMPT\n${generated.prompt.prompt}`,
                              "Custom Skill + Prompt pack"
                            )
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#EA580C] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#DC4F08] cursor-pointer"
                        >
                          {copiedKey === "sb-pack" ? (
                            <Check className="h-3 w-3" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                          Copy Both
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="rounded-lg border border-border-subtle bg-[#07090B] p-3 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold text-ink">
                              Custom Skill (Score {generated.skill.quality.overallScore}/100)
                            </span>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  downloadSkillMarkdownFile(
                                    generated.skill.name,
                                    generated.skill.skillMd
                                  )
                                }
                                className="inline-flex items-center gap-1 text-[11px] text-ink-secondary hover:text-ink cursor-pointer"
                              >
                                <FileCode2 className="h-3 w-3" />
                                .md
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  downloadSkillZipBundle({
                                    name: generated.skill.name,
                                    slug: generated.skill.slug,
                                    skillMd: generated.skill.skillMd,
                                  })
                                }
                                className="inline-flex items-center gap-1 text-[11px] text-ink-secondary hover:text-ink cursor-pointer"
                              >
                                <FileArchive className="h-3 w-3" />
                                .zip
                              </button>
                            </div>
                          </div>
                          <pre className="whitespace-pre-wrap font-mono text-[11px] text-ink-secondary max-h-36 overflow-y-auto leading-relaxed">
                            {generated.skill.skillMd}
                          </pre>
                        </div>

                        <div className="rounded-lg border border-border-subtle bg-[#07090B] p-3 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold text-ink">
                              Custom Prompt
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                void copyItem(
                                  "sb-gen-prompt",
                                  generated.prompt.prompt,
                                  "Custom prompt"
                                )
                              }
                              className="inline-flex items-center gap-1 text-[11px] text-[#FB923C] hover:underline cursor-pointer"
                            >
                              <Copy className="h-3 w-3" />
                              Copy
                            </button>
                          </div>
                          <pre className="whitespace-pre-wrap font-mono text-[11px] text-ink-secondary max-h-36 overflow-y-auto leading-relaxed">
                            {generated.prompt.prompt}
                          </pre>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-end">
                    <Link
                      href={`/finder?idea=${encodeURIComponent(buildQueryIdea().slice(0, 300))}&domain=story-visual&autostart=1`}
                      className={buttonVariants({ size: "sm", variant: "ghost" })}
                    >
                      Open full Idea Matcher
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
