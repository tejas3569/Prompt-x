"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bookmark,
  BookOpen,
  Bot,
  Briefcase,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Database,
  Film,
  Globe,
  Image as ImageIcon,
  Layers,
  Mail,
  Megaphone,
  Palette,
  PenLine,
  Rocket,
  Scale,
  Search,
  SlidersHorizontal,
  Star,
  X,
  Zap,
} from "lucide-react";
import { PromptDetailModal } from "@/components/studio/PromptDetailModal";
import { GooeyPills } from "@/components/motion/GooeyPills";
import { SkillwickBorderBeam } from "@/components/motion/SkillwickBorderBeam";
import { SkillwickBotRoster } from "@/components/motion/SkillwickBotAvatar";
import { Button } from "@/components/ui/Button";
import {
  getLibraryPromptBySlugOrId,
  queryPromptCatalog,
  TOTAL_LIBRARY_PROMPTS_COUNT,
} from "@/lib/prompts/catalog";
import {
  LLM_META_BY_ID,
  PROMPT_LIBRARY_CATEGORIES,
  PROMPT_LIBRARY_LLMS,
} from "@/lib/prompts/config";
import { cn } from "@/lib/utils/cn";
import { copyTextToClipboard } from "@/lib/utils/export";
import type {
  LibraryPrompt,
  PromptDifficulty,
  PromptLibraryCategory,
  PromptLibraryLLM,
  PromptLibrarySort,
  PromptSourceType,
} from "@/types/prompt-library";

const SAVED_PROMPTS_STORAGE_KEY = "skillwick:saved-library-prompts:v1";
const SAVED_PROMPTS_EVENT = "skillwick:saved-library-prompts-change";

function subscribeSaved(onChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const handleStorage = (e: StorageEvent) => {
    if (e.key === SAVED_PROMPTS_STORAGE_KEY) onChange();
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(SAVED_PROMPTS_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(SAVED_PROMPTS_EVENT, onChange);
  };
}

function getSavedSnapshot(): string {
  if (typeof window === "undefined") return "[]";
  try {
    return window.localStorage.getItem(SAVED_PROMPTS_STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function getServerSnapshot(): string {
  return "[]";
}

// Friendly, beginner-readable topic names
const FRIENDLY_CATEGORY_LABEL: Record<PromptLibraryCategory, string> = {
  image: "Images & Art",
  video: "Videos & Reels",
  "web-dev": "Websites",
  "ui-design": "UI Design",
  coding: "Coding",
  writing: "Writing",
  marketing: "Marketing",
  studying: "Studying",
  agents: "AI Agents",
  career: "Jobs & Career",
  analysis: "Research",
  data: "Data & SQL",
  startups: "Startups",
  email: "Emails",
  legal: "Legal",
  productivity: "Productivity",
};

const CATEGORY_ICONS: Record<PromptLibraryCategory, React.ReactNode> = {
  "web-dev": <Globe className="h-3.5 w-3.5" />,
  "ui-design": <Palette className="h-3.5 w-3.5" />,
  image: <ImageIcon className="h-3.5 w-3.5" />,
  video: <Film className="h-3.5 w-3.5" />,
  coding: <Code2 className="h-3.5 w-3.5" />,
  agents: <Bot className="h-3.5 w-3.5" />,
  marketing: <Megaphone className="h-3.5 w-3.5" />,
  startups: <Rocket className="h-3.5 w-3.5" />,
  writing: <PenLine className="h-3.5 w-3.5" />,
  email: <Mail className="h-3.5 w-3.5" />,
  analysis: <BarChart3 className="h-3.5 w-3.5" />,
  data: <Database className="h-3.5 w-3.5" />,
  studying: <BookOpen className="h-3.5 w-3.5" />,
  legal: <Scale className="h-3.5 w-3.5" />,
  productivity: <Zap className="h-3.5 w-3.5" />,
  career: <Briefcase className="h-3.5 w-3.5" />,
};

// Show the 8 most popular topics first; tuck the rest cleanly under "More topics"
const PRIMARY_CATEGORIES: PromptLibraryCategory[] = [
  "image",
  "video",
  "web-dev",
  "ui-design",
  "coding",
  "writing",
  "marketing",
  "studying",
];

const MORE_CATEGORIES: PromptLibraryCategory[] = [
  "agents",
  "career",
  "analysis",
  "data",
  "startups",
  "email",
  "legal",
  "productivity",
];

interface PromptLibraryPanelProps {
  initialPromptSlug?: string | null;
  initialCategory?: string | null;
  initialLlm?: string | null;
  onOpenInEnhancer: (
    prompt: LibraryPrompt,
    resolvedText: string,
    targetLlm: PromptLibraryLLM | "original"
  ) => void;
  onOpenStoryboard?: () => void;
  onToast: (message: string, type?: "success" | "error" | "info") => void;
}

export function PromptLibraryPanel({
  initialPromptSlug,
  initialCategory,
  initialLlm,
  onOpenInEnhancer,
  onOpenStoryboard,
  onToast,
}: PromptLibraryPanelProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState<PromptLibraryCategory | "all">(() => {
    if (
      initialCategory &&
      PROMPT_LIBRARY_CATEGORIES.some((c) => c.id === initialCategory)
    ) {
      return initialCategory as PromptLibraryCategory;
    }
    return "all";
  });
  const [showAllTopics, setShowAllTopics] = useState<boolean>(() => {
    if (!initialCategory) return false;
    return MORE_CATEGORIES.includes(initialCategory as PromptLibraryCategory);
  });
  const [llm, setLlm] = useState<PromptLibraryLLM | "all">(() => {
    if (initialLlm && PROMPT_LIBRARY_LLMS.some((l) => l.id === initialLlm)) {
      return initialLlm as PromptLibraryLLM;
    }
    return "all";
  });
  const [source, setSource] = useState<PromptSourceType | "all">("all");
  const [difficulty, setDifficulty] = useState<PromptDifficulty | "all">("all");
  const [onlyTemplated, setOnlyTemplated] = useState(false);
  const [sort, setSort] = useState<PromptLibrarySort>("all");
  const [onlySaved, setOnlySaved] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);

  const [activePrompt, setActivePrompt] = useState<LibraryPrompt | null>(() =>
    initialPromptSlug ? getLibraryPromptBySlugOrId(initialPromptSlug) : null
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const resultsTopRef = useRef<HTMLDivElement | null>(null);

  const savedIdsRaw = useSyncExternalStore(
    subscribeSaved,
    getSavedSnapshot,
    getServerSnapshot
  );

  const savedIds = useMemo<string[]>(() => {
    try {
      const parsed = JSON.parse(savedIdsRaw);
      return Array.isArray(parsed)
        ? parsed.filter((x): x is string => typeof x === "string")
        : [];
    } catch {
      return [];
    }
  }, [savedIdsRaw]);

  const savedSet = useMemo(() => new Set(savedIds), [savedIds]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName;
      if (activePrompt || tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        return;
      }
      if (e.key === "/") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePrompt]);

  const toggleSave = useCallback(
    (promptId: string) => {
      const exists = savedIds.includes(promptId);
      const next = exists
        ? savedIds.filter((id) => id !== promptId)
        : [...savedIds, promptId];
      try {
        window.localStorage.setItem(SAVED_PROMPTS_STORAGE_KEY, JSON.stringify(next));
        window.dispatchEvent(new Event(SAVED_PROMPTS_EVENT));
      } catch {
        // Ignore storage errors
      }
      onToast(
        exists ? "Removed from Saved." : "Saved! Find it anytime under Saved.",
        exists ? "info" : "success"
      );
    },
    [onToast, savedIds]
  );

  const quickCopy = useCallback(
    async (e: React.MouseEvent, prompt: LibraryPrompt) => {
      e.stopPropagation();
      const ok = await copyTextToClipboard(prompt.prompt);
      if (ok) {
        setCopiedId(prompt.id);
        onToast("Copied! Paste it into your AI app.", "success");
        window.setTimeout(() => {
          setCopiedId((curr) => (curr === prompt.id ? null : curr));
        }, 1600);
      } else {
        onToast("Could not copy automatically. Click Use Prompt to copy.", "error");
      }
    },
    [onToast]
  );

  const catalogResult = useMemo(
    () =>
      queryPromptCatalog({
        q: searchQuery,
        category,
        llm,
        source,
        difficulty,
        onlyTemplated,
        sort,
        onlySaved,
        savedIds,
        page,
        pageSize: 12,
      }),
    [searchQuery, category, llm, source, difficulty, onlyTemplated, sort, onlySaved, savedIds, page]
  );

  const activeFilterCount =
    (llm !== "all" ? 1 : 0) +
    (difficulty !== "all" ? 1 : 0) +
    (source !== "all" ? 1 : 0) +
    (onlyTemplated ? 1 : 0) +
    (sort !== "all" ? 1 : 0);

  const hasAnyFilter =
    Boolean(searchQuery.trim()) ||
    category !== "all" ||
    onlySaved ||
    activeFilterCount > 0;

  const resetAll = () => {
    setSearchQuery("");
    setCategory("all");
    setLlm("all");
    setSource("all");
    setDifficulty("all");
    setOnlyTemplated(false);
    setSort("all");
    setOnlySaved(false);
    setPage(1);
  };

  const changePage = (nextPage: number) => {
    setPage(nextPage);
    resultsTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const visibleTopics = showAllTopics
    ? [...PRIMARY_CATEGORIES, ...MORE_CATEGORIES]
    : PRIMARY_CATEGORIES;

  return (
    <div className="space-y-6">
      {/* 1. Simple, Friendly Welcome Guide (Compact editorial rail on desktop; full guide on mobile) */}
      <section className="rounded-2xl border border-border-subtle bg-surface p-5 sm:p-7 lg:px-6 lg:py-4 lg:bg-[linear-gradient(120deg,rgba(234,88,12,0.06)_0%,rgba(14,18,22,1)_42%,rgba(14,18,22,1)_100%)]">
        <div className="space-y-4 lg:space-y-0 lg:flex lg:items-center lg:justify-between lg:gap-5">
          <div className="space-y-1.5 max-w-2xl lg:space-y-1 lg:min-w-0">
            <div className="flex items-center gap-2.5">
              <h2 className="text-xl sm:text-2xl lg:text-lg font-bold tracking-tight text-ink">
                500+ ready-to-use AI prompts
              </h2>
              <span className="hidden lg:inline-flex items-center rounded-full border border-[#EA580C]/30 bg-[#EA580C]/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#FB923C]">
                Curated &amp; CC0
              </span>
            </div>
            <p className="text-sm lg:text-[13px] text-ink-secondary leading-relaxed">
              Pick a topic, open a prompt, fill in any blanks, and copy it straight into{" "}
              <span className="text-ink">ChatGPT, Claude, Gemini, Image AI, or Video AI</span>.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-2 lg:shrink-0">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 pt-1 lg:pt-0 lg:flex lg:items-center lg:gap-2 order-2 lg:order-1">
              <div className="flex items-center gap-3 rounded-xl border border-border-subtle bg-[#07090B] px-4 py-3 lg:gap-2 lg:px-3 lg:py-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EA580C]/18 font-mono text-xs font-bold text-[#FB923C] lg:h-5 lg:w-5 lg:text-[10px]">
                  1
                </span>
                <span className="text-xs sm:text-sm lg:text-xs text-ink-secondary whitespace-nowrap">
                  <strong className="text-ink">Pick</strong><span className="lg:hidden"> a prompt below</span>
                </span>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-border-subtle bg-[#07090B] px-4 py-3 lg:gap-2 lg:px-3 lg:py-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EA580C]/18 font-mono text-xs font-bold text-[#FB923C] lg:h-5 lg:w-5 lg:text-[10px]">
                  2
                </span>
                <span className="text-xs sm:text-sm lg:text-xs text-ink-secondary whitespace-nowrap">
                  <strong className="text-ink">Fill blanks</strong><span className="lg:hidden"> (if needed)</span>
                </span>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-border-subtle bg-[#07090B] px-4 py-3 lg:gap-2 lg:px-3 lg:py-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EA580C]/18 font-mono text-xs font-bold text-[#FB923C] lg:h-5 lg:w-5 lg:text-[10px]">
                  3
                </span>
                <span className="text-xs sm:text-sm lg:text-xs text-ink-secondary whitespace-nowrap">
                  <strong className="text-ink">Copy &amp; paste</strong><span className="lg:hidden"> into your AI app</span>
                </span>
              </div>
            </div>
            <SkillwickBotRoster size={26} className="shrink-0 self-start lg:self-auto order-1 lg:order-2 lg:ml-1" />
          </div>
        </div>
      </section>

      {/* Featured Story -> Visuals Spotlight Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-[#EA580C]/35 bg-[linear-gradient(110deg,rgba(244,63,94,0.12)_0%,rgba(234,88,12,0.10)_38%,rgba(14,18,22,0.96)_78%)] p-4 sm:px-6 sm:py-4">
        <div className="relative z-10 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F43F5E]/35 bg-[#F43F5E]/15 text-[#FDA4AF]">
              <Film className="h-5 w-5" />
            </div>
            <div className="min-w-0 space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm sm:text-[15px] font-bold tracking-tight text-ink">
                  Story → Visuals Studio
                </h3>
                <span className="inline-flex items-center rounded-full bg-[#EA580C] px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-white">
                  Popular
                </span>
                <span className="hidden md:inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#07090B]/70 px-2 py-0.5 text-[10px] font-medium text-ink-secondary">
                  Images &amp; Video
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-ink-secondary leading-snug">
                Tell a story or concept in plain words and get paste-ready{" "}
                <span className="text-ink font-medium">Image</span> or{" "}
                <span className="text-ink font-medium">timed Video scene</span> prompts for ChatGPT, Gemini, Claude &amp; AGY.
              </p>
            </div>
          </div>

          {onOpenStoryboard ? (
            <button
              type="button"
              onClick={onOpenStoryboard}
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#DC4F08] whitespace-nowrap cursor-pointer"
            >
              Try Story → Visuals
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>
          ) : (
            <Link
              href="/studio?view=storyboard"
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#DC4F08] whitespace-nowrap"
            >
              Try Story → Visuals
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>
      </section>

      {/* 2. Clean Search Bar + Simple Topic Buttons (Zero Clutter!) */}
      <section ref={resultsTopRef} className="scroll-mt-20 space-y-4">
        {/* Search & Quiet Utility Buttons */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <SkillwickBorderBeam borderRadius={12} className="flex-1">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="What do you need help with? (e.g., logo, video, website, resume)"
                aria-label="Search prompts"
                className="h-12 w-full rounded-xl border border-border-subtle bg-surface pl-11 pr-11 text-sm text-ink placeholder:text-ink-muted focus:border-[#EA580C]/70 focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setPage(1);
                  }}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-muted hover:text-ink cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </SkillwickBorderBeam>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowFilters((prev) => !prev)}
              className={cn(
                "inline-flex h-12 items-center gap-2 rounded-xl border px-4 text-sm font-medium transition-colors cursor-pointer",
                showFilters || activeFilterCount > 0
                  ? "border-[#EA580C]/60 bg-[#EA580C]/12 text-ink"
                  : "border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
              )}
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              {activeFilterCount > 0 && (
                <span className="rounded-full bg-[#EA580C] px-2 py-0.5 text-[11px] font-semibold text-white">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setOnlySaved((prev) => !prev);
                setPage(1);
              }}
              className={cn(
                "inline-flex h-12 items-center gap-2 rounded-xl border px-4 text-sm font-medium transition-colors cursor-pointer",
                onlySaved
                  ? "border-[#EA580C] bg-[#EA580C]/15 text-[#FB923C]"
                  : "border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
              )}
            >
              <Bookmark className={cn("h-4 w-4", onlySaved && "fill-current")} />
              Saved{savedIds.length > 0 ? ` (${savedIds.length})` : ""}
            </button>
          </div>
        </div>

        {/* Optional Filters Panel (Hidden by Default for Beginners!) */}
        {showFilters && (
          <div className="grid grid-cols-1 gap-4 rounded-2xl border border-border-subtle bg-surface p-5 sm:grid-cols-2 lg:grid-cols-4">
            <label className="space-y-1.5 text-xs">
              <span className="block font-medium text-ink">Which AI app?</span>
              <select
                value={llm}
                onChange={(e) => {
                  setLlm(e.target.value as PromptLibraryLLM | "all");
                  setPage(1);
                }}
                className="h-10 w-full rounded-lg border border-border-subtle bg-[#07090B] px-3 text-sm text-ink focus:border-border-strong focus:outline-none cursor-pointer"
              >
                <option value="all">Any AI app</option>
                {PROMPT_LIBRARY_LLMS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1.5 text-xs">
              <span className="block font-medium text-ink">Difficulty level</span>
              <select
                value={difficulty}
                onChange={(e) => {
                  setDifficulty(e.target.value as PromptDifficulty | "all");
                  setPage(1);
                }}
                className="h-10 w-full rounded-lg border border-border-subtle bg-[#07090B] px-3 text-sm text-ink focus:border-border-strong focus:outline-none cursor-pointer"
              >
                <option value="all">Any level</option>
                <option value="Starter">Beginner-friendly</option>
                <option value="Pro">Intermediate</option>
                <option value="Expert">Advanced</option>
              </select>
            </label>

            <label className="space-y-1.5 text-xs">
              <span className="block font-medium text-ink">Collection</span>
              <select
                value={source}
                onChange={(e) => {
                  setSource(e.target.value as PromptSourceType | "all");
                  setPage(1);
                }}
                className="h-10 w-full rounded-lg border border-border-subtle bg-[#07090B] px-3 text-sm text-ink focus:border-border-strong focus:outline-none cursor-pointer"
              >
                <option value="all">All prompts ({TOTAL_LIBRARY_PROMPTS_COUNT})</option>
                <option value="skillwick">
                  Recommended by Skillwick ({catalogResult.sourceCounts.skillwick})
                </option>
                <option value="community-cc0">
                  Community library ({catalogResult.sourceCounts["community-cc0"]})
                </option>
              </select>
            </label>

            <label className="space-y-1.5 text-xs">
              <span className="block font-medium text-ink">Sort by</span>
              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value as PromptLibrarySort);
                  setPage(1);
                }}
                className="h-10 w-full rounded-lg border border-border-subtle bg-[#07090B] px-3 text-sm text-ink focus:border-border-strong focus:outline-none cursor-pointer"
              >
                <option value="all">All</option>
                <option value="a-z">A–Z</option>
                <option value="trending">Trending</option>
                <option value="popular">Popular</option>
              </select>
            </label>

            <div className="sm:col-span-2 lg:col-span-4 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-3">
              <label className="inline-flex items-center gap-2.5 text-xs sm:text-sm text-ink-secondary cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={onlyTemplated}
                  onChange={(e) => {
                    setOnlyTemplated(e.target.checked);
                    setPage(1);
                  }}
                  className="h-4 w-4 rounded border-border-strong accent-[#EA580C]"
                />
                Only show prompts with blanks I can fill in
              </label>

              {hasAnyFilter && (
                <button
                  type="button"
                  onClick={resetAll}
                  className="text-xs font-medium text-[#FB923C] hover:underline cursor-pointer"
                >
                  Reset all filters
                </button>
              )}
            </div>
          </div>
        )}

        {/* Liquid Bubble Topic Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <GooeyPills<PromptLibraryCategory | "all">
            items={[
              {
                id: "all",
                label: (
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <Layers className="h-3.5 w-3.5" />
                    All
                  </span>
                ),
              },
              ...visibleTopics.map((topicId) => ({
                id: topicId,
                label: (
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    {CATEGORY_ICONS[topicId]}
                    {FRIENDLY_CATEGORY_LABEL[topicId]}
                  </span>
                ),
              })),
            ]}
            activeId={category}
            onSelect={(next) => {
              setCategory(next === category && next !== "all" ? "all" : next);
              setPage(1);
            }}
            fill="#EA580C"
            radius={999}
            className="rounded-2xl border border-border-subtle bg-surface p-1.5 max-w-full"
            itemsClassName="flex flex-wrap items-center gap-1.5"
            buttonClassName="rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium"
          />

          <button
            type="button"
            onClick={() => setShowAllTopics((prev) => !prev)}
            className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-dashed border-border-strong bg-surface/60 px-3.5 py-2 text-xs sm:text-sm font-medium text-ink-secondary hover:text-ink hover:border-ink-muted transition-colors cursor-pointer"
          >
            {showAllTopics ? "Fewer topics" : "More topics"}
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 transition-transform duration-150",
                showAllTopics && "rotate-180"
              )}
            />
          </button>
        </div>
      </section>

      {/* 3. Clear Status Line + Visible Sort Control */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-0.5">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-xs sm:text-sm text-ink-secondary">
            Showing <strong className="text-ink">{catalogResult.totalMatched}</strong>{" "}
            {catalogResult.totalMatched === 1 ? "prompt" : "prompts"}
            {category !== "all" && (
              <>
                {" "}
                for <strong className="text-ink">{FRIENDLY_CATEGORY_LABEL[category]}</strong>
              </>
            )}
            {llm !== "all" && (
              <>
                {" "}
                on <strong className="text-ink">{LLM_META_BY_ID[llm].shortLabel}</strong>
              </>
            )}
            {onlySaved && (
              <>
                {" "}
                in <strong className="text-ink">Saved</strong>
              </>
            )}
          </p>

          {hasAnyFilter && (
            <button
              type="button"
              onClick={resetAll}
              className="text-xs sm:text-sm font-medium text-[#FB923C] hover:underline cursor-pointer"
            >
              Clear filters
            </button>
          )}
        </div>

        <label className="inline-flex items-center gap-2 text-xs sm:text-sm text-ink-muted shrink-0">
          <span>Sort:</span>
          <select
            aria-label="Sort prompts"
            value={sort}
            onChange={(e) => {
              setSort(e.target.value as PromptLibrarySort);
              setPage(1);
            }}
            className="h-9 rounded-lg border border-border-subtle bg-surface px-2.5 text-xs sm:text-sm font-medium text-ink focus:border-[#EA580C]/70 focus:outline-none cursor-pointer"
          >
            <option value="all">All</option>
            <option value="a-z">A–Z</option>
            <option value="trending">Trending</option>
            <option value="popular">Popular</option>
          </select>
        </label>
      </div>

      {/* 4. Spacious, Easy-to-Read Prompt Cards (3 per row on desktop) */}
      {catalogResult.items.length === 0 ? (
        <div className="rounded-2xl border border-border-subtle bg-surface p-12 text-center space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-border-subtle bg-elevated text-ink-muted">
            {onlySaved ? <Bookmark className="h-5 w-5" /> : <Search className="h-5 w-5" />}
          </div>
          <h3 className="text-base font-semibold text-ink">
            {onlySaved ? "No saved prompts yet" : "No prompts found"}
          </h3>
          <p className="mx-auto max-w-sm text-sm text-ink-secondary">
            {onlySaved
              ? "Tap the bookmark icon on any prompt you like to keep it here."
              : "Try a simpler word or clear your filters to browse all prompts."}
          </p>
          <Button size="sm" variant="outline" onClick={resetAll}>
            Show all prompts
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {catalogResult.items.map((item) => {
            const isSaved = savedSet.has(item.id);
            const isCopied = copiedId === item.id;
            const friendlyTopic = FRIENDLY_CATEGORY_LABEL[item.category];
            const bestFor = LLM_META_BY_ID[item.primaryLlm].shortLabel;
            const desktopSnippet = item.prompt.replace(/\s+/g, " ").trim().slice(0, 125);

            return (
              <article
                key={item.id}
                onClick={() => setActivePrompt(item)}
                className="group flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-5 transition-[border-color,background-color] duration-150 hover:border-border-strong hover:bg-[#11161B] lg:transition-[transform,border-color,background-color,box-shadow] lg:duration-200 lg:hover:-translate-y-0.5 lg:hover:border-[#EA580C]/45 lg:hover:shadow-[0_16px_36px_rgba(0,0,0,0.5),0_0_0_1px_rgba(234,88,12,0.16)] cursor-pointer"
              >
                <div className="space-y-3">
                  {/* Top Row: Plain topic + Recommended badge + Bookmark */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary lg:rounded-md lg:border lg:border-border-subtle lg:bg-[#07090B] lg:px-2 lg:py-1 lg:text-[11px]">
                        {CATEGORY_ICONS[item.category]}
                        {friendlyTopic}
                      </span>
                      {item.source === "skillwick" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#EA580C]/15 px-2 py-0.5 text-[11px] font-medium text-[#FB923C] lg:border lg:border-[#EA580C]/25">
                          <Star className="h-3 w-3 fill-current" />
                          Best pick
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSave(item.id);
                      }}
                      aria-label={isSaved ? "Remove from Saved" : "Save prompt"}
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors cursor-pointer",
                        isSaved
                          ? "bg-[#EA580C]/15 text-[#FB923C]"
                          : "text-ink-muted hover:bg-elevated hover:text-ink"
                      )}
                    >
                      <Bookmark className={cn("h-4 w-4", isSaved && "fill-current")} />
                    </button>
                  </div>

                  {/* Plain Title & Clear Description */}
                  <div className="space-y-1.5">
                    <h3 className="text-base font-semibold leading-snug text-ink group-hover:text-[#FB923C] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm lg:text-[13px] text-ink-secondary leading-relaxed line-clamp-2">
                      {item.summary}
                    </p>
                  </div>

                  {/* Subtle Desktop Prompt Snippet Preview */}
                  <div className="hidden lg:block rounded-lg border border-border-subtle/80 bg-[#07090B]/75 px-3 py-2 font-mono text-[11px] leading-relaxed text-ink-muted line-clamp-2">
                    {desktopSnippet}…
                  </div>

                  {/* Simple Human-Readable Info */}
                  <p className="text-xs text-ink-muted">
                    Best for <span className="text-ink-secondary font-medium">{bestFor}</span>
                    {item.variables.length > 0 && (
                      <>
                        {" "}
                        &middot;{" "}
                        <span className="text-[#FB923C]">
                          {item.variables.length}{" "}
                          {item.variables.length === 1 ? "blank" : "blanks"} to fill
                        </span>
                      </>
                    )}
                  </p>
                </div>

                {/* Clear Primary & Secondary Action Buttons (Refined editorial styling on desktop) */}
                <div className="mt-5 flex items-center gap-2 pt-4 border-t border-border-subtle/70">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActivePrompt(item);
                    }}
                    className="flex-1 rounded-xl bg-[#EA580C] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#DC4F08] lg:rounded-lg lg:py-2 lg:text-[13px] lg:font-semibold lg:bg-[#EA580C]/16 lg:text-[#FDBA74] lg:border lg:border-[#EA580C]/35 lg:group-hover:bg-[#EA580C] lg:group-hover:text-white lg:group-hover:border-[#EA580C] cursor-pointer"
                  >
                    Use Prompt
                  </button>

                  <button
                    type="button"
                    onClick={(e) => void quickCopy(e, item)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border-subtle bg-[#07090B] px-3.5 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:border-border-strong hover:text-ink lg:rounded-lg lg:py-2 lg:text-[13px] cursor-pointer"
                    aria-label={`Copy ${item.title}`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* 5. Clean Pagination */}
      {catalogResult.totalPages > 1 && (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-border-subtle bg-surface px-4 py-3.5">
          <Button
            size="sm"
            variant="outline"
            disabled={catalogResult.page <= 1}
            onClick={() => changePage(catalogResult.page - 1)}
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>
          <span className="text-xs sm:text-sm text-ink-secondary">
            Page <strong className="text-ink">{catalogResult.page}</strong> of{" "}
            <strong className="text-ink">{catalogResult.totalPages}</strong>
          </span>
          <Button
            size="sm"
            variant="outline"
            disabled={catalogResult.page >= catalogResult.totalPages}
            onClick={() => changePage(catalogResult.page + 1)}
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Simple Footer Note */}
      <p className="text-center text-xs text-ink-muted pt-1">
        Includes Skillwick original templates and free public-domain prompts from{" "}
        f/prompts.chat (CC0-1.0).
      </p>

      <PromptDetailModal
        prompt={activePrompt}
        isSaved={activePrompt ? savedSet.has(activePrompt.id) : false}
        onClose={() => setActivePrompt(null)}
        onToggleSave={toggleSave}
        onOpenInEnhancer={(p, resolved, targetLlm) => {
          setActivePrompt(null);
          onOpenInEnhancer(p, resolved, targetLlm);
        }}
        onSelectRelated={(next) => setActivePrompt(next)}
        onToast={onToast}
      />
    </div>
  );
}
