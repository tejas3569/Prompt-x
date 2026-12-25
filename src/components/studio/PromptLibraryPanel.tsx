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
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Database,
  Flame,
  Image as ImageIcon,
  Layers,
  Mail,
  Megaphone,
  Palette,
  PenLine,
  Rocket,
  Scale,
  Search,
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
  getFeaturedPrompts,
  getLibraryPromptBySlugOrId,
  queryPromptCatalog,
  TOTAL_LIBRARY_PROMPTS_COUNT,
} from "@/lib/prompts/catalog";
import {
  CATEGORY_META_BY_ID,
  LLM_META_BY_ID,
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

function subscribeSavedPrompts(onChange: () => void) {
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

function getSavedPromptsRawSnapshot(): string {
  if (typeof window === "undefined") return "[]";
  try {
    return window.localStorage.getItem(SAVED_PROMPTS_STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function getSavedPromptsServerSnapshot(): string {
  return "[]";
}

const CATEGORY_ICONS: Record<PromptLibraryCategory, React.ReactNode> = {
  coding: <Code2 className="h-3.5 w-3.5" />,
  analysis: <BarChart3 className="h-3.5 w-3.5" />,
  marketing: <Megaphone className="h-3.5 w-3.5" />,
  writing: <PenLine className="h-3.5 w-3.5" />,
  startups: <Rocket className="h-3.5 w-3.5" />,
  email: <Mail className="h-3.5 w-3.5" />,
  legal: <Scale className="h-3.5 w-3.5" />,
  studying: <BookOpen className="h-3.5 w-3.5" />,
  design: <Palette className="h-3.5 w-3.5" />,
  image: <ImageIcon className="h-3.5 w-3.5" />,
  data: <Database className="h-3.5 w-3.5" />,
  productivity: <Zap className="h-3.5 w-3.5" />,
};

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
  const [llm, setLlm] = useState<PromptLibraryLLM | "all">(() => {
    if (initialLlm && PROMPT_LIBRARY_LLMS.some((l) => l.id === initialLlm)) {
      return initialLlm as PromptLibraryLLM;
    }
    return "all";
  });
  const [tool, setTool] = useState<PromptLibraryTool | "all">("all");
  const [source, setSource] = useState<PromptSourceType | "all">("all");
  const [difficulty, setDifficulty] = useState<PromptDifficulty | "all">("all");
  const [sort, setSort] = useState<PromptLibrarySort>("featured");
  const [onlySaved, setOnlySaved] = useState(false);
  const [page, setPage] = useState(1);

  const savedIdsRaw = useSyncExternalStore(
    subscribeSavedPrompts,
    getSavedPromptsRawSnapshot,
    getSavedPromptsServerSnapshot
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

  const [activePrompt, setActivePrompt] = useState<LibraryPrompt | null>(() =>
    initialPromptSlug ? getLibraryPromptBySlugOrId(initialPromptSlug) : null
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const gridTopRef = useRef<HTMLDivElement | null>(null);

  // Keyboard shortcut: press `/` outside inputs to focus search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        !activePrompt &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA" &&
        document.activeElement?.tagName !== "SELECT"
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePrompt]);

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

  const catalogResult = useMemo(
    () =>
      queryPromptCatalog({
        q: searchQuery,
        category,
        llm,
        tool,
        source,
        difficulty,
        sort,
        onlySaved,
        savedIds,
        page,
        pageSize: 18,
      }),
    [searchQuery, category, llm, tool, source, difficulty, sort, onlySaved, savedIds, page]
  );

  const featuredSpotlight = useMemo(() => getFeaturedPrompts(3), []);

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    category !== "all" ||
    llm !== "all" ||
    tool !== "all" ||
    source !== "all" ||
    difficulty !== "all" ||
    onlySaved;

  const resetFilters = () => {
    setSearchQuery("");
    setCategory("all");
    setLlm("all");
    setTool("all");
    setSource("all");
    setDifficulty("all");
    setOnlySaved(false);
    setSort("featured");
    setPage(1);
  };

  const changePage = (nextPage: number) => {
    setPage(nextPage);
    gridTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="space-y-6">
      {/* Compact Stats & Spotlight Strip */}
      <section className="rounded-2xl border border-border-subtle bg-surface overflow-hidden">
        <div className="h-[2px] w-full bg-[#EA580C]" aria-hidden="true" />
        <div className="p-4 sm:p-6 space-y-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-1.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-[#07090B] px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-ink-secondary">
                <Sparkles className="h-3 w-3 text-[#EA580C]" />
                Curated Multi-LLM Prompt Library
              </div>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-ink">
                Copy-ready prompts engineered for every major LLM
              </h2>
              <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                Browse {TOTAL_LIBRARY_PROMPTS_COUNT} curated prompts with live variable
                filling, one-click model adaptation (Claude XML, ChatGPT, Gemini, DeepSeek,
                Perplexity, Grok, Copilot &amp; Llama), and instant handoff to Skillwick
                Enhancer.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 shrink-0">
              <div className="rounded-xl border border-border-subtle bg-[#07090B] px-3 py-2">
                <div className="text-base font-bold font-mono tabular-nums text-ink">
                  {TOTAL_LIBRARY_PROMPTS_COUNT}
                </div>
                <div className="text-[11px] text-ink-muted">Prompts</div>
              </div>
              <div className="rounded-xl border border-border-subtle bg-[#07090B] px-3 py-2">
                <div className="text-base font-bold font-mono tabular-nums text-[#FB923C]">
                  {catalogResult.sourceCounts.skillwick}
                </div>
                <div className="text-[11px] text-ink-muted">Flagship</div>
              </div>
              <div className="rounded-xl border border-border-subtle bg-[#07090B] px-3 py-2">
                <div className="text-base font-bold font-mono tabular-nums text-ink">
                  {PROMPT_LIBRARY_LLMS.length}
                </div>
                <div className="text-[11px] text-ink-muted">LLMs</div>
              </div>
              <div className="rounded-xl border border-border-subtle bg-[#07090B] px-3 py-2">
                <div className="text-base font-bold font-mono tabular-nums text-ink">
                  {PROMPT_LIBRARY_CATEGORIES.length}
                </div>
                <div className="text-[11px] text-ink-muted">Categories</div>
              </div>
            </div>
          </div>

          {/* Spotlight Flagship Trio (only shown when no heavy filter is active) */}
          {!hasActiveFilters && page === 1 && (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3 pt-1">
              {featuredSpotlight.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActivePrompt(item)}
                  className="group relative flex flex-col justify-between gap-2.5 rounded-xl border border-border-subtle bg-[#07090B] p-4 text-left transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#EA580C]/50 hover:bg-[#0B0F13] cursor-pointer"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-[#FB923C]">
                        <Flame className="h-3 w-3" />
                        Featured
                      </span>
                      <span className="text-[11px] font-mono text-ink-muted">
                        {CATEGORY_META_BY_ID[item.category].shortLabel}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-ink group-hover:text-[#FB923C] transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-ink-secondary line-clamp-2 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-ink-muted pt-1 border-t border-border-subtle/70">
                    <span>{item.variables.length} live variables</span>
                    <span className="font-medium text-ink-secondary group-hover:text-ink">
                      Customize &rarr;
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Search & Filter Toolbar */}
      <div
        ref={gridTopRef}
        className="scroll-mt-20 rounded-2xl border border-border-subtle bg-surface p-3.5 sm:p-4 space-y-3"
      >
        <div className="flex flex-col gap-2.5 md:flex-row md:items-center">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search prompts by title, role, category, tag, or LLM..."
              aria-label="Search prompt library"
              className="h-10 w-full rounded-xl border border-border-subtle bg-[#07090B] pl-10 pr-16 text-sm text-ink placeholder:text-ink-muted focus:border-[#EA580C]/70 focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setPage(1);
                }}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-muted hover:text-ink cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <kbd className="pointer-events-none hidden sm:inline-block absolute right-3 top-1/2 -translate-y-1/2 rounded border border-border-subtle bg-elevated px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
                /
              </kbd>
            )}
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <select
              aria-label="Filter by source"
              value={source}
              onChange={(e) => {
                setSource(e.target.value as PromptSourceType | "all");
                setPage(1);
              }}
              className="h-10 rounded-xl border border-border-subtle bg-[#07090B] px-3 text-xs text-ink focus:border-border-strong focus:outline-none cursor-pointer"
            >
              <option value="all">All Sources ({TOTAL_LIBRARY_PROMPTS_COUNT})</option>
              <option value="skillwick">
                Skillwick Flagship ({catalogResult.sourceCounts.skillwick})
              </option>
              <option value="community-cc0">
                CC0 Community ({catalogResult.sourceCounts["community-cc0"]})
              </option>
            </select>

            <select
              aria-label="Filter by difficulty"
              value={difficulty}
              onChange={(e) => {
                setDifficulty(e.target.value as PromptDifficulty | "all");
                setPage(1);
              }}
              className="h-10 rounded-xl border border-border-subtle bg-[#07090B] px-3 text-xs text-ink focus:border-border-strong focus:outline-none cursor-pointer"
            >
              <option value="all">All Levels</option>
              <option value="Starter">Starter</option>
              <option value="Pro">Pro</option>
              <option value="Expert">Expert</option>
            </select>

            <select
              aria-label="Sort prompts"
              value={sort}
              onChange={(e) => {
                setSort(e.target.value as PromptLibrarySort);
                setPage(1);
              }}
              className="h-10 rounded-xl border border-border-subtle bg-[#07090B] px-3 text-xs text-ink focus:border-border-strong focus:outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="popular">Sort: Popular</option>
              <option value="newest">Sort: Most Templated</option>
              <option value="title">Sort: A–Z</option>
            </select>

            <button
              type="button"
              onClick={() => {
                setOnlySaved((prev) => !prev);
                setPage(1);
              }}
              className={cn(
                "inline-flex h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-medium transition-colors cursor-pointer",
                onlySaved
                  ? "border-[#EA580C] bg-[#EA580C]/15 text-[#FB923C]"
                  : "border-border-subtle bg-[#07090B] text-ink-secondary hover:text-ink hover:border-border-strong"
              )}
            >
              <Bookmark className={cn("h-3.5 w-3.5", onlySaved && "fill-current")} />
              Saved ({savedIds.length})
            </button>
          </div>
        </div>

        {/* LLM Platform Pill Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:thin]">
          <button
            type="button"
            onClick={() => {
              setLlm("all");
              setPage(1);
            }}
            className={cn(
              "whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer shrink-0",
              llm === "all"
                ? "border-[#EA580C] bg-[#EA580C] text-white"
                : "border-border-subtle bg-elevated/50 text-ink-secondary hover:text-ink hover:border-border-strong"
            )}
          >
            All LLMs
          </button>
          {PROMPT_LIBRARY_LLMS.map((item) => {
            const active = llm === item.id;
            const count = catalogResult.llmCounts[item.id] ?? 0;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setLlm(active ? "all" : item.id);
                  setPage(1);
                }}
                className={cn(
                  "inline-flex whitespace-nowrap items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer shrink-0",
                  active
                    ? "border-[#EA580C] bg-[#EA580C]/20 text-ink"
                    : "border-border-subtle bg-elevated/45 text-ink-secondary hover:text-ink hover:border-border-strong"
                )}
              >
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: item.accentHex }}
                />
                <span>{item.shortLabel}</span>
                <span className="font-mono text-[10px] text-ink-muted">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Specialized Tool Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:thin]">
          <span className="text-[10px] font-mono uppercase tracking-wider text-ink-muted pr-1 shrink-0">
            Format:
          </span>
          <button
            type="button"
            onClick={() => {
              setTool("all");
              setPage(1);
            }}
            className={cn(
              "whitespace-nowrap rounded-md border px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer shrink-0",
              tool === "all"
                ? "border-border-strong bg-elevated text-ink"
                : "border-transparent text-ink-muted hover:text-ink-secondary"
            )}
          >
            Any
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
                  "whitespace-nowrap rounded-md border px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer shrink-0",
                  active
                    ? "border-[#D97706]/60 bg-[#D97706]/15 text-[#FDE68A]"
                    : "border-border-subtle/60 bg-elevated/30 text-ink-secondary hover:text-ink hover:border-border-strong"
                )}
              >
                {t.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Layout: Sticky Category Rail (desktop) + Prompt Card Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-start">
        {/* Mobile Category Scroller */}
        <div className="flex lg:hidden items-center gap-1.5 overflow-x-auto pb-1 [scrollbar-width:thin]">
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setPage(1);
            }}
            className={cn(
              "whitespace-nowrap inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium shrink-0 cursor-pointer",
              category === "all"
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
                  setCategory(active ? "all" : c.id);
                  setPage(1);
                }}
                className={cn(
                  "whitespace-nowrap inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium shrink-0 cursor-pointer",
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

        {/* Desktop Sticky Category Rail */}
        <aside
          aria-label="Prompt categories"
          className="hidden lg:block lg:col-span-3 sticky top-20 rounded-2xl border border-border-subtle bg-surface p-3 space-y-1"
        >
          <div className="px-2.5 pb-2 pt-1 text-[11px] font-mono uppercase tracking-wider text-ink-muted">
            Categories
          </div>
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setPage(1);
            }}
            className={cn(
              "flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer",
              category === "all"
                ? "bg-elevated text-ink border border-border-strong"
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

          {PROMPT_LIBRARY_CATEGORIES.map((c) => {
            const active = category === c.id;
            const count = catalogResult.categoryCounts[c.id] ?? 0;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setCategory(active ? "all" : c.id);
                  setPage(1);
                }}
                className={cn(
                  "flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer",
                  active
                    ? "bg-elevated text-ink border border-[#EA580C]/45"
                    : "text-ink-secondary hover:bg-elevated/50 hover:text-ink border border-transparent"
                )}
              >
                <span className="inline-flex items-center gap-2 min-w-0">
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
        </aside>

        {/* Prompt Grid */}
        <section className="lg:col-span-9 space-y-4">
          {/* Result Summary Line */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
            <p className="text-xs text-ink-secondary">
              Showing{" "}
              <span className="font-mono font-semibold text-ink">
                {catalogResult.items.length}
              </span>{" "}
              of{" "}
              <span className="font-mono font-semibold text-ink">
                {catalogResult.totalMatched}
              </span>{" "}
              prompts
              {category !== "all" && (
                <span>
                  {" "}
                  in <strong className="text-ink">{CATEGORY_META_BY_ID[category].label}</strong>
                </span>
              )}
              {llm !== "all" && (
                <span>
                  {" "}
                  for <strong className="text-ink">{LLM_META_BY_ID[llm].label}</strong>
                </span>
              )}
              {tool !== "all" && (
                <span>
                  {" "}
                  · <strong className="text-ink">{TOOL_META_BY_ID[tool].label}</strong>
                </span>
              )}
            </p>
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
            <div className="rounded-2xl border border-border-subtle bg-surface p-12 text-center space-y-3">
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
                  ? "Click the bookmark icon on any prompt card to build your personal quick-access shelf."
                  : "Try widening your search term, switching back to All LLMs, or resetting filters."}
              </p>
              <Button size="sm" variant="outline" onClick={resetFilters}>
                Reset Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
              {catalogResult.items.map((item) => {
                const isSaved = savedSet.has(item.id);
                const isCopied = copiedId === item.id;
                const catMeta = CATEGORY_META_BY_ID[item.category];
                return (
                  <motion.article
                    key={item.id}
                    layout="position"
                    onClick={() => setActivePrompt(item)}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border-subtle bg-surface transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:bg-[#11161B] cursor-pointer"
                  >
                    {/* Subtle flagship hairline indicator */}
                    {item.source === "skillwick" && (
                      <div
                        className="h-[2px] w-full bg-[#EA580C]/85"
                        aria-hidden="true"
                      />
                    )}

                    <div className="flex-1 p-4 space-y-3">
                      {/* Card Top Meta */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                          <span
                            className="inline-flex items-center gap-1 rounded-md border border-border-subtle bg-[#07090B] px-2 py-0.5 text-[10px] font-medium text-ink-secondary"
                          >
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

                      {/* Title & Summary */}
                      <div className="space-y-1.5">
                        <h3 className="text-sm font-semibold leading-snug text-ink group-hover:text-[#FB923C] transition-colors line-clamp-2">
                          {item.title}
                        </h3>
                        <p className="text-xs text-ink-secondary leading-relaxed line-clamp-3">
                          {item.summary}
                        </p>
                      </div>

                      {/* LLM dots + meta */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <div className="flex items-center gap-1" title={`Works with: ${item.llms.map((l) => LLM_META_BY_ID[l].shortLabel).join(", ")}`}>
                          {item.llms.slice(0, 5).map((llmId) => (
                            <span
                              key={llmId}
                              className="h-2 w-2 rounded-full ring-1 ring-black/40"
                              style={{ backgroundColor: LLM_META_BY_ID[llmId].accentHex }}
                              title={LLM_META_BY_ID[llmId].label}
                            />
                          ))}
                          <span className="ml-1 text-[10px] font-mono text-ink-muted">
                            {LLM_META_BY_ID[item.primaryLlm].shortLabel}
                            {item.llms.length > 1 ? ` +${item.llms.length - 1}` : ""}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 text-[10px] font-mono text-ink-muted">
                          {item.variables.length > 0 && (
                            <span className="rounded bg-[#EA580C]/12 px-1.5 py-0.5 text-[#FB923C]">
                              {item.variables.length} var{item.variables.length > 1 ? "s" : ""}
                            </span>
                          )}
                          <span>~{item.estimatedTokens}t</span>
                        </div>
                      </div>
                    </div>

                    {/* Card Footer Actions */}
                    <div className="flex items-center justify-between gap-2 border-t border-border-subtle/80 bg-[#07090B]/60 px-3.5 py-2.5">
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
                        title="Load this prompt into Skillwick AI Enhancer"
                      >
                        <Wand2 className="h-3 w-3" />
                        Enhance
                      </button>
                    </div>
                  </motion.article>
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

          {/* Attribution Footer */}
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
            dataset (CC0-1.0). Every prompt adapts cleanly across Claude, ChatGPT, Gemini,
            DeepSeek, Perplexity, Grok, Microsoft Copilot, and Llama/Mistral.
          </p>
        </section>
      </div>

      {/* Interactive Variable Filler & Multi-LLM Modal */}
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
