"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  BookOpen,
  ChevronDown,
  Copy,
  Download,
  FileCode2,
  FileText,
  Film,
  Heart,
  Info,
  Layers,
  RefreshCw,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Wand2,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { CopyMorph } from "@/components/motion/CopyMorph";
import { GooeyPills } from "@/components/motion/GooeyPills";
import { LiquidMetalButton } from "@/components/motion/LiquidMetalCta";
import { SkillwickBorderBeam } from "@/components/motion/SkillwickBorderBeam";
import { SkillwickBotAvatar } from "@/components/motion/SkillwickBotAvatar";
import { SkillwickOrb } from "@/components/motion/SkillwickOrbs";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonVariants } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/FormControls";
import {
  EASE_SMOOTH,
  WindowDots,
} from "@/components/ui/MotionPrimitives";
import { Skeleton } from "@/components/ui/Skeleton";
import {
  TypewriterCycle,
  TypewriterSplitText,
} from "@/components/ui/TypewriterText";
import {
  AI_PLATFORMS,
  ENHANCEMENT_MODES,
  OUTPUT_DETAIL_LEVELS,
  PROMPT_CATEGORIES,
  QUICK_IDEAS,
} from "@/lib/constants/prompt-config";
import {
  CATEGORY_META_BY_ID,
  LLM_META_BY_ID,
  PROMPT_LIBRARY_LABEL,
} from "@/lib/prompts/config";
import { MAX_INPUT_LENGTH } from "@/lib/security/validation";
import { cn } from "@/lib/utils/cn";
import { copyTextToClipboard, downloadPromptFile } from "@/lib/utils/export";
import { parseSafeJsonResponse } from "@/lib/utils/safe-fetch";
import type {
  LibraryPrompt,
  PromptLibraryLLM,
} from "@/types/prompt-library";

const PromptLibraryPanel = dynamic(
  () =>
    import("@/components/studio/PromptLibraryPanel").then(
      (m) => m.PromptLibraryPanel
    ),
  {
    ssr: false,
    loading: () => (
      <div className="space-y-4">
        <Skeleton className="h-44 w-full rounded-2xl" />
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <Skeleton key={idx} className="h-48 w-full rounded-2xl" />
          ))}
        </div>
      </div>
    ),
  }
);

const StoryVisualBuilder = dynamic(
  () =>
    import("@/components/studio/StoryVisualBuilder").then(
      (m) => m.StoryVisualBuilder
    ),
  {
    ssr: false,
    loading: () => (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Skeleton className="lg:col-span-5 h-[520px] rounded-2xl" />
        <Skeleton className="lg:col-span-7 h-[520px] rounded-2xl" />
      </div>
    ),
  }
);
import type {
  AIPlatformTarget,
  AlternativePromptVersion,
  EnhancePromptResponse,
  EnhancementMode,
  OutputDetailLevel,
  PromptCategory,
  SavedPromptRecord,
  WorkflowType,
} from "@/types/prompt";

interface HealthPayload {
  ai?: {
    configured: boolean;
    activeProvider: string | null;
    activeModel: string | null;
    setupMessage: string | null;
  };
  supabaseConfigured?: boolean;
}

const LOADING_STAGES = [
  "Analyzing your core intent and missing context...",
  "Structuring role, requirements, and constraints...",
  "Formatting prompt for your target AI platform...",
];

export function PromptStudio() {
  const searchParams = useSearchParams();
  const { user, toast } = useApp();

  // Workspace tab: AI Improver vs Ready Prompts vs Story -> Visuals
  const [studioView, setStudioView] = useState<"enhancer" | "prompts" | "storyboard">(() => {
    const viewParam = searchParams.get("view") ?? searchParams.get("tab");
    if (viewParam === "storyboard" || viewParam === "story" || viewParam === "visuals") {
      return "storyboard";
    }
    if (viewParam === "prompts" || viewParam === "library" || searchParams.get("prompt")) {
      return "prompts";
    }
    return "enhancer";
  });
  const [storyboardMounted, setStoryboardMounted] = useState(() => studioView === "storyboard");
  const [promptsMounted, setPromptsMounted] = useState(() => studioView === "prompts");
  const [storyboardReturnLabel, setStoryboardReturnLabel] = useState<string | null>(null);

  // Left-panel inputs
  const [workflowType, setWorkflowType] = useState<WorkflowType>("create");
  const [input, setInput] = useState(() => searchParams.get("idea") ?? "");
  const [category, setCategory] = useState<PromptCategory>("General");
  const [mode, setMode] = useState<EnhancementMode>(() => {
    const param = searchParams.get("mode") as EnhancementMode | null;
    return param && ENHANCEMENT_MODES.some((m) => m.id === param)
      ? param
      : "professional";
  });
  const [platform, setPlatform] = useState<AIPlatformTarget>("universal");
  const [detailLevel, setDetailLevel] = useState<OutputDetailLevel>("balanced");

  // Advanced customization
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [tone, setTone] = useState("");
  const [audience, setAudience] = useState("");
  const [constraints, setConstraints] = useState("");
  const [outputFormat, setOutputFormat] = useState("");
  const [generateAlternatives, setGenerateAlternatives] = useState(false);

  // Studio output state
  const [loading, setLoading] = useState(false);
  const [loadingStageIndex, setLoadingStageIndex] = useState(0);
  const [result, setResult] = useState<EnhancePromptResponse | null>(null);
  const [editablePrompt, setEditablePrompt] = useState("");
  const [editableTitle, setEditableTitle] = useState("");
  const [activeTab, setActiveTab] = useState<"prompt" | "improvements" | "alternatives">("prompt");
  const [errorBanner, setErrorBanner] = useState<{
    message: string;
    setupHint?: string;
  } | null>(null);

  // Persistence & action feedback
  const [health, setHealth] = useState<HealthPayload | null>(null);
  const [copied, setCopied] = useState(false);
  const [savedRecordId, setSavedRecordId] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [savingRecord, setSavingRecord] = useState(false);
  const [regenerationSeed, setRegenerationSeed] = useState(0);

  // Check server AI & Supabase configuration on mount
  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then((data: HealthPayload) => setHealth(data))
      .catch(() => null);
  }, []);

  // Load user's default preferences if signed in
  useEffect(() => {
    if (!user) return;
    fetch("/api/profile")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data?.profile) return;
        const p = data.profile;
        if (!searchParams.get("mode") && p.default_mode) {
          setMode(p.default_mode as EnhancementMode);
        }
        if (p.default_platform) {
          setPlatform(p.default_platform as AIPlatformTarget);
        }
        if (p.default_detail) {
          setDetailLevel(p.default_detail as OutputDetailLevel);
        }
      })
      .catch(() => null);
  }, [user, searchParams]);

  // Apply URL query parameters (e.g., from Dashboard)
  useEffect(() => {
    const promptIdParam = searchParams.get("promptId");
    if (!promptIdParam) return;

    fetch(`/api/prompts/${encodeURIComponent(promptIdParam)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { prompt?: SavedPromptRecord } | null) => {
        if (!data?.prompt) return;
        const record = data.prompt;
        setInput(record.original_input);
        setWorkflowType(record.workflow_type);
        setCategory(record.category);
        setMode(record.mode);
        setPlatform(record.platform);
        setDetailLevel(record.detail_level);
        setEditablePrompt(record.enhanced_prompt);
        setEditableTitle(record.title);
        setSavedRecordId(record.id);
        setIsSaved(record.is_saved);
        setIsFavorite(record.is_favorite);
        setResult({
          title: record.title,
          detectedIntent:
            record.detected_intent ?? "Loaded from your saved prompt library.",
          enhancedPrompt: record.enhanced_prompt,
          improvements: record.improvements ?? [],
          alternatives: record.alternatives ?? [],
          provider: "openai",
          model: "saved-library",
          estimatedTokens: Math.max(
            1,
            Math.round(record.enhanced_prompt.length / 4)
          ),
        });
      })
      .catch(() => null);
  }, [searchParams]);

  // Cycle loading stage messages smoothly while AI is generating
  useEffect(() => {
    if (!loading) return;
    const timer = setInterval(() => {
      setLoadingStageIndex((prev) => (prev + 1) % LOADING_STAGES.length);
    }, 1800);
    return () => clearInterval(timer);
  }, [loading]);

  const activeModeDef = useMemo(
    () => ENHANCEMENT_MODES.find((m) => m.id === mode) ?? ENHANCEMENT_MODES[1],
    [mode]
  );

  const runEnhancement = useCallback(
    async (isRegeneration = false) => {
      const trimmed = input.trim();
      if (trimmed.length < 3) {
        toast("Please enter at least 3 characters to enhance.", "error");
        return;
      }

      const nextSeed = isRegeneration ? regenerationSeed + 1 : undefined;
      if (isRegeneration) {
        setRegenerationSeed((prev) => prev + 1);
      }

      setLoadingStageIndex(0);
      setLoading(true);
      setErrorBanner(null);

      try {
        const res = await fetch("/api/enhance", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            input: trimmed,
            mode,
            platform,
            detailLevel,
            category,
            workflowType,
            advanced: {
              tone: tone.trim() || undefined,
              audience: audience.trim() || undefined,
              constraints: constraints.trim() || undefined,
              outputFormat: outputFormat.trim() || undefined,
              generateAlternatives,
            },
            regenerationSeed: nextSeed,
          }),
        });

        const parsed = await parseSafeJsonResponse<
          EnhancePromptResponse & { historyId?: string | null; setupHint?: string }
        >(res);
        if (!parsed.ok || !parsed.data) {
          setErrorBanner({
            message: parsed.error ?? "Failed to enhance prompt.",
            setupHint: parsed.data?.setupHint,
          });
          toast(parsed.error ?? "Enhancement failed.", "error");
          return;
        }

        const payload = parsed.data;
        setResult(payload);
        setEditablePrompt(payload.enhancedPrompt);
        setEditableTitle(payload.title);
        setActiveTab("prompt");
        setSavedRecordId(payload.historyId ?? null);
        setIsSaved(false);
        setIsFavorite(false);
        toast(
          isRegeneration
            ? "Generated a fresh variation."
            : "Prompt enhanced successfully.",
          "success"
        );
      } catch {
        setErrorBanner({
          message: "Network error while contacting the Skillwick AI server.",
        });
        toast("Network error while enhancing prompt.", "error");
      } finally {
        setLoading(false);
      }
    },
    [
      audience,
      category,
      constraints,
      detailLevel,
      generateAlternatives,
      input,
      mode,
      outputFormat,
      platform,
      regenerationSeed,
      toast,
      tone,
      workflowType,
    ]
  );

  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      if (!loading) {
        void runEnhancement(false);
      }
    }
  };

  const handleCopy = async () => {
    if (!editablePrompt.trim()) return;
    const ok = await copyTextToClipboard(editablePrompt);
    if (ok) {
      setCopied(true);
      toast("Enhanced prompt copied to clipboard.", "success");
      setTimeout(() => setCopied(false), 1800);
    } else {
      toast("Unable to access clipboard.", "error");
    }
  };

  const handleReset = () => {
    setInput("");
    setResult(null);
    setEditablePrompt("");
    setEditableTitle("");
    setErrorBanner(null);
    setSavedRecordId(null);
    setIsSaved(false);
    setIsFavorite(false);
    setTone("");
    setAudience("");
    setConstraints("");
    setOutputFormat("");
    setRegenerationSeed(0);
    setStoryboardReturnLabel(null);
    toast("Workspace cleared.", "info");
  };

  const persistPromptFlags = async (nextSaved: boolean, nextFavorite: boolean) => {
    if (!result || !editablePrompt.trim()) return;
    if (!user) {
      toast("Sign in to save prompts and favorites to your library.", "info");
      return;
    }

    setSavingRecord(true);
    try {
      if (savedRecordId) {
        const res = await fetch(`/api/prompts/${savedRecordId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: editableTitle.trim() || result.title,
            enhanced_prompt: editablePrompt,
            category,
            is_saved: nextSaved,
            is_favorite: nextFavorite,
          }),
        });
        if (!res.ok) throw new Error("Update failed");
      } else {
        const res = await fetch("/api/prompts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: editableTitle.trim() || result.title,
            original_input: input.trim(),
            enhanced_prompt: editablePrompt,
            mode,
            platform,
            detail_level: detailLevel,
            workflow_type: workflowType,
            category,
            detected_intent: result.detectedIntent,
            improvements: result.improvements,
            alternatives: result.alternatives,
            is_saved: nextSaved,
            is_favorite: nextFavorite,
          }),
        });
        const parsed = await parseSafeJsonResponse<{ prompt?: { id?: string } }>(res);
        if (!parsed.ok) throw new Error(parsed.error ?? "Save failed");
        setSavedRecordId(parsed.data?.prompt?.id ?? null);
      }

      setIsSaved(nextSaved);
      setIsFavorite(nextFavorite);
      toast(
        nextFavorite
          ? "Saved to Favorites."
          : nextSaved
          ? "Saved to your prompt library."
          : "Updated prompt library status.",
        "success"
      );
    } catch (err) {
      toast(
        err instanceof Error ? err.message : "Could not save prompt.",
        "error"
      );
    } finally {
      setSavingRecord(false);
    }
  };

  const handleUseAlternative = (alt: AlternativePromptVersion) => {
    setEditablePrompt(alt.prompt);
    setActiveTab("prompt");
    toast(`Loaded "${alt.label}" into the editor.`, "info");
  };

  const handleOpenLibraryPromptInEnhancer = useCallback(
    (
      libraryPrompt: LibraryPrompt,
      resolvedText: string,
      targetLlm: PromptLibraryLLM | "original"
    ) => {
      setInput(resolvedText.slice(0, MAX_INPUT_LENGTH));
      setWorkflowType("improve");
      setCategory(
        libraryPrompt.studioCategory ??
          CATEGORY_META_BY_ID[libraryPrompt.category].studioCategory
      );
      const nextPlatform =
        targetLlm !== "original"
          ? LLM_META_BY_ID[targetLlm].studioPlatform
          : libraryPrompt.studioPlatform ?? "universal";
      setPlatform(nextPlatform);
      setStudioView("enhancer");
      toast(`Loaded "${libraryPrompt.title}" into Prompt Enhancer.`, "success");
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [toast]
  );

  const handleSendStoryPromptToImprover = useCallback(
    (promptText: string, label: string) => {
      setInput(promptText.slice(0, MAX_INPUT_LENGTH));
      setWorkflowType("improve");
      setCategory("Content & Writing");
      setStoryboardMounted(true);
      setStoryboardReturnLabel(label);
      setStudioView("enhancer");
      if (typeof window !== "undefined") {
        const url = new URL(window.location.href);
        url.searchParams.delete("view");
        url.searchParams.delete("tab");
        window.history.replaceState({}, "", url.toString());
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      toast(`Loaded "${label}" into AI Prompt Improver. Your story is saved.`, "success");
    },
    [toast]
  );

  const handleReturnToStoryboard = useCallback(() => {
    setStoryboardMounted(true);
    setStudioView("storyboard");
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("view", "storyboard");
      window.history.replaceState({}, "", url.toString());
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const outputWordCount = editablePrompt.trim()
    ? editablePrompt.trim().split(/\s+/).length
    : 0;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 flex-1 flex flex-col gap-5">
      {/* Studio Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5 min-w-0">
          <div className="inline-flex max-w-full items-center gap-1.5 whitespace-nowrap rounded-lg border border-border-subtle bg-[#0a0d0b] px-2.5 py-1 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-ink-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-[#CC5500] shrink-0" />
            <span className="shrink-0">Full Studio &middot;</span>
            <TypewriterCycle
              phrases={[
                "7 Prompt Modes",
                `${PROMPT_LIBRARY_LABEL} Ready Prompts`,
                "Story → Visuals",
                "1-Click .md Export",
              ]}
              className="text-[#EFF1F0]"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-ink">
              <TypewriterSplitText
                prefix="Prompt "
                highlight="Studio"
                inline
                showUnderline
                charDelayMs={52}
                startDelayMs={160}
                typingKey="studio"
              />
            </h1>
            {health?.ai?.configured ? (
              <Badge variant="success">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live
              </Badge>
            ) : health ? (
              <Badge variant="warning">AI Key Setup Required</Badge>
            ) : null}
          </div>
          <p className="text-xs sm:text-sm text-ink-secondary">
            Craft, audit, and refine structured AI prompts tailored to your exact goal.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/finder"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#FB923C]" />
            Idea Matcher
          </Link>
          {studioView === "enhancer" && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleReset}
              disabled={loading || (!input && !result)}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </Button>
          )}
          {user && (
            <Link
              href="/dashboard"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              My Library
            </Link>
          )}
        </div>
      </div>

      {/* Studio Workspace Switcher: Improver vs Ready Prompts vs Story -> Visuals */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="w-full sm:w-auto max-w-full">
          <GooeyPills<"enhancer" | "prompts" | "storyboard">
            items={[
              {
                id: "enhancer",
                label: (
                  <span className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap">
                    <Sparkles className="h-3.5 w-3.5 shrink-0" />
                    <span className="sm:hidden">Improver</span>
                    <span className="hidden sm:inline">AI Prompt Improver</span>
                  </span>
                ),
              },
              {
                id: "prompts",
                label: (
                  <span className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap">
                    <BookOpen className="h-3.5 w-3.5 shrink-0" />
                    <span className="sm:hidden">Prompts</span>
                    <span className="hidden sm:inline">Ready Prompts</span>
                    <span className="hidden sm:inline-block ml-0.5 rounded-md bg-black/25 px-1.5 py-0.5 font-mono text-[10px]">
                      {PROMPT_LIBRARY_LABEL}
                    </span>
                  </span>
                ),
              },
              {
                id: "storyboard",
                label: (
                  <span className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap">
                    <Film className="h-3.5 w-3.5 shrink-0" />
                    <span className="sm:hidden">Visuals</span>
                    <span className="hidden sm:inline">Story → Visuals</span>
                  </span>
                ),
              },
            ]}
            activeId={studioView}
            onSelect={(next) => {
              if (next === "storyboard") setStoryboardMounted(true);
              if (next === "prompts") setPromptsMounted(true);
              setStudioView(next);
              if (typeof window !== "undefined") {
                const url = new URL(window.location.href);
                if (next === "prompts") {
                  url.searchParams.set("view", "prompts");
                } else if (next === "storyboard") {
                  url.searchParams.set("view", "storyboard");
                  url.searchParams.delete("prompt");
                } else {
                  url.searchParams.delete("view");
                  url.searchParams.delete("tab");
                  url.searchParams.delete("prompt");
                }
                window.history.replaceState({}, "", url.toString());
              }
            }}
            fill="#EA580C"
            radius={9}
            className="w-full sm:w-auto rounded-xl border border-border-subtle bg-surface p-1"
            itemsClassName="grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-1"
            buttonClassName="w-full sm:w-auto rounded-[9px] px-2 sm:px-3.5 py-2.5 sm:py-2 text-xs sm:text-sm font-medium"
          />
        </div>

        <span className="hidden lg:inline-flex items-center gap-2 text-xs text-ink-muted">
          {studioView === "prompts"
            ? "Pick a ready prompt, fill the blanks, and copy it."
            : studioView === "storyboard"
              ? "Tell a story to get image & video prompts plus where to paste them."
              : "Write a rough idea and let AI turn it into a great prompt."}
        </span>
      </div>

      {/* Keep PromptLibraryPanel mounted once opened so search, topic, sort & page never reset */}
      {promptsMounted && (
        <div className={studioView === "prompts" ? "block" : "hidden"}>
          <PromptLibraryPanel
            initialPromptSlug={searchParams.get("prompt")}
            initialCategory={searchParams.get("category")}
            initialLlm={searchParams.get("llm")}
            onOpenInEnhancer={handleOpenLibraryPromptInEnhancer}
            onOpenStoryboard={handleReturnToStoryboard}
            onToast={toast}
          />
        </div>
      )}

      {/* Keep StoryVisualBuilder mounted once opened so Improve-with-AI never loses scenes */}
      {storyboardMounted && (
        <div className={studioView === "storyboard" ? "block" : "hidden"}>
          <StoryVisualBuilder
            onSendToImprover={handleSendStoryPromptToImprover}
            onToast={toast}
          />
        </div>
      )}

      {studioView === "enhancer" && (
        <>
          {/* Quick Return Banner when coming from Story -> Visuals */}
          {storyboardReturnLabel && (
            <div className="rounded-2xl border border-[#EA580C]/40 bg-[#EA580C]/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-ink">
                Improving <strong>{storyboardReturnLabel}</strong> from{" "}
                <strong>Story → Visuals</strong>. Your generated story and scenes are still saved.
              </p>
              <button
                type="button"
                onClick={handleReturnToStoryboard}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#EA580C] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#DC4F08] transition-colors cursor-pointer shrink-0"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to My Story
              </button>
            </div>
          )}
      {/* Server AI Setup Banner if unconfigured */}
      {health?.ai && !health.ai.configured && (
        <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm space-y-1">
            <p className="font-semibold text-amber-700 dark:text-amber-300">
              AI Provider API Key Not Configured
            </p>
            <p className="text-ink-secondary leading-relaxed">
              {health.ai.setupMessage} Skillwick AI never fakes AI output—add any one of{" "}
              <code className="font-mono text-ink">OPENAI_API_KEY</code>,{" "}
              <code className="font-mono text-ink">GEMINI_API_KEY</code>,{" "}
              <code className="font-mono text-ink">ANTHROPIC_API_KEY</code>, or{" "}
              <code className="font-mono text-ink">DEEPSEEK_API_KEY</code> to{" "}
              <code className="font-mono text-ink">.env.local</code>.
            </p>
          </div>
        </div>
      )}

      {/* Main Split-Screen Workspace */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* LEFT COLUMN: Original Idea & Controls */}
        <motion.section
          initial={{ opacity: 0, y: 18, scale: 0.988 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Prompt configuration and input"
          className="relative lg:col-span-5 rounded-2xl border border-[#636B7B]/50 bg-surface overflow-hidden shadow-xl shadow-black/12 dark:shadow-black/55 ring-1 ring-[#CC5500]/15 [contain:layout_style]"
        >
          <div className="h-[2px] w-full bg-[#CC5500]" aria-hidden="true" />
          <div className="flex items-center justify-between border-b border-[#1f2622] bg-[#020403] px-4 py-2.5 text-[#EFF1F0]">
            <div className="flex items-center gap-2.5">
              <WindowDots />
              <span className="text-xs font-medium tracking-tight">
                Input &amp; Configuration
              </span>
            </div>
            <span className="text-[11px] font-mono text-[#FFC63E]">
              {workflowType === "improve" ? "Audit Mode" : "Architect Mode"}
            </span>
          </div>
          <div className="p-4 sm:p-5 space-y-5">
          {/* Workflow Toggle */}
          <SkillwickBorderBeam borderRadius={12} waitForTypingKey="studio">
            <GooeyPills<"create" | "improve">
              items={[
                {
                  id: "create",
                  label: (
                    <span className="inline-flex items-center justify-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5" />
                      Enhance Idea
                    </span>
                  ),
                },
                {
                  id: "improve",
                  label: (
                    <span className="inline-flex items-center justify-center gap-1.5">
                      <Wand2 className="h-3.5 w-3.5" />
                      Improve Draft
                    </span>
                  ),
                },
              ]}
              activeId={workflowType}
              onSelect={setWorkflowType}
              fill="#EA580C"
              radius={8}
              className="rounded-xl bg-elevated p-1 border border-border-subtle"
              itemsClassName="grid grid-cols-2 gap-1"
              buttonClassName="w-full rounded-lg py-2 px-3 text-xs sm:text-sm font-medium flex items-center justify-center"
            />
          </SkillwickBorderBeam>

          {/* Quick Example Chips */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-medium uppercase tracking-wider text-ink-muted">
              Quick examples
            </span>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_IDEAS.map((sample) => (
                <button
                  key={sample.label}
                  type="button"
                  onClick={() => {
                    setInput(sample.idea);
                    setCategory(sample.category);
                    setMode(sample.mode);
                    setWorkflowType("create");
                  }}
                  className="min-h-[34px] rounded-lg border border-border-subtle bg-elevated/60 px-3 py-1.5 text-xs text-ink-secondary hover:text-ink hover:border-border-strong transition-colors cursor-pointer"
                >
                  {sample.label}
                </button>
              ))}
            </div>
          </div>

          {/* Input Textarea */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="studio-prompt-input"
                className="text-xs font-medium uppercase tracking-wider text-ink-secondary"
              >
                {workflowType === "improve"
                  ? "Existing Prompt to Improve"
                  : "Your Idea or Instruction"}
              </label>
              <span
                className={cn(
                  "text-[11px] font-mono",
                  input.length > MAX_INPUT_LENGTH * 0.9
                    ? "text-amber-500"
                    : "text-ink-muted"
                )}
              >
                {input.length} / {MAX_INPUT_LENGTH}
              </span>
            </div>
            <textarea
              id="studio-prompt-input"
              rows={7}
              maxLength={MAX_INPUT_LENGTH}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleEditorKeyDown}
              placeholder={
                workflowType === "improve"
                  ? "Paste your existing prompt here. Skillwick AI will audit gaps, sharpen structure, and strengthen constraints..."
                  : 'Describe what you want the AI to accomplish (e.g., "Make a portfolio website" or "Design a customer churn analysis plan")...'
              }
              className="w-full rounded-xl border border-border-subtle bg-elevated/60 p-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-border-strong focus:bg-surface focus:outline-none focus:ring-2 focus:ring-zinc-500/25 leading-relaxed resize-y min-h-[150px]"
            />
            <p className="text-[11px] text-ink-muted">
              Tip: Press <kbd className="rounded bg-elevated px-1.5 py-0.5 font-mono text-[10px] border border-border-subtle">Ctrl/Cmd + Enter</kbd> to enhance.
            </p>
          </div>

          {/* Core Selectors */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <Select
              label="Prompt Category"
              value={category}
              onChange={(e) => setCategory(e.target.value as PromptCategory)}
            >
              {PROMPT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </Select>

            <Select
              label="Target AI Platform"
              value={platform}
              onChange={(e) => setPlatform(e.target.value as AIPlatformTarget)}
            >
              {AI_PLATFORMS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </Select>
          </div>

          {/* Enhancement Mode */}
          <div className="space-y-2">
            <label
              htmlFor="studio-mode-select"
              className="block text-xs font-medium uppercase tracking-wider text-ink-secondary"
            >
              Enhancement Mode
            </label>
            <select
              id="studio-mode-select"
              value={mode}
              onChange={(e) => setMode(e.target.value as EnhancementMode)}
              className="w-full h-10 rounded-xl border border-border-subtle bg-elevated/60 px-3 text-sm text-ink focus:border-border-strong focus:bg-surface focus:outline-none focus:ring-2 focus:ring-zinc-500/25 cursor-pointer"
            >
              {ENHANCEMENT_MODES.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
            <AnimatePresence mode="wait">
              <motion.p
                key={activeModeDef.id}
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                transition={{ duration: 0.16 }}
                className="text-xs text-ink-muted leading-snug"
              >
                {activeModeDef.description}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Output Detail Level */}
          <div className="space-y-2">
            <span className="block text-xs font-medium uppercase tracking-wider text-ink-secondary">
              Output Detail Level
            </span>
            <GooeyPills<OutputDetailLevel>
              items={OUTPUT_DETAIL_LEVELS.map((level) => ({
                id: level.id,
                label: (
                  <div className="text-left">
                    <div className="text-xs font-semibold">{level.label}</div>
                    <div className="text-[11px] opacity-80 mt-0.5 leading-tight">
                      {level.description}
                    </div>
                  </div>
                ),
              }))}
              activeId={detailLevel}
              onSelect={setDetailLevel}
              fill="#EA580C"
              radius={10}
              className="rounded-xl border border-border-subtle bg-elevated/45 p-1"
              itemsClassName="grid grid-cols-3 gap-1 items-stretch"
              buttonClassName="w-full h-full rounded-[10px] p-2.5 text-left justify-start"
            />
          </div>

          {/* Advanced Customization */}
          <div className="rounded-xl border border-border-subtle bg-elevated/35 overflow-hidden">
            <button
              type="button"
              onClick={() => setShowAdvanced((prev) => !prev)}
              aria-expanded={showAdvanced}
              className="flex w-full items-center justify-between px-3.5 py-2.5 text-xs font-medium text-ink-secondary hover:text-ink cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <SlidersHorizontal className="h-3.5 w-3.5 text-ink-muted" />
                Advanced Customization
              </span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-150",
                  showAdvanced && "rotate-180"
                )}
              />
            </button>

            <div
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                showAdvanced ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              )}
              aria-hidden={!showAdvanced}
            >
              <div className="overflow-hidden">
                <div className="border-t border-border-subtle p-3.5 space-y-3">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Input
                      label="Tone / Voice"
                      placeholder="e.g., Executive, Concise, Direct"
                      value={tone}
                      onChange={(e) => setTone(e.target.value)}
                      maxLength={160}
                      tabIndex={showAdvanced ? undefined : -1}
                    />
                    <Input
                      label="Target Audience"
                      placeholder="e.g., Senior engineers, Founders"
                      value={audience}
                      onChange={(e) => setAudience(e.target.value)}
                      maxLength={240}
                      tabIndex={showAdvanced ? undefined : -1}
                    />
                  </div>
                  <Input
                    label="Preferred Output Format"
                    placeholder="e.g., Step-by-step checklist, JSON, Markdown table"
                    value={outputFormat}
                    onChange={(e) => setOutputFormat(e.target.value)}
                    maxLength={240}
                    tabIndex={showAdvanced ? undefined : -1}
                  />
                  <Textarea
                    label="Custom Constraints"
                    rows={2}
                    placeholder="e.g., Avoid third-party paid libraries, include edge-case tests..."
                    value={constraints}
                    onChange={(e) => setConstraints(e.target.value)}
                    maxLength={800}
                    tabIndex={showAdvanced ? undefined : -1}
                  />
                  <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none min-h-[44px]">
                    <input
                      type="checkbox"
                      checked={generateAlternatives}
                      onChange={(e) => setGenerateAlternatives(e.target.checked)}
                      tabIndex={showAdvanced ? undefined : -1}
                      className="h-4 w-4 rounded border-border-strong accent-[#EA580C]"
                    />
                    <span className="text-xs text-ink-secondary">
                      Also generate 2 alternative prompt versions
                    </span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Primary Action */}
          <LiquidMetalButton fullWidth borderRadius={12}>
            <Button
              size="lg"
              className="w-full"
              disabled={loading}
              onClick={() => void runEnhancement(false)}
            >
              {loading ? (
                <SkillwickOrb state="working" size={20} color="#F3F5F7" />
              ) : (
                <Sparkles className="h-4 w-4" />
              )}
              {workflowType === "improve" ? "Improve Prompt" : "Enhance Prompt"}
            </Button>
          </LiquidMetalButton>
          </div>
        </motion.section>

        {/* RIGHT COLUMN: Editable Enhanced Output & Analysis */}
        <motion.section
          initial={{ opacity: 0, y: 20, scale: 0.988 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.54, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Enhanced prompt output"
          className="relative lg:col-span-7 w-full rounded-2xl border border-[#636B7B]/55 bg-surface overflow-hidden shadow-xl shadow-black/14 dark:shadow-black/60 ring-1 ring-[#CC5500]/20 min-h-[540px] flex flex-col [contain:layout_style]"
        >
          <div className="h-[2px] w-full bg-[#CC5500]" aria-hidden="true" />
          <div className="flex items-center justify-between border-b border-[#1f2622] bg-[#020403] px-4 py-2.5 text-[#EFF1F0]">
            <div className="flex items-center gap-2.5">
              <WindowDots />
              <span className="text-xs font-medium tracking-tight">
                Enhanced Prompt Workspace
              </span>
            </div>
            <div className="inline-flex items-center gap-2">
              <span className="text-[11px] font-mono text-[#FFC63E]">
                {result ? "Ready" : loading ? "Processing..." : "Standby"}
              </span>
              <SkillwickBotAvatar
                type="clover"
                color="#EA580C"
                size={26}
                state={loading ? "working" : "default"}
                glasses="round"
                label={loading ? "Studio agent working" : "Studio agent ready"}
              />
            </div>
          </div>

          <div className="p-4 sm:p-5 space-y-4 flex-1 flex flex-col">
          {/* Output Header & Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border-subtle">
            <SkillwickBorderBeam
              energized={loading}
              borderRadius={12}
              fullWidth={false}
              waitForTypingKey="studio"
              className="max-w-full"
            >
              <GooeyPills<"prompt" | "improvements" | "alternatives">
                items={[
                  { id: "prompt", label: "Enhanced Prompt" },
                  {
                    id: "improvements",
                    label: `Why It Improved${result ? ` (${result.improvements.length})` : ""}`,
                    disabled: !result,
                  },
                  ...(result && result.alternatives.length > 0
                    ? [
                        {
                          id: "alternatives" as const,
                          label: `Alternatives (${result.alternatives.length})`,
                        },
                      ]
                    : []),
                ]}
                activeId={activeTab}
                onSelect={setActiveTab}
                fill="#EA580C"
                radius={8}
                className="rounded-xl border border-border-subtle bg-surface p-1"
                buttonClassName="rounded-lg px-3 py-1.5 text-xs font-medium"
              />
            </SkillwickBorderBeam>

            {result && !loading && (
              <div className="flex flex-wrap items-center gap-1.5">
                <Button size="sm" variant="primary" onClick={handleCopy}>
                  <CopyMorph copied={copied} />
                </Button>

                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => void runEnhancement(true)}
                  disabled={loading}
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Regenerate
                </Button>

                <Button
                  size="sm"
                  variant={isSaved ? "secondary" : "outline"}
                  loading={savingRecord}
                  onClick={() => void persistPromptFlags(!isSaved, isFavorite)}
                  title={user ? "Save to library" : "Sign in to save"}
                >
                  <Bookmark
                    className={cn(
                      "h-3.5 w-3.5",
                      isSaved && "fill-ink text-ink"
                    )}
                  />
                  {isSaved ? "Saved" : "Save"}
                </Button>

                <Button
                  size="sm"
                  variant="ghost"
                  disabled={savingRecord}
                  onClick={() => void persistPromptFlags(true, !isFavorite)}
                  aria-label="Toggle favorite"
                  title={user ? "Favorite prompt" : "Sign in to favorite"}
                >
                  <Heart
                    className={cn(
                      "h-4 w-4",
                      isFavorite && "fill-rose-500 text-rose-500"
                    )}
                  />
                </Button>
              </div>
            )}
          </div>

          {/* Error Banner */}
          {errorBanner && !loading && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm space-y-1.5">
              <p className="font-semibold text-rose-600 dark:text-rose-300">
                {errorBanner.message}
              </p>
              {errorBanner.setupHint && (
                <p className="text-xs text-ink-secondary">{errorBanner.setupHint}</p>
              )}
            </div>
          )}

          {/* Loading State */}
          <AnimatePresence mode="wait">
            {loading && (
              <motion.div
                key="studio-loading"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex-1 flex flex-col justify-center space-y-5 py-10 px-2"
              >
                <div className="flex items-center gap-4">
                  <SkillwickOrb
                    state="composing"
                    size={64}
                    color="#EA580C"
                    label="Engineering your prompt"
                  />
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      Engineering your prompt...
                    </p>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={loadingStageIndex}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18, ease: EASE_SMOOTH }}
                        className="text-xs text-ink-secondary"
                      >
                        {LOADING_STAGES[loadingStageIndex]}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>
                <div className="space-y-3">
                  <Skeleton className="h-5 w-1/3" />
                  <Skeleton className="h-24 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-32 w-full" />
                </div>
              </motion.div>
            )}

            {/* Empty State */}
            {!loading && !result && !errorBanner && (
              <motion.div
                key="studio-empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex-1 flex flex-col items-center justify-center text-center px-6 py-12"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-border-subtle bg-elevated text-ink">
                  <Layers className="h-7 w-7" />
                </div>
                <h2 className="text-base sm:text-lg font-semibold text-ink">
                  Your engineered prompt will appear here
                </h2>
                <p className="mt-2 max-w-md text-sm text-ink-secondary leading-relaxed">
                  Enter an idea on the left, choose an enhancement mode and target AI
                  platform, then click <strong>Enhance Prompt</strong>. You can edit,
                  regenerate, copy, save, or export the output.
                </p>
              </motion.div>
            )}

            {/* Result Tabs */}
            {!loading && result && (
              <motion.div
                key="studio-result"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="flex-1 flex flex-col gap-4"
              >
              {/* Detected Intent Banner */}
              <div className="rounded-xl border border-border-subtle bg-elevated/60 px-3.5 py-2.5 flex items-start gap-2.5">
                <Info className="h-4 w-4 text-ink-muted shrink-0 mt-0.5" />
                <div className="text-xs text-ink-secondary leading-relaxed">
                  <span className="font-semibold text-ink">Detected Intent: </span>
                  {result.detectedIntent}
                </div>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="flex-1 flex flex-col"
                >
              {activeTab === "prompt" && (
                <div className="flex-1 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <input
                      type="text"
                      aria-label="Prompt title"
                      value={editableTitle}
                      onChange={(e) => setEditableTitle(e.target.value)}
                      className="text-sm font-semibold text-ink bg-transparent border-b border-transparent focus:border-border-strong focus:outline-none py-0.5 flex-1 min-w-[200px]"
                    />
                    <div className="flex items-center gap-2 text-[11px] font-mono text-ink-muted">
                      <span>{outputWordCount} words</span>
                      <span>·</span>
                      <span>~{result.estimatedTokens} tokens</span>
                    </div>
                  </div>

                  <div className="relative flex-1 flex flex-col">
                    <textarea
                      aria-label="Editable enhanced prompt"
                      value={editablePrompt}
                      onChange={(e) => setEditablePrompt(e.target.value)}
                      rows={16}
                      className="w-full flex-1 min-h-[340px] rounded-xl border border-border-subtle bg-elevated/55 p-4 font-mono text-xs sm:text-[13px] text-ink leading-relaxed focus:border-border-strong focus:bg-surface focus:outline-none focus:ring-2 focus:ring-zinc-500/25 resize-y"
                    />
                  </div>

                  {/* Export & Metadata Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                      <Badge variant="outline">Skillwick Engine</Badge>
                      <span>Ready to copy &amp; edit</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Button size="sm" variant="secondary" onClick={handleCopy}>
                        <CopyMorph copied={copied} />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          downloadPromptFile({
                            title: editableTitle || result.title,
                            originalInput: input,
                            enhancedPrompt: editablePrompt,
                            mode,
                            platform,
                            format: "md",
                          })
                        }
                      >
                        <FileCode2 className="h-3.5 w-3.5" />
                        Export .md
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          downloadPromptFile({
                            title: editableTitle || result.title,
                            originalInput: input,
                            enhancedPrompt: editablePrompt,
                            mode,
                            platform,
                            format: "txt",
                          })
                        }
                      >
                        <FileText className="h-3.5 w-3.5" />
                        Export .txt
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "improvements" && (
                <div className="space-y-3">
                  <p className="text-xs text-ink-secondary">
                    Key prompt-engineering upgrades applied to transform your input:
                  </p>
                  {result.improvements.length === 0 ? (
                    <p className="text-sm text-ink-muted py-6 text-center">
                      No improvement notes returned for this run.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 gap-3">
                      {result.improvements.map((item, idx) => (
                        <div
                          key={`${item.title}-${idx}`}
                          className="rounded-xl border border-border-subtle bg-elevated/50 p-4 space-y-1.5"
                        >
                          <div className="flex items-center gap-2">
                            <Badge variant="accent">{item.category}</Badge>
                            <h3 className="text-sm font-semibold text-ink">
                              {item.title}
                            </h3>
                          </div>
                          <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                            {item.explanation}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === "alternatives" && (
                <div className="space-y-4">
                  {result.alternatives.map((alt, idx) => (
                    <div
                      key={`${alt.label}-${idx}`}
                      className="rounded-xl border border-border-subtle bg-elevated/50 p-4 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-semibold text-ink">
                            {alt.label}
                          </h3>
                          <p className="text-xs text-ink-secondary">{alt.angle}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={async () => {
                              const ok = await copyTextToClipboard(alt.prompt);
                              if (ok) toast("Alternative copied.", "success");
                            }}
                          >
                            <Copy className="h-3.5 w-3.5" />
                            Copy
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => handleUseAlternative(alt)}
                          >
                            <Download className="h-3.5 w-3.5" />
                            Load into Editor
                          </Button>
                        </div>
                      </div>
                      <pre className="max-h-60 overflow-y-auto whitespace-pre-wrap rounded-lg border border-border-subtle bg-surface p-3 font-mono text-xs text-ink leading-relaxed">
                        {alt.prompt}
                      </pre>
                    </div>
                  ))}
                </div>
              )}
                </motion.div>
              </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
          </div>
        </motion.section>
      </div>
        </>
      )}
    </div>
  );
}
