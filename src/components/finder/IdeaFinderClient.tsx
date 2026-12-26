"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookmarkPlus,
  BookOpen,
  Boxes,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileArchive,
  FileCode2,
  FileText,
  Film,
  Layers,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Wand2,
  X,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { GooeyPills } from "@/components/motion/GooeyPills";
import { LiquidMetalButton } from "@/components/motion/LiquidMetalCta";
import { SkillwickBorderBeam } from "@/components/motion/SkillwickBorderBeam";
import { SkillwickBotAvatar } from "@/components/motion/SkillwickBotAvatar";
import { SkillwickOrb } from "@/components/motion/SkillwickOrbs";
import {
  downloadSkillMarkdownFile,
  downloadSkillZipBundle,
  SafeSkillMarkdownPreview,
} from "@/components/skills/SkillPreviewRenderer";
import { QualityScoreRing } from "@/components/skills/SkillQualityBadge";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonVariants } from "@/components/ui/Button";
import {
  EASE_SMOOTH,
  WindowDots,
} from "@/components/ui/MotionPrimitives";
import {
  TypewriterCycle,
  TypewriterSplitText,
} from "@/components/ui/TypewriterText";
import { TOTAL_SKILLS_LABEL } from "@/lib/constants/site-stats";
import {
  detectFinderDomain,
  FINDER_DOMAIN_BY_ID,
  FINDER_DOMAINS,
  FINDER_STARTER_CHIPS,
  getQuestionsForDomain,
} from "@/lib/finder/questions";
import { interpolatePromptVariables } from "@/lib/prompts/catalog";
import { CATEGORY_META_BY_ID, PROMPT_LIBRARY_LABEL } from "@/lib/prompts/config";
import { cn } from "@/lib/utils/cn";
import { copyTextToClipboard, downloadPromptFile } from "@/lib/utils/export";
import { parseSafeJsonResponse, safeJsonFetch } from "@/lib/utils/safe-fetch";
import type {
  FinderDomainId,
  FinderMatchResponse,
  GeneratedPackResponse,
  MatchedPromptItem,
  MatchedSkillItem,
} from "@/types/finder";
import type { MarketplaceSkillDetail } from "@/types/skill";

type StepId = "idea" | "questions" | "results";
type ResultsTab = "both" | "skills" | "prompts" | "generated";

const STORAGE_KEY = "skillwick:idea-finder:v1";

interface SavedFinderState {
  idea: string;
  domain: FinderDomainId;
  answers: Record<string, string>;
}

function readSavedState(): SavedFinderState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SavedFinderState;
  } catch {
    return null;
  }
}

export function IdeaFinderClient() {
  const searchParams = useSearchParams();
  const { user, toast } = useApp();

  const paramIdea = searchParams.get("idea") ?? "";
  const paramDomain = searchParams.get("domain") as FinderDomainId | null;
  const saved = useMemo(() => readSavedState(), []);

  const [step, setStep] = useState<StepId>("idea");
  const [idea, setIdea] = useState<string>(paramIdea || saved?.idea || "");
  const [domain, setDomain] = useState<FinderDomainId>(() => {
    if (paramDomain && paramDomain in FINDER_DOMAIN_BY_ID) return paramDomain;
    if (paramIdea) return detectFinderDomain(paramIdea);
    return saved?.domain ?? "general";
  });
  const [answers, setAnswers] = useState<Record<string, string>>(saved?.answers ?? {});

  const [matching, setMatching] = useState(false);
  const [matchResult, setMatchResult] = useState<FinderMatchResponse | null>(null);
  const [resultsTab, setResultsTab] = useState<ResultsTab>("both");

  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const [generatedPack, setGeneratedPack] = useState<GeneratedPackResponse | null>(null);
  const [editableCustomPrompt, setEditableCustomPrompt] = useState("");
  const [skillViewMode, setSkillViewMode] = useState<"preview" | "raw">("preview");
  const [savingSkill, setSavingSkill] = useState(false);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [promptVars, setPromptVars] = useState<Record<string, Record<string, string>>>({});
  const [expandedPromptId, setExpandedPromptId] = useState<string | null>(null);

  // Skill detail preview modal state
  const [previewSkill, setPreviewSkill] = useState<{
    summary: MatchedSkillItem;
    detail: MarketplaceSkillDetail | null;
    loading: boolean;
  } | null>(null);
  const [loadingSkillSlug, setLoadingSkillSlug] = useState<string | null>(null);

  // Persist user input across refreshes
  useEffect(() => {
    try {
      const payload: SavedFinderState = { idea, domain, answers };
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }
  }, [idea, domain, answers]);

  const activeQuestions = useMemo(
    () => getQuestionsForDomain(domain, idea),
    [domain, idea]
  );

  const markCopied = useCallback(
    async (key: string, text: string, label: string) => {
      const ok = await copyTextToClipboard(text);
      if (ok) {
        setCopiedKey(key);
        toast(`${label} copied!`, "success");
        window.setTimeout(() => {
          setCopiedKey((curr) => (curr === key ? null : curr));
        }, 1600);
      } else {
        toast("Could not access clipboard.", "error");
      }
    },
    [toast]
  );

  const runMatch = useCallback(
    async (
      targetIdea: string,
      targetDomain: FinderDomainId,
      targetAnswers: Record<string, string>
    ) => {
      setMatching(true);
      setGenError(null);
      try {
        const res = await fetch("/api/finder/match", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            idea: targetIdea.trim(),
            domain: targetDomain,
            answers: targetAnswers,
            limit: 6,
          }),
        });
        const parsed = await parseSafeJsonResponse<FinderMatchResponse>(res);
        if (!parsed.ok || !parsed.data) {
          toast(parsed.error ?? "Could not match right now.", "error");
          return;
        }
        setMatchResult(parsed.data);
        setResultsTab(
          parsed.data.coverage === "none" && generatedPack ? "generated" : "both"
        );
        setStep("results");
        if (typeof window !== "undefined") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      } catch {
        toast("Network error while searching Skillwick catalog.", "error");
      } finally {
        setMatching(false);
      }
    },
    [generatedPack, toast]
  );

  // Auto-advance when deep-linked with ?idea=...&autostart=1
  const autoStartedRef = useRef(false);
  useEffect(() => {
    if (autoStartedRef.current) return;
    const auto = searchParams.get("autostart");
    if (!paramIdea || auto !== "1") return;
    autoStartedRef.current = true;
    const detected =
      paramDomain && paramDomain in FINDER_DOMAIN_BY_ID
        ? paramDomain
        : detectFinderDomain(paramIdea);
    let cancelled = false;

    fetch("/api/finder/match", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        idea: paramIdea.trim(),
        domain: detected,
        answers: {},
        limit: 6,
      }),
    })
      .then((res) => parseSafeJsonResponse<FinderMatchResponse>(res))
      .then((parsed) => {
        if (cancelled) return;
        if (!parsed.ok || !parsed.data) {
          toast(parsed.error ?? "Could not match right now.", "error");
          return;
        }
        setMatchResult(parsed.data);
        setResultsTab("both");
        setStep("results");
      })
      .catch(() => {
        if (!cancelled) {
          toast("Network error while searching Skillwick catalog.", "error");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [paramDomain, paramIdea, searchParams, toast]);

  const handleAnalyzeIdea = () => {
    const trimmed = idea.trim();
    if (trimmed.length < 3) {
      toast("Please describe your idea or paste a short note first.", "error");
      return;
    }
    const detected = detectFinderDomain(trimmed);
    setDomain(detected);
    setAnswers({});
    setGeneratedPack(null);
    setGenError(null);
    setStep("questions");
  };

  const handleQuickSkipToMatch = () => {
    const trimmed = idea.trim();
    if (trimmed.length < 3) {
      toast("Please describe your idea first.", "error");
      return;
    }
    const detected = detectFinderDomain(trimmed);
    setDomain(detected);
    setGeneratedPack(null);
    void runMatch(trimmed, detected, {});
  };

  const handleGeneratePack = async (mode: "ai" | "instant") => {
    const trimmed = idea.trim();
    if (trimmed.length < 3) {
      toast("Please describe your idea first.", "error");
      return;
    }
    setGenerating(true);
    setGenError(null);

    try {
      const res = await fetch("/api/finder/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idea: trimmed,
          domain,
          answers,
          mode,
          needSkill: matchResult ? matchResult.missing !== "prompt" : true,
          needPrompt: matchResult ? matchResult.missing !== "skill" : true,
          outputType:
            answers.visualOutput === "image" || answers.visualOutput === "video" || answers.visualOutput === "both"
              ? answers.visualOutput
              : undefined,
        }),
      });
      const parsed = await parseSafeJsonResponse<GeneratedPackResponse>(res);
      if (!parsed.ok || !parsed.data) {
        setGenError(
          parsed.error ??
            "Live AI is unavailable right now. Click Instant Blueprint below for an immediate tailored Skill + Prompt."
        );
        return;
      }
      setGeneratedPack(parsed.data);
      setEditableCustomPrompt(parsed.data.prompt.prompt);
      setResultsTab("generated");
      toast(
        parsed.data.sourceMode === "ai"
          ? "Custom Skill + Prompt generated by AI!"
          : "Custom Instant Blueprint ready!",
        "success"
      );
    } catch {
      setGenError(
        "Could not connect to generator. Click Instant Blueprint below to build it instantly."
      );
    } finally {
      setGenerating(false);
    }
  };

  const fetchSkillDetail = useCallback(
    async (slug: string): Promise<MarketplaceSkillDetail | null> => {
      try {
        const res = await safeJsonFetch<{ skill?: MarketplaceSkillDetail }>(
          `/api/skills/discover?slug=${encodeURIComponent(slug)}`
        );
        if (!res.ok || !res.data?.skill) {
          toast("Could not load full SKILL.md content.", "error");
          return null;
        }
        return res.data.skill;
      } catch {
        toast("Network error loading skill content.", "error");
        return null;
      }
    },
    [toast]
  );

  const handlePreviewSkill = async (skill: MatchedSkillItem) => {
    setPreviewSkill({ summary: skill, detail: null, loading: true });
    const detail = await fetchSkillDetail(skill.slug);
    setPreviewSkill({ summary: skill, detail, loading: false });
  };

  const handleCopySkill = async (skill: MatchedSkillItem) => {
    setLoadingSkillSlug(skill.slug);
    const detail = await fetchSkillDetail(skill.slug);
    setLoadingSkillSlug(null);
    if (detail?.skillMdContent) {
      await markCopied(`skill-${skill.slug}`, detail.skillMdContent, `${skill.name} SKILL.md`);
    }
  };

  const handleDownloadSkill = async (skill: MatchedSkillItem, asZip: boolean) => {
    setLoadingSkillSlug(skill.slug);
    const detail = await fetchSkillDetail(skill.slug);
    setLoadingSkillSlug(null);
    if (!detail?.skillMdContent) return;
    if (asZip) {
      downloadSkillZipBundle({
        name: detail.name,
        slug: detail.slug,
        skillMd: detail.skillMdContent,
        originalUrl: detail.sourceUrl,
        originalLicense: detail.license,
      });
    } else {
      downloadSkillMarkdownFile(detail.name, detail.skillMdContent);
    }
    toast(`Downloaded ${skill.name}.`, "success");
  };

  const handleSaveGeneratedSkill = async () => {
    if (!generatedPack) return;
    if (!user) {
      toast("Sign in to save custom skills to your Skillwick library.", "info");
      return;
    }
    setSavingSkill(true);
    try {
      const s = generatedPack.skill;
      const res = await fetch("/api/skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: s.name,
          slug: s.slug,
          description: s.description,
          category: s.category,
          target_agent: s.targetAgent,
          supported_agents: s.supportedAgents,
          tags: s.tags,
          origin_type: "generated",
          skill_md: s.skillMd,
          supporting_files: s.supportingFiles,
          structured_sections: s.sections,
          quality_score: s.quality.overallScore,
          safety_warnings: s.safetyWarnings,
          change_note: "Generated via Skillwick Idea Matcher",
        }),
      });
      const parsed = await parseSafeJsonResponse<{ skill?: { id?: string } }>(res);
      if (!parsed.ok) {
        toast(parsed.error ?? "Failed to save skill.", "error");
        return;
      }
      toast(`Saved "${s.name}" to My Skills!`, "success");
    } catch {
      toast("Could not save skill right now.", "error");
    } finally {
      setSavingSkill(false);
    }
  };

  const handleStartOver = () => {
    setIdea("");
    setAnswers({});
    setMatchResult(null);
    setGeneratedPack(null);
    setGenError(null);
    setEditableCustomPrompt("");
    setStep("idea");
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const resolvePromptText = (item: MatchedPromptItem): string => {
    const vars = promptVars[item.prompt.id] ?? {};
    const defaults: Record<string, string> = {};
    for (const v of item.prompt.variables) {
      if (v.defaultValue) defaults[v.key] = v.defaultValue;
    }
    return interpolatePromptVariables(item.prompt.prompt, vars, defaults);
  };

  const handleCopyFullPack = () => {
    if (!generatedPack) return;
    const bundle = [
      `# SKILLWICK CUSTOM PACK: ${generatedPack.skill.name}`,
      "",
      `## PART 1: AGENT SKILL (SKILL.md)`,
      generatedPack.skill.skillMd.trim(),
      "",
      `---`,
      "",
      `## PART 2: TAILORED PROMPT — ${generatedPack.prompt.title}`,
      editableCustomPrompt.trim(),
    ].join("\n");
    void markCopied("full-pack", bundle, "Complete Skill + Prompt pack");
  };

  const activeDomainMeta = FINDER_DOMAIN_BY_ID[domain];

  const renderSkillCard = (skill: MatchedSkillItem) => (
    <article
      key={skill.slug}
      className="flex flex-col justify-between gap-4 rounded-2xl border border-border-subtle bg-surface p-5 hover:border-border-strong transition-colors"
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant={skill.score >= 60 ? "success" : "default"}>
              {skill.score}% match
            </Badge>
            <span className="rounded-md border border-border-subtle bg-[#07090B] px-2 py-0.5 text-[11px] font-medium text-ink-secondary">
              {skill.category}
            </span>
          </div>
          {skill.isCurated && (
            <span className="rounded-full bg-[#EA580C]/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#FB923C] shrink-0">
              Curated
            </span>
          )}
        </div>

        <div className="space-y-1">
          <h4 className="text-base font-semibold text-ink leading-snug">
            {skill.name}
          </h4>
          <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed line-clamp-3">
            {skill.description}
          </p>
        </div>

        {skill.matchReasons.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {skill.matchReasons.map((reason) => (
              <span
                key={reason}
                className="rounded-md bg-elevated px-2 py-0.5 text-[11px] text-ink-secondary"
              >
                {reason}
              </span>
            ))}
          </div>
        )}

        {skill.platforms.length > 0 && (
          <p className="text-[11px] text-ink-muted">
            Works with: {skill.platforms.slice(0, 4).join(", ")}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-border-subtle/70">
        <Button
          size="sm"
          variant="primary"
          onClick={() => void handlePreviewSkill(skill)}
        >
          <Eye className="h-3.5 w-3.5" />
          Preview
        </Button>
        <Button
          size="sm"
          variant="outline"
          disabled={loadingSkillSlug === skill.slug}
          onClick={() => void handleCopySkill(skill)}
        >
          {copiedKey === `skill-${skill.slug}` ? (
            <Check className="h-3.5 w-3.5" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          {copiedKey === `skill-${skill.slug}` ? "Copied" : "Copy .md"}
        </Button>
        <Button
          size="sm"
          variant="ghost"
          disabled={loadingSkillSlug === skill.slug}
          onClick={() => void handleDownloadSkill(skill, false)}
          title="Download SKILL.md"
        >
          <Download className="h-3.5 w-3.5" />
          .md
        </Button>
        <Button
          size="sm"
          variant="ghost"
          disabled={loadingSkillSlug === skill.slug}
          onClick={() => void handleDownloadSkill(skill, true)}
          title="Download .zip bundle"
        >
          <FileArchive className="h-3.5 w-3.5" />
          .zip
        </Button>
      </div>
    </article>
  );

  const renderPromptCard = (item: MatchedPromptItem) => {
    const p = item.prompt;
    const catMeta = CATEGORY_META_BY_ID[p.category];
    const expanded = expandedPromptId === p.id;
    const resolved = resolvePromptText(item);

    return (
      <article
        key={p.id}
        className="flex flex-col justify-between gap-4 rounded-2xl border border-border-subtle bg-surface p-5 hover:border-border-strong transition-colors"
      >
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <Badge variant={item.score >= 60 ? "success" : "default"}>
                {item.score}% match
              </Badge>
              <span className="rounded-md border border-border-subtle bg-[#07090B] px-2 py-0.5 text-[11px] font-medium text-ink-secondary">
                {catMeta?.shortLabel ?? p.category}
              </span>
            </div>
            {p.source === "skillwick" && (
              <span className="rounded-full bg-[#EA580C]/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#FB923C] shrink-0">
                Flagship
              </span>
            )}
          </div>

          <div className="space-y-1">
            <h4 className="text-base font-semibold text-ink leading-snug">
              {p.title}
            </h4>
            <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
              {p.summary}
            </p>
          </div>

          {item.matchReasons.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {item.matchReasons.map((r) => (
                <span
                  key={r}
                  className="rounded-md bg-elevated px-2 py-0.5 text-[11px] text-ink-secondary"
                >
                  {r}
                </span>
              ))}
            </div>
          )}

          {expanded && (
            <div className="space-y-3 rounded-xl border border-border-subtle bg-[#07090B] p-3.5">
              {p.variables.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pb-2.5 border-b border-border-subtle">
                  {p.variables.map((v) => (
                    <label key={v.key} className="space-y-1 text-xs">
                      <span className="block font-medium text-ink-secondary">
                        {v.label}
                      </span>
                      <input
                        type="text"
                        value={promptVars[p.id]?.[v.key] ?? ""}
                        onChange={(e) =>
                          setPromptVars((prev) => ({
                            ...prev,
                            [p.id]: {
                              ...(prev[p.id] ?? {}),
                              [v.key]: e.target.value,
                            },
                          }))
                        }
                        placeholder={v.placeholder || v.defaultValue || v.key}
                        className="h-9 w-full rounded-lg border border-border-subtle bg-surface px-2.5 text-xs text-ink placeholder:text-ink-muted focus:border-[#EA580C]/70 focus:outline-none"
                      />
                    </label>
                  ))}
                </div>
              )}
              <pre className="whitespace-pre-wrap font-mono text-xs text-ink leading-relaxed max-h-60 overflow-y-auto">
                {resolved}
              </pre>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-border-subtle/70">
          <Button
            size="sm"
            variant="primary"
            onClick={() => void markCopied(`prompt-${p.id}`, resolved, p.title)}
          >
            {copiedKey === `prompt-${p.id}` ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            {copiedKey === `prompt-${p.id}` ? "Copied" : "Copy"}
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setExpandedPromptId(expanded ? null : p.id)}
          >
            <Eye className="h-3.5 w-3.5" />
            {expanded ? "Hide" : p.variables.length > 0 ? "Fill & View" : "View"}
          </Button>
          <Link
            href={`/studio?view=prompts&prompt=${encodeURIComponent(p.slug)}`}
            className={buttonVariants({ size: "sm", variant: "ghost" })}
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Library
          </Link>
          <Link
            href={`/studio?idea=${encodeURIComponent(resolved.slice(0, 600))}`}
            className={buttonVariants({ size: "sm", variant: "ghost" })}
          >
            <Wand2 className="h-3.5 w-3.5" />
            Enhance
          </Link>
        </div>
      </article>
    );
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 flex-1 flex flex-col gap-6">
      {/* Page Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5 min-w-0">
          <div className="inline-flex max-w-full items-center gap-1.5 whitespace-nowrap rounded-lg border border-border-subtle bg-[#0a0d0b] px-2.5 py-1 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-ink-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C] shrink-0" />
            <span className="shrink-0">Idea Matcher &middot;</span>
            <TypewriterCycle
              phrases={[
                `${TOTAL_SKILLS_LABEL} Skills Scanned`,
                `${PROMPT_LIBRARY_LABEL} Prompts Ranked`,
                "Adaptive Follow-up Q&A",
                "Auto-Generate Missing Packs",
              ]}
              className="text-[#EFF1F0]"
            />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            <TypewriterSplitText
              prefix="Find Your Best "
              highlight="Skill & Prompt"
              inline
              showUnderline
              charDelayMs={42}
              startDelayMs={120}
              typingKey="finder"
            />
          </h1>
          <p className="text-xs sm:text-sm text-ink-secondary max-w-2xl">
            Tell us your idea. We ask a few smart questions, match the best existing Skill and Prompt from Skillwick—or generate a brand-new pair if nothing fits closely.
          </p>
        </div>

        {(step !== "idea" || idea.trim()) && (
          <Button variant="ghost" size="sm" onClick={handleStartOver} className="self-start sm:self-auto">
            <RotateCcw className="h-3.5 w-3.5" />
            Start Over
          </Button>
        )}
      </div>

      {/* Stepper Indicator */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        {[
          { id: "idea" as const, num: 1, label: "Describe Idea" },
          { id: "questions" as const, num: 2, label: "Quick Questions" },
          { id: "results" as const, num: 3, label: "Matched & Generated" },
        ].map((item, idx) => {
          const active = step === item.id;
          const completed =
            (item.id === "idea" && step !== "idea") ||
            (item.id === "questions" && step === "results");
          return (
            <React.Fragment key={item.id}>
              <button
                type="button"
                disabled={item.id === "results" && !matchResult}
                onClick={() => {
                  if (item.id === "idea") setStep("idea");
                  if (item.id === "questions" && idea.trim().length >= 3) {
                    setStep("questions");
                  }
                  if (item.id === "results" && matchResult) setStep("results");
                }}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-medium transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed",
                  active
                    ? "border-[#EA580C] bg-[#EA580C]/15 text-ink"
                    : completed
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                      : "border-border-subtle bg-surface text-ink-muted"
                )}
              >
                <span
                  className={cn(
                    "flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold",
                    active
                      ? "bg-[#EA580C] text-white"
                      : completed
                        ? "bg-emerald-500 text-black"
                        : "bg-elevated text-ink-secondary"
                  )}
                >
                  {completed ? <Check className="h-3 w-3" /> : item.num}
                </span>
                {item.label}
              </button>
              {idx < 2 && <span className="h-px w-4 bg-border-strong hidden sm:inline-block" />}
            </React.Fragment>
          );
        })}
      </div>

      {/* Main Step Content */}
      <AnimatePresence mode="wait">
        {/* STEP 1: IDEA INPUT */}
        {step === "idea" && (
          <motion.section
            key="finder-step-idea"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: EASE_SMOOTH }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            <div className="lg:col-span-8">
              <SkillwickBorderBeam borderRadius={16}>
                <div className="rounded-2xl border border-border-strong bg-surface overflow-hidden">
                  <div className="flex items-center justify-between border-b border-border-subtle bg-[#07090B] px-4 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <WindowDots />
                      <span className="text-xs font-medium text-ink">
                        Step 1 &mdash; What are you trying to build, write, or create?
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-ink-muted">
                      {idea.length}/2000
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 space-y-5">
                    <textarea
                      rows={5}
                      maxLength={2000}
                      value={idea}
                      onChange={(e) => setIdea(e.target.value)}
                      onKeyDown={(e) => {
                        if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                          e.preventDefault();
                          handleAnalyzeIdea();
                        }
                      }}
                      placeholder="Example: I want to build a modern website for my design studio with smooth animations... OR Turn my short sci-fi story into a 60-second video... OR Build a secure Stripe webhook API..."
                      className="w-full rounded-xl border border-border-subtle bg-[#07090B] p-4 text-sm sm:text-base text-ink placeholder:text-ink-muted focus:border-[#EA580C]/70 focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20 leading-relaxed resize-y"
                    />

                    {/* Starter Chips */}
                    <div className="space-y-2">
                      <span className="block text-[11px] font-mono uppercase tracking-wider text-ink-muted">
                        Quick Starters
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {FINDER_STARTER_CHIPS.map((chip) => (
                          <button
                            key={chip.label}
                            type="button"
                            onClick={() => {
                              setIdea(chip.idea);
                              setDomain(chip.domain);
                            }}
                            className="rounded-lg border border-border-subtle bg-[#07090B] px-3 py-1.5 text-xs font-medium text-ink-secondary hover:border-[#EA580C]/60 hover:text-ink transition-colors cursor-pointer"
                          >
                            {chip.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                      <LiquidMetalButton borderRadius={12} className="sm:flex-1">
                        <Button
                          size="lg"
                          className="w-full"
                          onClick={handleAnalyzeIdea}
                          disabled={matching}
                        >
                          <Sparkles className="h-4 w-4" />
                          Analyze Idea &amp; Ask Questions
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </LiquidMetalButton>

                      <Button
                        size="lg"
                        variant="outline"
                        disabled={matching}
                        onClick={handleQuickSkipToMatch}
                      >
                        {matching ? (
                          <SkillwickOrb state="working" size={20} color="#EA580C" />
                        ) : (
                          <Boxes className="h-4 w-4" />
                        )}
                        Match Now
                      </Button>
                    </div>
                  </div>
                </div>
              </SkillwickBorderBeam>
            </div>

            {/* Right helper card */}
            <aside className="lg:col-span-4 rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6 space-y-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-subtle bg-[#07090B] shrink-0">
                  <SkillwickBotAvatar
                    type="clover"
                    color="#EA580C"
                    size={30}
                    state="default"
                    glasses="round"
                    label="Idea matcher assistant"
                  />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-ink">
                    How Smart Matching works
                  </h2>
                  <p className="text-xs text-ink-muted">No guesswork, no dead ends</p>
                </div>
              </div>

              <ol className="space-y-3.5 text-xs sm:text-sm text-ink-secondary">
                <li className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EA580C]/18 text-[11px] font-bold text-[#FB923C] mt-0.5">
                    1
                  </span>
                  <span>
                    <strong className="text-ink">Paste any idea or info.</strong> We detect whether it&apos;s a website, story-to-visual, backend API, agent, marketing plan, or niche task.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EA580C]/18 text-[11px] font-bold text-[#FB923C] mt-0.5">
                    2
                  </span>
                  <span>
                    <strong className="text-ink">Answer smart follow-ups.</strong> Like &ldquo;what type of website?&rdquo; or &ldquo;video vs image style?&rdquo; so matches are pinpoint accurate.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EA580C]/18 text-[11px] font-bold text-[#FB923C] mt-0.5">
                    3
                  </span>
                  <span>
                    <strong className="text-ink">Use existing or auto-generate.</strong> If Skillwick already has it, copy it right away. If not, generate a custom <code className="font-mono text-ink">SKILL.md</code> + Prompt pack in one click.
                  </span>
                </li>
              </ol>

              <div className="rounded-xl border border-border-subtle bg-[#07090B] p-3.5 text-xs text-ink-secondary">
                <strong className="text-ink">Want visuals directly?</strong>{" "}
                <Link
                  href="/studio?view=storyboard"
                  className="text-[#FB923C] hover:underline font-medium"
                >
                  Open Story → Visuals
                </Link>{" "}
                — it also has built-in Skill &amp; Prompt matching!
              </div>
            </aside>
          </motion.section>
        )}

        {/* STEP 2: ADAPTIVE FOLLOW-UP QUESTIONS */}
        {step === "questions" && (
          <motion.section
            key="finder-step-questions"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: EASE_SMOOTH }}
            className="max-w-4xl space-y-5"
          >
            <div className="rounded-2xl border border-border-strong bg-surface overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-[#07090B] px-5 py-3">
                <div className="flex items-center gap-2.5">
                  <WindowDots />
                  <span className="text-xs font-medium text-ink">
                    Step 2 &mdash; Quick questions to tailor your Skill &amp; Prompt
                  </span>
                </div>
                <span className="rounded-full border border-[#EA580C]/40 bg-[#EA580C]/12 px-2.5 py-0.5 text-[11px] font-medium text-[#FB923C]">
                  Detected: {activeDomainMeta.label}
                </span>
              </div>

              <div className="p-5 sm:p-6 space-y-6">
                {/* Summary of user's idea + domain override */}
                <div className="rounded-xl border border-border-subtle bg-[#07090B] p-4 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-0.5 min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                        Your Idea
                      </span>
                      <p className="text-sm text-ink leading-relaxed">{idea}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep("idea")}
                      className="text-xs font-medium text-[#FB923C] hover:underline cursor-pointer shrink-0"
                    >
                      Edit idea
                    </button>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-border-subtle/70">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                      Category (switch if needed)
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {FINDER_DOMAINS.map((d) => (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => {
                            setDomain(d.id);
                            setAnswers({});
                          }}
                          className={cn(
                            "rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                            domain === d.id
                              ? "border-[#EA580C] bg-[#EA580C]/18 text-ink"
                              : "border-border-subtle bg-surface text-ink-muted hover:text-ink"
                          )}
                        >
                          {d.shortLabel}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Adaptive Questions */}
                <div className="space-y-6">
                  {activeQuestions.map((q, idx) => (
                    <div key={q.id} className="space-y-2.5">
                      <div className="space-y-0.5">
                        <h3 className="text-sm font-semibold text-ink flex items-center gap-2">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#EA580C]/20 text-[11px] font-bold text-[#FB923C]">
                            {idx + 1}
                          </span>
                          {q.label}
                        </h3>
                        {q.helper && (
                          <p className="text-xs text-ink-muted pl-7">{q.helper}</p>
                        )}
                      </div>

                      {q.type === "single" && q.options && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pl-0 sm:pl-7">
                          {q.options.map((opt) => {
                            const selected = answers[q.id] === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() =>
                                  setAnswers((prev) => ({
                                    ...prev,
                                    [q.id]: selected ? "" : opt.id,
                                  }))
                                }
                                className={cn(
                                  "flex flex-col items-start gap-0.5 rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer",
                                  selected
                                    ? "border-[#EA580C] bg-[#EA580C]/15 text-ink"
                                    : "border-border-subtle bg-[#07090B] text-ink-secondary hover:border-border-strong hover:text-ink"
                                )}
                              >
                                <span className="text-xs sm:text-sm font-medium text-ink">
                                  {opt.label}
                                </span>
                                {opt.hint && (
                                  <span className="text-[11px] text-ink-muted">
                                    {opt.hint}
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {q.type === "text" && (
                        <div className="pl-0 sm:pl-7">
                          <input
                            type="text"
                            maxLength={400}
                            value={answers[q.id] ?? ""}
                            onChange={(e) =>
                              setAnswers((prev) => ({
                                ...prev,
                                [q.id]: e.target.value,
                              }))
                            }
                            placeholder={q.placeholder}
                            className="h-11 w-full rounded-xl border border-border-subtle bg-[#07090B] px-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-[#EA580C]/70 focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20"
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border-subtle">
                  <Button variant="ghost" onClick={() => setStep("idea")}>
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </Button>
                  <LiquidMetalButton borderRadius={12}>
                    <Button
                      size="lg"
                      disabled={matching}
                      onClick={() => void runMatch(idea, domain, answers)}
                    >
                      {matching ? (
                        <SkillwickOrb state="working" size={20} color="#F3F5F7" />
                      ) : (
                        <Sparkles className="h-4 w-4" />
                      )}
                      Find Best Skill &amp; Prompt
                    </Button>
                  </LiquidMetalButton>
                </div>
              </div>
            </div>
          </motion.section>
        )}

        {/* STEP 3: RESULTS + AUTO-GENERATE */}
        {step === "results" && matchResult && (
          <motion.section
            key="finder-step-results"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: EASE_SMOOTH }}
            className="space-y-5"
          >
            {/* Coverage Summary Banner */}
            <SkillwickBorderBeam borderRadius={16} energized={generating}>
              <div
                className={cn(
                  "rounded-2xl border p-5 sm:p-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between",
                  matchResult.coverage === "strong"
                    ? "border-emerald-500/35 bg-emerald-500/[0.06]"
                    : matchResult.coverage === "partial"
                      ? "border-amber-500/35 bg-amber-500/[0.06]"
                      : "border-[#EA580C]/45 bg-[#EA580C]/[0.08]"
                )}
              >
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      variant={
                        matchResult.coverage === "strong"
                          ? "success"
                          : matchResult.coverage === "partial"
                            ? "warning"
                            : "default"
                      }
                    >
                      {matchResult.coverage === "strong" ? (
                        <>
                          <CheckCircle2 className="h-3 w-3 mr-1" />
                          Strong Library Match
                        </>
                      ) : matchResult.coverage === "partial" ? (
                        "Partial Match — Gap Detected"
                      ) : (
                        "No Exact Match — Generate Custom Pack"
                      )}
                    </Badge>
                    <span className="text-xs font-mono text-ink-muted">
                      Scanned {matchResult.catalogStats.totalSkillsScanned.toLocaleString()} skills &amp;{" "}
                      {matchResult.catalogStats.totalPromptsScanned.toLocaleString()} prompts
                    </span>
                  </div>
                  <p className="text-sm text-ink leading-relaxed">
                    {matchResult.coverageSummary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setStep("questions")}
                  >
                    Edit Answers
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={generating}
                    onClick={() => void handleGeneratePack("instant")}
                  >
                    <FileCode2 className="h-3.5 w-3.5" />
                    Instant Blueprint
                  </Button>
                  <Button
                    size="sm"
                    variant="primary"
                    disabled={generating}
                    onClick={() => void handleGeneratePack("ai")}
                  >
                    {generating ? (
                      <SkillwickOrb state="working" size={20} color="#F3F5F7" />
                    ) : (
                      <Wand2 className="h-3.5 w-3.5" />
                    )}
                    {generatedPack ? "Regenerate with AI" : "Generate Custom with AI"}
                  </Button>
                </div>
              </div>
            </SkillwickBorderBeam>

            {genError && !generating && (
              <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-amber-200">{genError}</p>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => void handleGeneratePack("instant")}
                >
                  Use Instant Blueprint
                </Button>
              </div>
            )}

            {/* Results View Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <GooeyPills<ResultsTab>
                items={[
                  {
                    id: "both",
                    label: (
                      <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                        <Layers className="h-3.5 w-3.5" />
                        Both ({matchResult.skills.length + matchResult.prompts.length})
                      </span>
                    ),
                  },
                  {
                    id: "skills",
                    label: (
                      <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                        <Boxes className="h-3.5 w-3.5" />
                        Skills ({matchResult.skills.length})
                      </span>
                    ),
                  },
                  {
                    id: "prompts",
                    label: (
                      <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                        <BookOpen className="h-3.5 w-3.5" />
                        Prompts ({matchResult.prompts.length})
                      </span>
                    ),
                  },
                  ...(generatedPack
                    ? [
                        {
                          id: "generated" as const,
                          label: (
                            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                              <Sparkles className="h-3.5 w-3.5" />
                              Custom Pack
                            </span>
                          ),
                        },
                      ]
                    : []),
                ]}
                activeId={resultsTab}
                onSelect={setResultsTab}
                fill="#EA580C"
                radius={9}
                className="rounded-xl border border-border-subtle bg-surface p-1 max-w-full overflow-x-auto"
                itemsClassName="flex items-center gap-1"
                buttonClassName="rounded-[9px] px-3 py-2 text-xs sm:text-sm font-medium"
              />

              {domain === "story-visual" && (
                <Link
                  href="/studio?view=storyboard"
                  className={buttonVariants({ size: "sm", variant: "outline" })}
                >
                  <Film className="h-3.5 w-3.5 text-[#FB923C]" />
                  Open Story → Visuals
                </Link>
              )}
            </div>

            {/* Generating indicator */}
            {generating && (
              <div className="rounded-2xl border border-border-subtle bg-surface p-10 flex flex-col items-center text-center gap-3">
                <SkillwickOrb state="composing" size={64} color="#EA580C" />
                <p className="text-sm font-semibold text-ink">
                  Generating your tailored Skill + Prompt pack...
                </p>
                <p className="text-xs text-ink-secondary">
                  Building reusable SKILL.md rules and a copy-ready prompt matched to your answers.
                </p>
              </div>
            )}

            {/* BOTH TAB */}
            {!generating && resultsTab === "both" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-semibold text-ink flex items-center gap-2">
                      <Boxes className="h-4 w-4 text-[#EA580C]" />
                      Matching Skills in Skillwick
                    </h2>
                    <span className="text-xs text-ink-muted">
                      Top {matchResult.skills.length}
                    </span>
                  </div>
                  {matchResult.skills.length > 0 ? (
                    <div className="space-y-3.5">
                      {matchResult.skills.map(renderSkillCard)}
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-dashed border-border-strong bg-surface p-6 text-center space-y-3">
                      <p className="text-sm text-ink-secondary">
                        No close existing Skill found for this exact idea.
                      </p>
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => void handleGeneratePack("instant")}
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        Generate Custom Skill + Prompt
                      </Button>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-semibold text-ink flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-[#FB923C]" />
                      Matching Prompts in Skillwick
                    </h2>
                    <span className="text-xs text-ink-muted">
                      Top {matchResult.prompts.length}
                    </span>
                  </div>
                  {matchResult.prompts.length > 0 ? (
                    <div className="space-y-3.5">
                      {matchResult.prompts.map(renderPromptCard)}
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-dashed border-border-strong bg-surface p-6 text-center space-y-3">
                      <p className="text-sm text-ink-secondary">
                        No close existing Prompt found for this exact idea.
                      </p>
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => void handleGeneratePack("instant")}
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        Generate Custom Skill + Prompt
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* SKILLS ONLY TAB */}
            {!generating && resultsTab === "skills" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {matchResult.skills.map(renderSkillCard)}
              </div>
            )}

            {/* PROMPTS ONLY TAB */}
            {!generating && resultsTab === "prompts" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {matchResult.prompts.map(renderPromptCard)}
              </div>
            )}

            {/* GENERATED CUSTOM PACK TAB */}
            {!generating && resultsTab === "generated" && generatedPack && (
              <div className="space-y-5">
                <div className="rounded-2xl border border-[#EA580C]/35 bg-surface p-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant={generatedPack.sourceMode === "ai" ? "success" : "warning"}>
                        {generatedPack.sourceMode === "ai"
                          ? "AI Generated"
                          : "Instant Blueprint"}
                      </Badge>
                      <span className="text-xs text-ink-muted">
                        Target: {generatedPack.skill.targetAgent}
                      </span>
                    </div>
                    <p className="text-sm text-ink">{generatedPack.rationale}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => void handleGeneratePack("ai")}
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      Refine with AI
                    </Button>
                    <Button size="sm" variant="primary" onClick={handleCopyFullPack}>
                      {copiedKey === "full-pack" ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copiedKey === "full-pack" ? "Copied Pack!" : "Copy Both (Skill + Prompt)"}
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                  {/* Custom Skill Card */}
                  <div className="rounded-2xl border border-border-strong bg-surface overflow-hidden">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-[#07090B] px-4 py-3">
                      <div className="flex items-center gap-2 min-w-0">
                        <Boxes className="h-4 w-4 text-[#EA580C] shrink-0" />
                        <span className="text-xs font-semibold text-ink truncate">
                          Custom Skill: {generatedPack.skill.name}
                        </span>
                      </div>
                      <QualityScoreRing score={generatedPack.skill.quality.overallScore} size="sm" />
                    </div>

                    <div className="p-5 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1 rounded-lg border border-border-subtle bg-[#07090B] p-1">
                          <button
                            type="button"
                            onClick={() => setSkillViewMode("preview")}
                            className={cn(
                              "rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer",
                              skillViewMode === "preview"
                                ? "bg-elevated text-ink"
                                : "text-ink-muted hover:text-ink"
                            )}
                          >
                            Preview
                          </button>
                          <button
                            type="button"
                            onClick={() => setSkillViewMode("raw")}
                            className={cn(
                              "rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer",
                              skillViewMode === "raw"
                                ? "bg-elevated text-ink"
                                : "text-ink-muted hover:text-ink"
                            )}
                          >
                            SKILL.md
                          </button>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              void markCopied(
                                "gen-skill",
                                generatedPack.skill.skillMd,
                                "Custom SKILL.md"
                              )
                            }
                          >
                            {copiedKey === "gen-skill" ? (
                              <Check className="h-3.5 w-3.5" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                            Copy
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() =>
                              downloadSkillMarkdownFile(
                                generatedPack.skill.name,
                                generatedPack.skill.skillMd
                              )
                            }
                          >
                            <FileCode2 className="h-3.5 w-3.5" />
                            .md
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() =>
                              downloadSkillZipBundle({
                                name: generatedPack.skill.name,
                                slug: generatedPack.skill.slug,
                                skillMd: generatedPack.skill.skillMd,
                              })
                            }
                          >
                            <FileArchive className="h-3.5 w-3.5" />
                            .zip
                          </Button>
                        </div>
                      </div>

                      <div className="rounded-xl border border-border-subtle bg-[#07090B] p-4 max-h-[460px] overflow-y-auto">
                        {skillViewMode === "preview" ? (
                          <SafeSkillMarkdownPreview content={generatedPack.skill.skillMd} />
                        ) : (
                          <pre className="whitespace-pre-wrap font-mono text-xs text-ink leading-relaxed">
                            {generatedPack.skill.skillMd}
                          </pre>
                        )}
                      </div>

                      <Button
                        size="sm"
                        variant="outline"
                        className="w-full"
                        disabled={savingSkill}
                        onClick={() => void handleSaveGeneratedSkill()}
                      >
                        <BookmarkPlus className="h-4 w-4" />
                        {savingSkill ? "Saving..." : user ? "Save Skill to My Skills" : "Sign in to Save Skill"}
                      </Button>
                    </div>
                  </div>

                  {/* Custom Prompt Card */}
                  <div className="rounded-2xl border border-border-strong bg-surface overflow-hidden">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-[#07090B] px-4 py-3">
                      <div className="flex items-center gap-2 min-w-0">
                        <BookOpen className="h-4 w-4 text-[#FB923C] shrink-0" />
                        <span className="text-xs font-semibold text-ink truncate">
                          Custom Prompt: {generatedPack.prompt.title}
                        </span>
                      </div>
                      <span className="rounded-md border border-border-subtle bg-surface px-2 py-0.5 text-[10px] font-mono uppercase text-ink-secondary">
                        {generatedPack.prompt.targetPlatform}
                      </span>
                    </div>

                    <div className="p-5 space-y-4">
                      <p className="text-xs text-ink-secondary leading-relaxed">
                        {generatedPack.prompt.usageTip}
                      </p>

                      <textarea
                        rows={16}
                        value={editableCustomPrompt}
                        onChange={(e) => setEditableCustomPrompt(e.target.value)}
                        className="w-full rounded-xl border border-border-subtle bg-[#07090B] p-4 font-mono text-xs sm:text-sm text-ink leading-relaxed focus:border-[#EA580C]/70 focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20 resize-y"
                      />

                      <div className="flex flex-wrap items-center gap-2">
                        <Button
                          size="sm"
                          variant="primary"
                          onClick={() =>
                            void markCopied(
                              "gen-prompt",
                              editableCustomPrompt,
                              "Custom prompt"
                            )
                          }
                        >
                          {copiedKey === "gen-prompt" ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          {copiedKey === "gen-prompt" ? "Copied!" : "Copy Prompt"}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            downloadPromptFile({
                              title: generatedPack.prompt.title,
                              enhancedPrompt: editableCustomPrompt,
                              mode: domain,
                              platform: generatedPack.prompt.targetPlatform,
                              format: "md",
                            })
                          }
                        >
                          <FileCode2 className="h-3.5 w-3.5" />
                          .md
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            downloadPromptFile({
                              title: generatedPack.prompt.title,
                              enhancedPrompt: editableCustomPrompt,
                              mode: domain,
                              platform: generatedPack.prompt.targetPlatform,
                              format: "txt",
                            })
                          }
                        >
                          <FileText className="h-3.5 w-3.5" />
                          .txt
                        </Button>
                        <Link
                          href={`/studio?idea=${encodeURIComponent(editableCustomPrompt.slice(0, 600))}`}
                          className={buttonVariants({ size: "sm", variant: "ghost" })}
                        >
                          <Wand2 className="h-3.5 w-3.5" />
                          Open in Studio
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.section>
        )}
      </AnimatePresence>

      {/* Skill Preview Modal */}
      <AnimatePresence>
        {previewSkill && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setPreviewSkill(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2, ease: EASE_SMOOTH }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[85vh] w-full max-w-3xl flex-col rounded-2xl border border-border-strong bg-surface overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 border-b border-border-subtle bg-[#07090B] px-5 py-3.5">
                <div className="min-w-0">
                  <h3 className="text-base font-semibold text-ink truncate">
                    {previewSkill.summary.name}
                  </h3>
                  <p className="text-xs text-ink-muted truncate">
                    {previewSkill.summary.category} &middot; {previewSkill.summary.score}% match
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewSkill(null)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle text-ink-secondary hover:text-ink cursor-pointer"
                  aria-label="Close skill preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5">
                {previewSkill.loading ? (
                  <div className="flex flex-col items-center justify-center py-12 gap-3">
                    <SkillwickOrb state="working" size={64} color="#EA580C" />
                    <p className="text-xs text-ink-secondary">Loading SKILL.md...</p>
                  </div>
                ) : previewSkill.detail?.skillMdContent ? (
                  <SafeSkillMarkdownPreview content={previewSkill.detail.skillMdContent} />
                ) : (
                  <p className="text-sm text-ink-secondary">
                    {previewSkill.summary.description}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border-subtle bg-[#07090B] px-5 py-3">
                {previewSkill.detail?.skillMdContent && (
                  <>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        downloadSkillMarkdownFile(
                          previewSkill.detail!.name,
                          previewSkill.detail!.skillMdContent
                        )
                      }
                    >
                      <FileCode2 className="h-3.5 w-3.5" />
                      Download .md
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        downloadSkillZipBundle({
                          name: previewSkill.detail!.name,
                          slug: previewSkill.detail!.slug,
                          skillMd: previewSkill.detail!.skillMdContent,
                          originalUrl: previewSkill.detail!.sourceUrl,
                          originalLicense: previewSkill.detail!.license,
                        })
                      }
                    >
                      <FileArchive className="h-3.5 w-3.5" />
                      .zip
                    </Button>
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() =>
                        void markCopied(
                          `modal-skill-${previewSkill.summary.slug}`,
                          previewSkill.detail!.skillMdContent,
                          `${previewSkill.summary.name} SKILL.md`
                        )
                      }
                    >
                      <Copy className="h-3.5 w-3.5" />
                      Copy SKILL.md
                    </Button>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
