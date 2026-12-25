import type {
  LibraryPrompt,
  PromptCatalogQuery,
  PromptCatalogResult,
  PromptSourceType,
} from "../../types/prompt-library.ts";
import { COMMUNITY_PROMPTS } from "./community-prompts.ts";
import {
  PROMPT_LIBRARY_CATEGORIES,
  PROMPT_LIBRARY_LLMS,
  PROMPT_LIBRARY_TOOLS,
} from "./config.ts";
import { FLAGSHIP_PROMPTS } from "./flagship-prompts.ts";

/**
 * Unified Skillwick Prompt Library
 * Combines Skillwick's 36 original Flagship prompts with 193 curated,
 * CC0-1.0 public-domain community prompts (229 total).
 */
export const ALL_LIBRARY_PROMPTS: LibraryPrompt[] = [
  ...FLAGSHIP_PROMPTS,
  ...COMMUNITY_PROMPTS,
];

export const TOTAL_LIBRARY_PROMPTS_COUNT = ALL_LIBRARY_PROMPTS.length;

const PROMPT_BY_SLUG = new Map<string, LibraryPrompt>(
  ALL_LIBRARY_PROMPTS.map((p) => [p.slug, p])
);

const PROMPT_BY_ID = new Map<string, LibraryPrompt>(
  ALL_LIBRARY_PROMPTS.map((p) => [p.id, p])
);

export function getLibraryPromptBySlugOrId(key: string): LibraryPrompt | null {
  const clean = key.trim();
  return PROMPT_BY_SLUG.get(clean) ?? PROMPT_BY_ID.get(clean) ?? null;
}

export function getFeaturedPrompts(limit = 6): LibraryPrompt[] {
  return ALL_LIBRARY_PROMPTS.filter((p) => p.isFeatured)
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, limit);
}

export function getRelatedPrompts(
  prompt: LibraryPrompt,
  limit = 3
): LibraryPrompt[] {
  return ALL_LIBRARY_PROMPTS.filter((p) => p.id !== prompt.id)
    .map((candidate) => {
      let score = 0;
      if (candidate.category === prompt.category) score += 5;
      if (candidate.primaryLlm === prompt.primaryLlm) score += 2;
      if (candidate.source === "skillwick") score += 2;
      for (const t of candidate.tools) {
        if (prompt.tools.includes(t)) score += 1.5;
      }
      for (const tag of candidate.tags) {
        if (prompt.tags.includes(tag)) score += 1;
      }
      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score || b.candidate.popularity - a.candidate.popularity)
    .slice(0, limit)
    .map((x) => x.candidate);
}

/**
 * Replaces `{{key}}` tokens with user-provided values or defaults.
 * Leaves unfilled placeholders visible if neither value nor default exists.
 */
export function interpolatePromptVariables(
  template: string,
  values: Record<string, string>,
  fallbackDefaults?: Record<string, string>
): string {
  return template.replace(/\{\{\s*([a-zA-Z0-9_-]+)\s*\}\}/g, (match, key) => {
    const userVal = values[key];
    if (typeof userVal === "string" && userVal.trim().length > 0) {
      return userVal;
    }
    const defVal = fallbackDefaults?.[key];
    if (typeof defVal === "string" && defVal.trim().length > 0) {
      return defVal;
    }
    return match;
  });
}

export function estimatePromptTokens(text: string): number {
  const clean = text.trim();
  if (!clean) return 0;
  return Math.max(1, Math.round(clean.length / 4));
}

export function queryPromptCatalog(
  query: PromptCatalogQuery = {}
): PromptCatalogResult {
  const q = (query.q ?? "").trim().toLowerCase();
  const category = query.category ?? "all";
  const llm = query.llm ?? "all";
  const tool = query.tool ?? "all";
  const source = query.source ?? "all";
  const difficulty = query.difficulty ?? "all";
  const sort = query.sort ?? "featured";
  const onlySaved = Boolean(query.onlySaved);
  const savedSet = new Set(query.savedIds ?? []);
  const page = Math.max(1, query.page ?? 1);
  const pageSize = Math.min(60, Math.max(1, query.pageSize ?? 18));

  // Base counts across full catalog (or saved subset when viewing saved)
  const categoryCounts: Record<string, number> = { all: 0 };
  const llmCounts: Record<string, number> = { all: 0 };
  const toolCounts: Record<string, number> = { all: 0 };
  const sourceCounts: Record<PromptSourceType, number> = {
    skillwick: 0,
    "community-cc0": 0,
  };

  for (const c of PROMPT_LIBRARY_CATEGORIES) categoryCounts[c.id] = 0;
  for (const l of PROMPT_LIBRARY_LLMS) llmCounts[l.id] = 0;
  for (const t of PROMPT_LIBRARY_TOOLS) toolCounts[t.id] = 0;

  const basePool = onlySaved
    ? ALL_LIBRARY_PROMPTS.filter((p) => savedSet.has(p.id))
    : ALL_LIBRARY_PROMPTS;

  for (const p of basePool) {
    categoryCounts.all += 1;
    categoryCounts[p.category] = (categoryCounts[p.category] ?? 0) + 1;
    llmCounts.all += 1;
    for (const l of p.llms) llmCounts[l] = (llmCounts[l] ?? 0) + 1;
    toolCounts.all += 1;
    for (const t of p.tools) toolCounts[t] = (toolCounts[t] ?? 0) + 1;
    sourceCounts[p.source] = (sourceCounts[p.source] ?? 0) + 1;
  }

  let matches = basePool.filter((p) => {
    if (category !== "all" && p.category !== category) return false;
    if (llm !== "all" && !p.llms.includes(llm)) return false;
    if (tool !== "all" && !p.tools.includes(tool)) return false;
    if (source !== "all" && p.source !== source) return false;
    if (difficulty !== "all" && p.difficulty !== difficulty) return false;
    if (q) {
      const hay = [
        p.title,
        p.summary,
        p.category,
        p.sourceLabel,
        p.author,
        ...p.tags,
        ...p.llms,
        ...p.tools,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    }
    return true;
  });

  if (sort === "featured") {
    matches = matches.slice().sort((a, b) => {
      if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
      if (a.source !== b.source) return a.source === "skillwick" ? -1 : 1;
      if (a.isTrending !== b.isTrending) return a.isTrending ? -1 : 1;
      return b.popularity - a.popularity || a.title.localeCompare(b.title);
    });
  } else if (sort === "popular") {
    matches = matches
      .slice()
      .sort((a, b) => b.popularity - a.popularity || a.title.localeCompare(b.title));
  } else if (sort === "newest") {
    matches = matches.slice().sort((a, b) => {
      if (a.source !== b.source) return a.source === "skillwick" ? -1 : 1;
      if (a.variables.length !== b.variables.length) {
        return b.variables.length - a.variables.length;
      }
      return b.popularity - a.popularity;
    });
  } else {
    matches = matches.slice().sort((a, b) => a.title.localeCompare(b.title));
  }

  const totalMatched = matches.length;
  const totalPages = Math.max(1, Math.ceil(totalMatched / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    items: matches.slice(start, start + pageSize),
    totalMatched,
    totalCatalog: ALL_LIBRARY_PROMPTS.length,
    page: safePage,
    pageSize,
    totalPages,
    categoryCounts,
    llmCounts,
    toolCounts,
    sourceCounts,
  };
}
