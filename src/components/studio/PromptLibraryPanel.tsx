"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Bookmark,
  BookOpen,
  Bot,
  Briefcase,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  Copy,
  Database,
  Film,
  Globe,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  List,
  Mail,
  Megaphone,
  Palette,
  PenLine,
  Rocket,
  Scale,
  Search,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  Wand2,
  X,
  Zap,
} from "lucide-react";
import { PromptDetailModal } from "@/components/studio/PromptDetailModal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  getLibraryPromptBySlugOrId,
  getRandomLibraryPrompt,
  queryPromptCatalog,
  TOTAL_LIBRARY_PROMPTS_COUNT,
} from "@/lib/prompts/catalog";
import {
  CATEGORY_META_BY_ID,
  LLM_META_BY_ID,
  PROMPT_COLLECTIONS,
  PROMPT_LIBRARY_CATEGORIES,
  PROMPT_LIBRARY_LLMS,
  PROMPT_LIBRARY_TOOLS,
  TOOL_META_BY_ID,
} from "@/lib/prompts/config";
import { cn } from "@/lib/utils/cn";
import { copyTextToClipboard } from "@/lib/utils/export";
import type {
  LibraryPrompt,
  PromptDifficulty,
  PromptLibraryCategory,
  PromptLibraryLLM,
  PromptLibrarySort,
  PromptLibraryTool,
  PromptSourceType,
} from "@/types/prompt-library";

const SAVED_PROMPTS_STORAGE_KEY = "skillwick:saved-library-prompts:v1";
const SAVED_PROMPTS_EVENT = "skillwick:saved-library-prompts-change";
const RECENT_PROMPTS_STORAGE_KEY = "skillwick:recent-library-prompts:v1";
const RECENT_PROMPTS_EVENT = "skillwick:recent-library-prompts-change";

function makeStorageStore(key: string, eventName: string) {
  return {
    subscribe: (onChange: () => void) => {
      if (typeof window === "undefined") return () => {};
      const handleStorage = (e: StorageEvent) => {
        if (e.key === key) onChange();
      };
      window.addEventListener("storage", handleStorage);
      window.addEventListener(eventName, onChange);
      return () => {
        window.removeEventListener("storage", handleStorage);
        window.removeEventListener(eventName, onChange);
      };
    },
    getSnapshot: () => {
      if (typeof window === "undefined") return "[]";
      try {
        return window.localStorage.getItem(key) ?? "[]";
      } catch {
        return "[]";
      }
    },
    getServerSnapshot: () => "[]",
  };
}

const savedStore = makeStorageStore(SAVED_PROMPTS_STORAGE_KEY, SAVED_PROMPTS_EVENT);
const recentStore = makeStorageStore(RECENT_PROMPTS_STORAGE_KEY, RECENT_PROMPTS_EVENT);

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

const CATEGORY_GROUPS: Array<"Build & Create" | "Strategy & Growth" | "Knowledge & Ops"> = [
  "Build & Create",
  "Strategy & Growth",
  "Knowledge & Ops",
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
  onToast: (message: string, type?: "success" | "error" | "info") => void;
}

export function PromptLibraryPanel({
  initialPromptSlug,
  initialCategory,
  initialLlm,
  onOpenInEnhancer,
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
  const [activeCollectionId, setActiveCollectionId] = useState<string | null>(null);
  const [llm, setLlm] = useState<PromptLibraryLLM | "all">(() => {
    if (initialLlm && PROMPT_LIBRARY_LLMS.some((l) => l.id === initialLlm)) {
      return initialLlm as PromptLibraryLLM;
    }
    return "all";
  });
  const [tool, setTool] = useState<PromptLibraryTool | "all">("all");
  const [source, setSource] = useState<PromptSourceType | "all">("all");
  const [difficulty, setDifficulty] = useState<PromptDifficulty | "all">("all");
  const [onlyTemplated, setOnlyTemplated] = useState(false);
  const [sort, setSort] = useState<PromptLibrarySort>("featured");
  const [onlySaved, setOnlySaved] = useState(false);
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);

  const savedIdsRaw = useSyncExternalStore(
    savedStore.subscribe,
    savedStore.getSnapshot,
    savedStore.getServerSnapshot
  );
  const recentIdsRaw = useSyncExternalStore(
    recentStore.subscribe,
    recentStore.getSnapshot,
    recentStore.getServerSnapshot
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

  const recentPrompts = useMemo<LibraryPrompt[]>(() => {
    try {
      const parsed = JSON.parse(recentIdsRaw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter((x): x is string => typeof x === "string")
        .map((id) => getLibraryPromptBySlugOrId(id))
        .filter((p): p is LibraryPrompt => Boolean(p))
        .slice(0, 4);
    } catch {
      return [];
    }
  }, [recentIdsRaw]);

  const [activePrompt, setActivePrompt] = useState<LibraryPrompt | null>(() =>
    initialPromptSlug ? getLibraryPromptBySlugOrId(initialPromptSlug) : null
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const gridTopRef = useRef<HTMLDivElement | null>(null);

  const openPrompt = useCallback((prompt: LibraryPrompt) => {
    setActivePrompt(prompt);
    try {
      const currentRaw = window.localStorage.getItem(RECENT_PROMPTS_STORAGE_KEY) ?? "[]";
      const parsed = JSON.parse(currentRaw);
      const list = Array.isArray(parsed)
        ? parsed.filter((x): x is string => typeof x === "string" && x !== prompt.id)
        : [];
      const next = [prompt.id, ...list].slice(0, 6);
      window.localStorage.setItem(RECENT_PROMPTS_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(RECENT_PROMPTS_EVENT));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleSurpriseMe = useCallback(() => {
    const picked = getRandomLibraryPrompt(undefined, activePrompt?.id);
    openPrompt(picked);
  }, [activePrompt?.id, openPrompt]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName;
      if (activePrompt || tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        return;
      }
      if (e.key === "/") {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key.toLowerCase() === "r" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        handleSurpriseMe();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePrompt, handleSurpriseMe]);

  const savedSet = useMemo(() => new Set(savedIds), [savedIds]);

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
        // Ignore quota errors
      }
      onToast(
        exists ? "Removed from saved prompts." : "Saved to your prompt bookmarks.",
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
        onToast(`Copied "${prompt.title}"`, "success");
        window.setTimeout(() => {
          setCopiedId((curr) => (curr === prompt.id ? null : curr));
        }, 1600);
      } else {
        onToast("Could not copy automatically.", "error");
      }
    },
    [onToast]
  );

  const activeCollection = useMemo(
    () => PROMPT_COLLECTIONS.find((c) => c.id === activeCollectionId) ?? null,
    [activeCollectionId]
  );

  const textLlms = useMemo(
    () => PROMPT_LIBRARY_LLMS.filter((l) => l.kind === "text"),
    []
  );
  const mediaLlms = useMemo(
    () => PROMPT_LIBRARY_LLMS.filter((l) => l.kind === "media"),
    []
  );

  const pageSize = viewMode === "list" ? 24 : 18;

  const catalogResult = useMemo(
    () =>
      queryPromptCatalog({
        q: searchQuery,
        category,
        categories: activeCollection?.categories,
        llm,
        tool,
        source,
        difficulty,
        onlyTemplated,
        sort,
        onlySaved,
        savedIds,
        page,
        pageSize,
      }),
    [
      searchQuery,
      category,
      activeCollection,
      llm,
      tool,
      source,
      difficulty,
      onlyTemplated,
      sort,
      onlySaved,
      savedIds,
      page,
      pageSize,
    ]
  );

  const advancedFilterCount =
    (source !== "all" ? 1 : 0) +
    (difficulty !== "all" ? 1 : 0) +
    (onlyTemplated ? 1 : 0) +
    (sort !== "featured" ? 1 : 0);

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    category !== "all" ||
    Boolean(activeCollection) ||
    llm !== "all" ||
    tool !== "all" ||
    source !== "all" ||
    difficulty !== "all" ||
    onlyTemplated ||
    onlySaved;

  const resetFilters = () => {
    setSearchQuery("");
    setCategory("all");
    setActiveCollectionId(null);
    setLlm("all");
    setTool("all");
    setSource("all");
    setDifficulty("all");
    setOnlyTemplated(false);
    setOnlySaved(false);
    setSort("featured");
    setPage(1);
  };

  const applyCollection = (collectionId: string) => {
    if (activeCollectionId === collectionId) {
      setActiveCollectionId(null);
      setLlm("all");
      setPage(1);
      return;
    }
    const found = PROMPT_COLLECTIONS.find((c) => c.id === collectionId);
    if (!found) return;
    setActiveCollectionId(collectionId);
    setCategory("all");
    setLlm(found.llms && found.llms.length === 1 ? found.llms[0] : "all");
    setTool("all");
    setOnlySaved(false);
    setPage(1);
  };

  const changePage = (nextPage: number) => {
    setPage(nextPage);
    gridTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="space-y-8">
      {/* 1. Calm Editorial Overview & Curated Starter Packs */}
      <section className="rounded-2xl border border-border-subtle bg-surface overflow-hidden">
        <div className="h-[2px] w-full bg-[#EA580C]" aria-hidden="true" />
        <div className="p-5 sm:p-7 space-y-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-ink-muted">
                <Sparkles className="h-3.5 w-3.5 text-[#EA580C]" />
                <span>
                  {TOTAL_LIBRARY_PROMPTS_COUNT} Prompts &middot;{" "}
                  {PROMPT_LIBRARY_CATEGORIES.length} Categories &middot;{" "}
                  {PROMPT_LIBRARY_LLMS.length} AI Engines
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-ink">
                Structured prompts for code, design, image, video &amp; research
              </h2>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Pick a curated pack below or filter by model and output format. Every
                prompt includes live variables, one-click model adaptation, remix tweaks,
                and Plain / Markdown / JSON copy.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <Button
                variant="outline"
                size="sm"
                onClick={handleSurpriseMe}
                title="Shortcut: press R"
              >
                <Shuffle className="h-3.5 w-3.5 text-[#EA580C]" />
                Surprise Me
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setOnlyTemplated((prev) => !prev);
                  setPage(1);
                }}
              >
                {onlyTemplated ? "Showing Fillable Only" : `Fillable Templates (${catalogResult.templatedCount})`}
              </Button>
            </div>
          </div>

          {/* Curated Workflow Collections */}
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
            {PROMPT_COLLECTIONS.map((col) => {
              const active = activeCollectionId === col.id;
              return (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => applyCollection(col.id)}
                  className={cn(
                    "group flex flex-col justify-between gap-2 rounded-xl border p-3.5 text-left transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 cursor-pointer",
                    active
                      ? "border-[#EA580C] bg-[#EA580C]/12"
                      : "border-border-subtle bg-[#07090B] hover:border-border-strong hover:bg-[#0B0F13]"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="h-2 w-2 rounded-full shrink-0"
                      style={{ backgroundColor: col.accentHex }}
                    />
                    {active && (
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#FB923C]">
                        Active
                      </span>
                    )}
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-ink group-hover:text-[#FB923C] transition-colors">
                      {col.label}
                    </div>
                    <div className="text-[11px] text-ink-muted leading-snug line-clamp-2">
                      {col.description}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Spacious Filter Command Center (Cleanly Separated Rows!) */}
      <div
        ref={gridTopRef}
        className="scroll-mt-20 rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6 space-y-5"
      >
        {/* Row A: Search + Primary Actions + View Switcher */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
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
              placeholder="Search image, video, Next.js, UI design, PR review, SEO..."
              aria-label="Search prompt library"
              className="h-11 w-full rounded-xl border border-border-subtle bg-[#07090B] pl-11 pr-14 text-sm text-ink placeholder:text-ink-muted focus:border-[#EA580C]/70 focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20"
            />
            {searchQuery ? (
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
            ) : (
              <kbd className="pointer-events-none hidden sm:inline-block absolute right-3.5 top-1/2 -translate-y-1/2 rounded border border-border-subtle bg-elevated px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
                /
              </kbd>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowMoreFilters((prev) => !prev)}
              className={cn(
                "inline-flex h-11 items-center gap-2 rounded-xl border px-3.5 text-xs font-medium transition-colors cursor-pointer",
                showMoreFilters || advancedFilterCount > 0
                  ? "border-[#EA580C]/60 bg-[#EA580C]/12 text-ink"
                  : "border-border-subtle bg-[#07090B] text-ink-secondary hover:text-ink hover:border-border-strong"
              )}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              More Filters
              {advancedFilterCount > 0 && (
                <span className="rounded-md bg-[#EA580C] px-1.5 py-0.5 font-mono text-[10px] text-white">
                  {advancedFilterCount}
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
                "inline-flex h-11 items-center gap-2 rounded-xl border px-3.5 text-xs font-medium transition-colors cursor-pointer",
                onlySaved
                  ? "border-[#EA580C] bg-[#EA580C]/15 text-[#FB923C]"
                  : "border-border-subtle bg-[#07090B] text-ink-secondary hover:text-ink hover:border-border-strong"
              )}
            >
              <Bookmark className={cn("h-3.5 w-3.5", onlySaved && "fill-current")} />
              Saved ({savedIds.length})
            </button>

            <div className="flex h-11 items-center rounded-xl border border-border-subtle bg-[#07090B] p-1">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-label="Grid view"
                title="Grid view"
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-lg transition-colors cursor-pointer",
                  viewMode === "grid"
                    ? "bg-elevated text-ink"
                    : "text-ink-muted hover:text-ink-secondary"
                )}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                aria-label="List view"
                title="Compact list view"
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-lg transition-colors cursor-pointer",
                  viewMode === "list"
                    ? "bg-elevated text-ink"
                    : "text-ink-muted hover:text-ink-secondary"
                )}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Collapsible Advanced Filters Row */}
        {showMoreFilters && (
          <div className="grid grid-cols-1 gap-3.5 rounded-xl border border-border-subtle bg-[#07090B]/70 p-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="space-y-1.5 text-xs">
              <span className="block font-medium text-ink-muted">Source</span>
              <select
                value={source}
                onChange={(e) => {
                  setSource(e.target.value as PromptSourceType | "all");
                  setPage(1);
                }}
                className="h-10 w-full rounded-lg border border-border-subtle bg-surface px-3 text-xs text-ink focus:border-border-strong focus:outline-none cursor-pointer"
              >
                <option value="all">All Sources ({TOTAL_LIBRARY_PROMPTS_COUNT})</option>
                <option value="skillwick">
                  Skillwick Flagship ({catalogResult.sourceCounts.skillwick})
                </option>
                <option value="community-cc0">
                  CC0 Community ({catalogResult.sourceCounts["community-cc0"]})
                </option>
              </select>
            </label>

            <label className="space-y-1.5 text-xs">
              <span className="block font-medium text-ink-muted">Level</span>
              <select
                value={difficulty}
                onChange={(e) => {
                  setDifficulty(e.target.value as PromptDifficulty | "all");
                  setPage(1);
                }}
                className="h-10 w-full rounded-lg border border-border-subtle bg-surface px-3 text-xs text-ink focus:border-border-strong focus:outline-none cursor-pointer"
              >
                <option value="all">All Levels</option>
                <option value="Starter">Starter</option>
                <option value="Pro">Pro</option>
                <option value="Expert">Expert</option>
              </select>
            </label>

            <label className="space-y-1.5 text-xs">
              <span className="block font-medium text-ink-muted">Sort Order</span>
              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value as PromptLibrarySort);
                  setPage(1);
                }}
                className="h-10 w-full rounded-lg border border-border-subtle bg-surface px-3 text-xs text-ink focus:border-border-strong focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured First</option>
                <option value="popular">Most Popular</option>
                <option value="templated">Most Variables</option>
                <option value="title">Alphabetical (A–Z)</option>
              </select>
            </label>

            <div className="flex items-end">
              <button
                type="button"
                onClick={() => {
                  setOnlyTemplated((prev) => !prev);
                  setPage(1);
                }}
                className={cn(
                  "flex h-10 w-full items-center justify-center gap-2 rounded-lg border px-3 text-xs font-medium transition-colors cursor-pointer",
                  onlyTemplated
                    ? "border-[#EA580C] bg-[#EA580C]/15 text-[#FB923C]"
                    : "border-border-subtle bg-surface text-ink-secondary hover:text-ink hover:border-border-strong"
                )}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                {onlyTemplated ? "Fillable Vars Only: ON" : "Fillable Vars Only: OFF"}
              </button>
            </div>
          </div>
        )}

        {/* Row B: Target AI Model (Generously Spaced, Text vs Media Divided) */}
        <div className="border-t border-border-subtle/80 pt-5 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Target AI Model
            </span>
            {llm !== "all" && (
              <button
                type="button"
                onClick={() => {
                  setLlm("all");
                  setPage(1);
                }}
                className="text-[11px] text-[#FB923C] hover:underline cursor-pointer"
              >
                Show all models
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setLlm("all");
                setPage(1);
              }}
              className={cn(
                "rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer",
                llm === "all"
                  ? "border-[#EA580C] bg-[#EA580C] text-white"
                  : "border-border-subtle bg-[#07090B] text-ink-secondary hover:text-ink hover:border-border-strong"
              )}
            >
              All Models
            </button>

            {textLlms.map((item) => {
              const active = llm === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setLlm(active ? "all" : item.id);
                    setPage(1);
                  }}
                  title={item.models}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-colors cursor-pointer",
                    active
                      ? "border-[#EA580C] bg-[#EA580C]/18 text-ink"
                      : "border-border-subtle bg-[#07090B] text-ink-secondary hover:text-ink hover:border-border-strong"
                  )}
                >
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: item.accentHex }}
                  />
                  <span>{item.shortLabel}</span>
                  <span className="font-mono text-[10px] text-ink-muted">
                    {catalogResult.llmCounts[item.id] ?? 0}
                  </span>
                </button>
              );
            })}

            <span
              className="hidden md:inline-block h-5 w-px bg-border-strong mx-1"
              aria-hidden="true"
            />

            {mediaLlms.map((item) => {
              const active = llm === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setLlm(active ? "all" : item.id);
                    setPage(1);
                  }}
                  title={item.models}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-colors cursor-pointer",
                    active
                      ? "border-[#F97316] bg-[#F97316]/18 text-ink"
                      : "border-border-subtle bg-elevated/45 text-ink-secondary hover:text-ink hover:border-border-strong"
                  )}
                >
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: item.accentHex }}
                  />
                  <span>{item.shortLabel}</span>
                  <span className="font-mono text-[10px] text-ink-muted">
                    {catalogResult.llmCounts[item.id] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Row C: Output Format / Tool Type (Visually Distinct & Clearly Separated!) */}
        <div className="border-t border-border-subtle/80 pt-5 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Output Format &amp; Capability
            </span>
            {tool !== "all" && (
              <button
                type="button"
                onClick={() => {
                  setTool("all");
                  setPage(1);
                }}
                className="text-[11px] text-[#FBBF24] hover:underline cursor-pointer"
              >
                Clear format
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setTool("all");
                setPage(1);
              }}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                tool === "all"
                  ? "border-border-strong bg-elevated text-ink"
                  : "border-border-subtle/70 bg-transparent text-ink-muted hover:text-ink-secondary"
              )}
            >
              Any Format
            </button>
            {PROMPT_LIBRARY_TOOLS.map((t) => {
              const active = tool === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setTool(active ? "all" : t.id);
                    setPage(1);
                  }}
                  title={t.description}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                    active
                      ? "border-[#D97706]/70 bg-[#D97706]/18 text-[#FDE68A]"
                      : "border-border-subtle bg-elevated/35 text-ink-secondary hover:text-ink hover:border-border-strong"
                  )}
                >
                  {t.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Recently Viewed Strip (Subtle, Only Shown When Present) */}
      {recentPrompts.length > 0 && !hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 px-1">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-ink-muted mr-1">
            <Clock className="h-3 w-3" />
            Recent:
          </span>
          {recentPrompts.map((rp) => (
            <button
              key={rp.id}
              type="button"
              onClick={() => openPrompt(rp)}
              className="rounded-lg border border-border-subtle bg-surface px-2.5 py-1 text-xs text-ink-secondary hover:border-border-strong hover:text-ink transition-colors cursor-pointer max-w-[220px] truncate"
            >
              {rp.title}
            </button>
          ))}
        </div>
      )}

      {/* 4. Main Directory Layout: Grouped Sticky Sidebar + Clean Grid/List */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Mobile Category Scroller */}
        <div className="flex lg:hidden items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setActiveCollectionId(null);
              setPage(1);
            }}
            className={cn(
              "whitespace-nowrap inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium shrink-0 cursor-pointer",
              category === "all" && !activeCollection
                ? "border-[#EA580C] bg-[#EA580C]/20 text-ink"
                : "border-border-subtle bg-surface text-ink-secondary"
            )}
          >
            <Layers className="h-3.5 w-3.5" />
            All ({catalogResult.categoryCounts.all ?? 0})
          </button>
          {PROMPT_LIBRARY_CATEGORIES.map((c) => {
            const active = category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setActiveCollectionId(null);
                  setCategory(active ? "all" : c.id);
                  setPage(1);
                }}
                className={cn(
                  "whitespace-nowrap inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium shrink-0 cursor-pointer",
                  active
                    ? "border-[#EA580C] bg-[#EA580C]/20 text-ink"
                    : "border-border-subtle bg-surface text-ink-secondary"
                )}
              >
                {CATEGORY_ICONS[c.id]}
                {c.shortLabel} ({catalogResult.categoryCounts[c.id] ?? 0})
              </button>
            );
          })}
        </div>

        {/* Desktop Grouped Sticky Category Rail */}
        <aside
          aria-label="Prompt categories"
          className="hidden lg:block lg:col-span-3 sticky top-20 rounded-2xl border border-border-subtle bg-surface p-4 space-y-5"
        >
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setActiveCollectionId(null);
              setPage(1);
            }}
            className={cn(
              "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer",
              category === "all" && !activeCollection
                ? "bg-elevated text-ink border border-[#EA580C]/50"
                : "text-ink-secondary hover:bg-elevated/50 hover:text-ink border border-transparent"
            )}
          >
            <span className="inline-flex items-center gap-2">
              <Layers className="h-3.5 w-3.5 text-[#EA580C]" />
              All Prompts
            </span>
            <span className="font-mono text-[11px] text-ink-muted">
              {catalogResult.categoryCounts.all ?? 0}
            </span>
          </button>

          {CATEGORY_GROUPS.map((group) => {
            const items = PROMPT_LIBRARY_CATEGORIES.filter((c) => c.group === group);
            return (
              <div key={group} className="space-y-1">
                <div className="px-3 pb-1 text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                  {group}
                </div>
                {items.map((c) => {
                  const active = category === c.id;
                  const count = catalogResult.categoryCounts[c.id] ?? 0;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setActiveCollectionId(null);
                        setCategory(active ? "all" : c.id);
                        setPage(1);
                      }}
                      className={cn(
                        "flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition-colors cursor-pointer",
                        active
                          ? "bg-elevated text-ink border border-[#EA580C]/45"
                          : "text-ink-secondary hover:bg-elevated/50 hover:text-ink border border-transparent"
                      )}
                    >
                      <span className="inline-flex items-center gap-2.5 min-w-0">
                        <span
                          className="shrink-0"
                          style={{ color: active ? "#FB923C" : c.accentHex }}
                        >
                          {CATEGORY_ICONS[c.id]}
                        </span>
                        <span className="truncate">{c.label}</span>
                      </span>
                      <span className="font-mono text-[11px] text-ink-muted shrink-0 ml-2">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </aside>

        {/* Results Column */}
        <section className="lg:col-span-9 space-y-5">
          {/* Active Filter Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 px-0.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-secondary">
              <span>
                Showing{" "}
                <strong className="font-mono text-ink">
                  {catalogResult.items.length}
                </strong>{" "}
                of{" "}
                <strong className="font-mono text-ink">
                  {catalogResult.totalMatched}
                </strong>{" "}
                prompts
              </span>

              {activeCollection && (
                <button
                  type="button"
                  onClick={() => setActiveCollectionId(null)}
                  className="inline-flex items-center gap-1 rounded-md border border-[#EA580C]/40 bg-[#EA580C]/12 px-2 py-0.5 text-[11px] text-[#FB923C] cursor-pointer"
                >
                  {activeCollection.label}
                  <X className="h-3 w-3" />
                </button>
              )}
              {category !== "all" && (
                <button
                  type="button"
                  onClick={() => setCategory("all")}
                  className="inline-flex items-center gap-1 rounded-md border border-border-strong bg-elevated px-2 py-0.5 text-[11px] text-ink cursor-pointer"
                >
                  {CATEGORY_META_BY_ID[category].shortLabel}
                  <X className="h-3 w-3" />
                </button>
              )}
              {llm !== "all" && (
                <button
                  type="button"
                  onClick={() => setLlm("all")}
                  className="inline-flex items-center gap-1 rounded-md border border-border-strong bg-elevated px-2 py-0.5 text-[11px] text-ink cursor-pointer"
                >
                  {LLM_META_BY_ID[llm].shortLabel}
                  <X className="h-3 w-3" />
                </button>
              )}
              {tool !== "all" && (
                <button
                  type="button"
                  onClick={() => setTool("all")}
                  className="inline-flex items-center gap-1 rounded-md border border-[#D97706]/45 bg-[#D97706]/12 px-2 py-0.5 text-[11px] text-[#FDE68A] cursor-pointer"
                >
                  {TOOL_META_BY_ID[tool].shortLabel}
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-medium text-[#FB923C] hover:underline cursor-pointer"
              >
                Clear all filters
              </button>
            )}
          </div>

          {catalogResult.items.length === 0 ? (
            <div className="rounded-2xl border border-border-subtle bg-surface p-14 text-center space-y-3">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-border-subtle bg-elevated text-ink-muted">
                {onlySaved ? <Bookmark className="h-5 w-5" /> : <Search className="h-5 w-5" />}
              </div>
              <h3 className="text-sm font-semibold text-ink">
                {onlySaved
                  ? "No saved prompts yet"
                  : "No prompts match your current filters"}
              </h3>
              <p className="mx-auto max-w-sm text-xs text-ink-secondary leading-relaxed">
                {onlySaved
                  ? "Bookmark any prompt to build your personal quick-access library."
                  : "Try widening your search, switching back to All Models, or resetting filters."}
              </p>
              <Button size="sm" variant="outline" onClick={resetFilters}>
                Reset Filters
              </Button>
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {catalogResult.items.map((item) => {
                const isSaved = savedSet.has(item.id);
                const isCopied = copiedId === item.id;
                const catMeta = CATEGORY_META_BY_ID[item.category];
                const primaryMeta = LLM_META_BY_ID[item.primaryLlm];
                return (
                  <motion.article
                    key={item.id}
                    layout="position"
                    onClick={() => openPrompt(item)}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border-subtle bg-surface transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:bg-[#11161B] cursor-pointer"
                  >
                    {item.source === "skillwick" && (
                      <div className="h-[2px] w-full bg-[#EA580C]/85" aria-hidden="true" />
                    )}

                    <div className="flex-1 p-5 space-y-3.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-ink-secondary">
                            <span style={{ color: catMeta.accentHex }}>
                              {CATEGORY_ICONS[item.category]}
                            </span>
                            {catMeta.shortLabel}
                          </span>
                          {item.source === "skillwick" ? (
                            <Badge variant="accent" className="text-[10px] px-1.5 py-0">
                              Flagship
                            </Badge>
                          ) : item.isTrending ? (
                            <span className="inline-flex items-center gap-0.5 text-[10px] font-medium text-[#FBBF24]">
                              <TrendingUp className="h-3 w-3" />
                              Hot
                            </span>
                          ) : null}
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSave(item.id);
                          }}
                          aria-label={isSaved ? "Remove bookmark" : "Save prompt"}
                          className={cn(
                            "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer",
                            isSaved
                              ? "border-[#EA580C]/50 bg-[#EA580C]/15 text-[#FB923C]"
                              : "border-transparent text-ink-muted hover:border-border-subtle hover:bg-elevated hover:text-ink"
                          )}
                        >
                          <Bookmark className={cn("h-3.5 w-3.5", isSaved && "fill-current")} />
                        </button>
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="text-[15px] font-semibold leading-snug text-ink group-hover:text-[#FB923C] transition-colors line-clamp-2">
                          {item.title}
                        </h3>
                        <p className="text-xs text-ink-secondary leading-relaxed line-clamp-2">
                          {item.summary}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1 text-[11px] text-ink-muted">
                        <span className="inline-flex items-center gap-1.5 font-medium text-ink-secondary">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: primaryMeta.accentHex }}
                          />
                          {primaryMeta.shortLabel}
                        </span>
                        <div className="flex items-center gap-2 font-mono text-[10px]">
                          {item.variables.length > 0 && (
                            <span className="text-[#FB923C]">
                              {item.variables.length} var{item.variables.length > 1 ? "s" : ""}
                            </span>
                          )}
                          <span>~{item.estimatedTokens}t</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-border-subtle/80 bg-[#07090B]/55 px-4 py-2.5">
                      <button
                        type="button"
                        onClick={(e) => void quickCopy(e, item)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-elevated/70 px-2.5 py-1.5 text-[11px] font-medium text-ink-secondary hover:border-border-strong hover:text-ink transition-colors cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-400" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenInEnhancer(item, item.prompt, "original");
                        }}
                        className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-medium text-ink-secondary hover:bg-elevated hover:text-[#FB923C] transition-colors cursor-pointer"
                      >
                        <Wand2 className="h-3 w-3" />
                        Enhance
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          ) : (
            /* Clean Compact List View */
            <div className="overflow-hidden rounded-2xl border border-border-subtle bg-surface divide-y divide-border-subtle/80">
              {catalogResult.items.map((item) => {
                const isSaved = savedSet.has(item.id);
                const isCopied = copiedId === item.id;
                const catMeta = CATEGORY_META_BY_ID[item.category];
                const primaryMeta = LLM_META_BY_ID[item.primaryLlm];
                return (
                  <div
                    key={item.id}
                    onClick={() => openPrompt(item)}
                    className="group flex flex-col gap-3 p-4 transition-colors hover:bg-[#11161B] sm:flex-row sm:items-center sm:justify-between cursor-pointer"
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-secondary"
                        >
                          <span style={{ color: catMeta.accentHex }}>
                            {CATEGORY_ICONS[item.category]}
                          </span>
                          {catMeta.shortLabel}
                        </span>
                        {item.source === "skillwick" && (
                          <Badge variant="accent" className="text-[10px] px-1.5 py-0">
                            Flagship
                          </Badge>
                        )}
                        <span className="inline-flex items-center gap-1 text-[11px] text-ink-muted">
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: primaryMeta.accentHex }}
                          />
                          {primaryMeta.shortLabel}
                        </span>
                        {item.variables.length > 0 && (
                          <span className="font-mono text-[10px] text-[#FB923C]">
                            {item.variables.length} vars
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm font-semibold text-ink group-hover:text-[#FB923C] transition-colors truncate">
                        {item.title}
                      </h3>
                      <p className="text-xs text-ink-secondary line-clamp-1">
                        {item.summary}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleSave(item.id);
                        }}
                        aria-label={isSaved ? "Remove bookmark" : "Save prompt"}
                        className={cn(
                          "flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer",
                          isSaved
                            ? "border-[#EA580C]/50 bg-[#EA580C]/15 text-[#FB923C]"
                            : "border-border-subtle text-ink-muted hover:text-ink"
                        )}
                      >
                        <Bookmark className={cn("h-3.5 w-3.5", isSaved && "fill-current")} />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => void quickCopy(e, item)}
                        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border-subtle bg-elevated/70 px-3 text-xs font-medium text-ink-secondary hover:border-border-strong hover:text-ink transition-colors cursor-pointer"
                      >
                        {isCopied ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        {isCopied ? "Copied" : "Copy"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {catalogResult.totalPages > 1 && (
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-border-subtle bg-surface px-4 py-3">
              <Button
                size="sm"
                variant="outline"
                disabled={catalogResult.page <= 1}
                onClick={() => changePage(catalogResult.page - 1)}
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </Button>
              <span className="text-xs font-mono text-ink-secondary">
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

          <p className="px-1 text-[11px] text-ink-muted leading-relaxed">
            Includes {catalogResult.sourceCounts.skillwick} original Skillwick Flagship
            prompts plus {catalogResult.sourceCounts["community-cc0"]} curated community
            prompts sourced from the public-domain{" "}
            <a
              href="https://github.com/f/prompts.chat"
              target="_blank"
              rel="noopener noreferrer"
              className="link-editorial text-ink-secondary hover:text-ink"
            >
              f/prompts.chat
            </a>{" "}
            dataset (CC0-1.0). Press <kbd className="rounded border border-border-subtle bg-elevated px-1 font-mono text-[10px]">/</kbd>{" "}
            to search or <kbd className="rounded border border-border-subtle bg-elevated px-1 font-mono text-[10px]">R</kbd>{" "}
            for a random flagship prompt.
          </p>
        </section>
      </div>

      <PromptDetailModal
        prompt={activePrompt}
        isSaved={activePrompt ? savedSet.has(activePrompt.id) : false}
        onClose={() => setActivePrompt(null)}
        onToggleSave={toggleSave}
        onOpenInEnhancer={(p, resolved, targetLlm) => {
          setActivePrompt(null);
          onOpenInEnhancer(p, resolved, targetLlm);
        }}
        onSelectRelated={(next) => openPrompt(next)}
        onToast={onToast}
      />
    </div>
  );
}
