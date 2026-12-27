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
  const [showDomainSwitch, setShowDomainSwitch] = useState(false);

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
            limit: 3,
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
        limit: 3,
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

  const handleGeneratePack = async () => {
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
            "Live AI could not generate your pack right now. Please try Generate with AI again."
        );
        return;
      }
      setGeneratedPack(parsed.data);
      setEditableCustomPrompt(parsed.data.prompt.prompt);
      setResultsTab("generated");
      toast("Custom Skill + Prompt generated by AI!", "success");
    } catch {
      setGenError("Could not connect to AI generator. Please try again.");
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
            <Badge variant={skill.score >= 75 ? "success" : skill.score >= 50 ? "warning" : "default"}>
              {skill.score}% match
            </Badge>
            <span className="rounded-md border border-border-subtle bg-[#07090B] px-2 py-0.5 text-[11px] font-medium text-ink-secondary">
              {skill.category}
            </span>
          </div>
          {skill.isCurated && (
            <span className="rounded-full bg-[#EA580C]/15 border border-[#EA580C]/30 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#FDBA74] shrink-0">
              Curated
            </span>
          )}
        </div>

        {/* Visual Match Confidence Meter */}
        <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
          <div
            className={cn(
              "h-full rounded-full transition-all duration-500",
              skill.score >= 75
                ? "bg-gradient-to-r from-emerald-500 to-emerald-400"
                : skill.score >= 50
                  ? "bg-gradient-to-r from-[#EA580C] to-[#F59E0B]"
                  : "bg-ink-muted"
            )}
            style={{ width: `${Math.min(100, Math.max(8, skill.score))}%` }}
          />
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
          {copiedKey === `skill-${skill.slug}` ? "Copied" : "Copy"}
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
              <Badge variant={item.score >= 75 ? "success" : item.score >= 50 ? "warning" : "default"}>
                {item.score}% match
              </Badge>
              <span className="rounded-md border border-border-subtle bg-[#07090B] px-2 py-0.5 text-[11px] font-medium text-ink-secondary">
                {catMeta?.shortLabel ?? p.category}
              </span>
            </div>
            {p.source === "skillwick" && (
              <span className="rounded-full bg-[#EA580C]/15 border border-[#EA580C]/30 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#FDBA74] shrink-0">
                Flagship
              </span>
            )}
          </div>

          {/* Visual Match Confidence Meter */}
          <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-500",
                item.score >= 75
                  ? "bg-gradient-to-r from-emerald-500 to-emerald-400"
                  : item.score >= 50
                    ? "bg-gradient-to-r from-[#EA580C] to-[#F59E0B]"
                    : "bg-ink-muted"
              )}
              style={{ width: `${Math.min(100, Math.max(8, item.score))}%` }}
            />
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
    <div className="relative flex-1 w-full">
      {/* Subtle atmospheric glow behind header */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[340px] bg-[radial-gradient(ellipse_60%_55%_at_50%_0%,rgba(234,88,12,0.14),transparent_72%)]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-7 sm:px-6 sm:py-9 lg:px-8 flex flex-col gap-7">
        {/* Page Header — Editorial & Centered on desktop */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2 min-w-0">
            <div className="inline-flex max-w-full items-center gap-2 whitespace-nowrap rounded-full border border-[#EA580C]/35 bg-[#EA580C]/10 px-3 py-1 text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-wider text-[#FDBA74]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C] shrink-0" />
              <span className="shrink-0">Idea Matcher &middot;</span>
              <TypewriterCycle
                phrases={[
                  `${TOTAL_SKILLS_LABEL} Ready Skills`,
                  `${PROMPT_LIBRARY_LABEL} Ready Prompts`,
                  "Custom Skill + Prompt Packs",
                  "Built for Beginners",
                ]}
                className="text-[#F7F5F3]"
              />
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.028em] text-ink leading-[1.12]">
              <TypewriterSplitText
                prefix="Find Your Best "
                highlight="Skill & Prompt"
                highlightClassName="font-[family-name:var(--font-editorial)] italic font-normal text-[#F97316] tracking-normal"
                inline
                showUnderline
                charDelayMs={42}
                startDelayMs={120}
                typingKey="finder"
              />
            </h1>
            <p className="text-sm sm:text-[15px] text-ink-secondary max-w-2xl leading-relaxed">
              Describe what you&apos;re building in one sentence — get the top 3 Skills and Prompts, or generate a custom pair with AI.
            </p>
          </div>

          {(step !== "idea" || idea.trim()) && (
            <Button variant="outline" size="sm" onClick={handleStartOver} className="self-start sm:self-auto shrink-0">
              <RotateCcw className="h-3.5 w-3.5" />
              Start Over
            </Button>
          )}
        </div>

        {/* Connected Guided Stepper */}
        <div className="flex items-center gap-0 rounded-2xl border border-border-subtle bg-[#0B0E12]/90 p-1.5">
          {[
            { id: "idea" as const, num: 1, label: "Describe Idea", short: "Idea", sub: "One sentence" },
            { id: "questions" as const, num: 2, label: "Quick Questions", short: "Style", sub: "Tailor style" },
            { id: "results" as const, num: 3, label: "Best Matches", short: "Matches", sub: "Top 3 + AI" },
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
                    "flex-1 min-w-0 flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2.5 rounded-xl px-2 sm:px-3 py-2 text-left transition-all cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed",
                    active
                      ? "bg-[#EA580C]/16 border border-[#EA580C]/55 text-ink"
                      : completed
                        ? "border border-emerald-500/35 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/15"
                        : "border border-transparent text-ink-muted hover:text-ink-secondary"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-5 w-5 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded-full text-[10px] sm:text-[11px] font-bold",
                      active
                        ? "bg-[#EA580C] text-white"
                        : completed
                          ? "bg-emerald-500 text-black"
                          : "bg-elevated text-ink-secondary"
                    )}
                  >
                    {completed ? <Check className="h-3 w-3 sm:h-3.5 sm:w-3.5" /> : item.num}
                  </span>
                  <span className="min-w-0 leading-tight">
                    <span className="sm:hidden block text-[11px] font-semibold truncate">{item.short}</span>
                    <span className="hidden sm:block text-xs font-semibold truncate">{item.label}</span>
                    <span className="hidden sm:block text-[10px] text-ink-muted truncate">{item.sub}</span>
                  </span>
                </button>
                {idx < 2 && (
                  <span
                    className={cn(
                      "mx-1 h-px w-2 sm:w-6 shrink-0 transition-colors",
                      (idx === 0 && step !== "idea") || (idx === 1 && step === "results")
                        ? "bg-emerald-500/60"
                        : "bg-border-strong"
                    )}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

      {/* Main Step Content */}
      <AnimatePresence mode="wait">
        {/* STEP 1: PREMIUM IDEA COMPOSER */}
        {step === "idea" && (
          <motion.section
            key="finder-step-idea"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: EASE_SMOOTH }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          >
            <div className="lg:col-span-8 flex flex-col">
              <div className="flex-1 flex flex-col rounded-2xl border border-white/12 bg-[linear-gradient(165deg,rgba(19,24,32,0.98)_0%,rgba(10,13,18,0.99)_100%)] shadow-2xl shadow-black/55 overflow-hidden">
                {/* Command Window Header */}
                <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#07090B]/90 px-4 py-3 sm:px-5">
                  <div className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C]" aria-hidden="true" />
                    <span className="text-xs font-semibold text-ink">
                      What would you like to build or create?
                    </span>
                  </div>
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] font-mono text-ink-muted">
                    {idea.length}/2000
                  </span>
                </div>

                {/* Integrated Composer Surface */}
                <div className="flex-1 flex flex-col justify-between p-5 sm:p-6 gap-5">
                  <div className="rounded-xl border border-white/10 bg-[#07090B] focus-within:border-[#EA580C]/75 focus-within:ring-2 focus-within:ring-[#EA580C]/15 transition-all overflow-hidden">
                    <textarea
                      rows={4}
                      maxLength={2000}
                      value={idea}
                      onChange={(e) => setIdea(e.target.value)}
                      onKeyDown={(e) => {
                        if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                          e.preventDefault();
                          handleAnalyzeIdea();
                        }
                      }}
                      placeholder="Try: &quot;Build a sleek dark portfolio website with smooth animations&quot; or &quot;Create a 60-second product launch video script&quot;..."
                      className="w-full bg-transparent px-4 pt-4 pb-3 text-sm sm:text-base text-ink placeholder:text-ink-muted/80 focus:outline-none leading-relaxed resize-none"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5">
                      <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono text-ink-muted">
                        <kbd className="rounded border border-white/12 bg-[#0E1216] px-1.5 py-0.5 text-[10px]">Ctrl</kbd>
                        +
                        <kbd className="rounded border border-white/12 bg-[#0E1216] px-1.5 py-0.5 text-[10px]">Enter</kbd>
                        to continue
                      </span>
                      <div className="flex items-center gap-2 ml-auto w-full sm:w-auto">
                        <button
                          type="button"
                          disabled={matching}
                          onClick={handleQuickSkipToMatch}
                          className="flex-1 sm:flex-none rounded-lg border border-white/12 bg-[#0E1216] px-3.5 py-2 text-xs font-semibold text-ink-secondary hover:text-ink hover:border-white/25 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50"
                        >
                          {matching ? "Matching..." : "Skip & Match"}
                        </button>
                        <LiquidMetalButton borderRadius={10} className="flex-1 sm:flex-none">
                          <button
                            type="button"
                            onClick={handleAnalyzeIdea}
                            disabled={matching}
                            className="inline-flex w-full items-center justify-center gap-1.5 rounded-[10px] bg-[#EA580C] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#F97316] transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50"
                          >
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>Next Step</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </LiquidMetalButton>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Starter Idea Cards */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">
                        Quick starters &mdash; tap one to autofill
                      </span>
                      {idea.trim() && (
                        <button
                          type="button"
                          onClick={() => setIdea("")}
                          className="text-[11px] text-ink-muted hover:text-ink cursor-pointer"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {FINDER_STARTER_CHIPS.map((chip) => {
                        const isPicked = idea.trim() === chip.idea.trim();
                        return (
                          <button
                            key={chip.label}
                            type="button"
                            onClick={() => {
                              setIdea(chip.idea);
                              setDomain(chip.domain);
                            }}
                            className={cn(
                              "group flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all cursor-pointer",
                              isPicked
                                ? "border-[#EA580C] bg-[#EA580C]/14 text-ink"
                                : "border-white/[0.08] bg-[#07090B]/80 text-ink-secondary hover:border-[#EA580C]/45 hover:bg-[#10151C] hover:text-ink"
                            )}
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span
                                  className={cn(
                                    "h-1.5 w-1.5 rounded-full shrink-0",
                                    isPicked ? "bg-[#EA580C]" : "bg-white/25 group-hover:bg-[#F97316]"
                                  )}
                                />
                                <span className="text-xs sm:text-[13px] font-semibold truncate">
                                  {chip.label}
                                </span>
                              </div>
                              <p className="mt-0.5 pl-3.5 text-[11px] text-ink-muted line-clamp-1">
                                {chip.idea}
                              </p>
                            </div>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ink-muted group-hover:text-[#FB923C] group-hover:translate-x-0.5 transition-all" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar — Realistic Live Output Preview + 3-Step Summary */}
            <aside className="lg:col-span-4 flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[linear-gradient(165deg,rgba(16,21,28,0.96)_0%,rgba(9,12,16,0.98)_100%)] p-5">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#EA580C]/35 bg-[#07090B] shrink-0">
                    <SkillwickBotAvatar
                      type="clover"
                      color="#EA580C"
                      size={28}
                      state="default"
                      glasses="round"
                      label="Idea matcher assistant"
                    />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-ink">
                      What you&apos;ll get
                    </h2>
                    <p className="text-xs text-ink-muted">Scans {TOTAL_SKILLS_LABEL} skills &amp; {PROMPT_LIBRARY_LABEL} prompts</p>
                  </div>
                </div>

                {/* Realistic Sample Result Preview */}
                <div className="rounded-xl border border-white/[0.08] bg-[#07090B] p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                    <span>Sample Match</span>
                    <span className="text-emerald-400">Live Preview</span>
                  </div>
                  <div className="text-xs font-medium text-ink">
                    &ldquo;Build a modern portfolio website&rdquo;
                  </div>
                  <div className="space-y-1.5 pt-1">
                    <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#0E1216] px-2.5 py-2">
                      <span className="text-[11px] font-medium text-ink truncate">Editorial Portfolio Skill</span>
                      <span className="font-mono text-[11px] font-bold text-emerald-400 shrink-0 ml-2">96%</span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#0E1216] px-2.5 py-2">
                      <span className="text-[11px] font-medium text-ink truncate">Portfolio Design Prompt</span>
                      <span className="font-mono text-[11px] font-bold text-emerald-400 shrink-0 ml-2">100%</span>
                    </div>
                  </div>
                </div>

                <ol className="space-y-2.5 text-xs text-ink-secondary">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#F97316] shrink-0 mt-0.5" />
                    <span>Top <strong className="text-ink">3 best Skills</strong> + Top <strong className="text-ink">3 Prompts</strong></span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#F97316] shrink-0 mt-0.5" />
                    <span>Ranked accurately up to <strong className="text-ink">100% match</strong></span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#F97316] shrink-0 mt-0.5" />
                    <span>Missing? Build a custom pack with <strong className="text-ink">Generate with AI</strong></span>
                  </li>
                </ol>
              </div>

              <div className="rounded-xl border border-[#EA580C]/25 bg-[#EA580C]/[0.06] p-3.5 text-[11px] text-ink-secondary leading-relaxed">
                <strong className="text-[#FDBA74]">Skill</strong> = reusable <span className="font-mono text-ink">SKILL.md</span> rules for your AI.
                <br />
                <strong className="text-[#FDBA74]">Prompt</strong> = exact text to paste &amp; run now.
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
            className="mx-auto w-full max-w-5xl space-y-5"
          >
            <div className="rounded-2xl border border-white/12 bg-[linear-gradient(165deg,rgba(19,24,32,0.98)_0%,rgba(10,13,18,0.99)_100%)] shadow-2xl shadow-black/50 overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-[#07090B] px-5 py-3">
                <div className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C]" aria-hidden="true" />
                  <span className="text-xs font-medium text-ink">
                    Step 2 &mdash; Quick questions to tailor your Skill &amp; Prompt
                  </span>
                </div>
                <span className="rounded-full border border-[#EA580C]/40 bg-[#EA580C]/12 px-2.5 py-0.5 text-[11px] font-medium text-[#FB923C]">
                  Detected: {activeDomainMeta.label}
                </span>
              </div>

              <div className="p-5 sm:p-6 space-y-6">
                {/* Summary of user's idea + collapsible domain override */}
                <div className="rounded-xl border border-border-subtle bg-[#07090B] p-4 space-y-2.5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-0.5 min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                        Your Idea
                      </span>
                      <p className="text-sm text-ink leading-relaxed">{idea}</p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => setShowDomainSwitch((prev) => !prev)}
                        className="text-xs font-medium text-ink-secondary hover:text-ink cursor-pointer"
                      >
                        {showDomainSwitch ? "Hide category" : "Change category"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep("idea")}
                        className="text-xs font-medium text-[#FB923C] hover:underline cursor-pointer"
                      >
                        Edit idea
                      </button>
                    </div>
                  </div>

                  {showDomainSwitch && (
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border-subtle/70">
                      {FINDER_DOMAINS.map((d) => (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => {
                            setDomain(d.id);
                            setAnswers({});
                            setShowDomainSwitch(false);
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
                  )}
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
            {/* Coverage Summary Banner (border glow removed for smooth scrolling) */}
            <div
              className={cn(
                "rounded-2xl border p-4 sm:p-5 flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between",
                matchResult.coverage === "strong"
                  ? "border-emerald-500/35 bg-emerald-500/[0.06]"
                  : matchResult.coverage === "partial"
                    ? "border-amber-500/35 bg-amber-500/[0.06]"
                    : "border-[#EA580C]/45 bg-[#EA580C]/[0.08]"
              )}
            >
              <div className="space-y-1 max-w-2xl">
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
                        Ready Matches Found
                      </>
                    ) : matchResult.coverage === "partial" ? (
                      "Partial Match"
                    ) : (
                      "No Close Match Yet"
                    )}
                  </Badge>
                  <span className="text-xs text-ink-muted">
                    Checked {matchResult.catalogStats.totalSkillsScanned.toLocaleString()} skills &amp;{" "}
                    {matchResult.catalogStats.totalPromptsScanned.toLocaleString()} prompts
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-ink leading-relaxed">
                  {matchResult.coverageSummary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setStep("questions")}
                >
                  Edit Answers
                </Button>
                <Button
                  size="sm"
                  variant="primary"
                  disabled={generating}
                  onClick={() => void handleGeneratePack()}
                >
                  {generating ? (
                    <SkillwickOrb state="working" size={20} color="#F3F5F7" />
                  ) : (
                    <Wand2 className="h-3.5 w-3.5" />
                  )}
                  {generatedPack ? "Regenerate with AI" : "Generate with AI"}
                </Button>
              </div>
            </div>

            {genError && !generating && (
              <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-amber-200">{genError}</p>
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => void handleGeneratePack()}
                >
                  Retry Generate with AI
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
                        onClick={() => void handleGeneratePack()}
                      >
                        <Wand2 className="h-3.5 w-3.5" />
                        Generate with AI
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
                        onClick={() => void handleGeneratePack()}
                      >
                        <Wand2 className="h-3.5 w-3.5" />
                        Generate with AI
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
                      <Badge variant="success">AI Generated</Badge>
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
                      onClick={() => void handleGeneratePack()}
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
    </div>
  );
}
