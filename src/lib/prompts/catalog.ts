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
import { FLAGSHIP_EXTRA_PROMPTS } from "./flagship-extra.ts";
import { FLAGSHIP_PROMPTS } from "./flagship-prompts.ts";

/**
 * Unified Skillwick Prompt Library
 * Combines 56 original Skillwick Flagship prompts with 437 curated
 * CC0-1.0 public-domain community prompts across 16 domains (493 total).
 */
export const ALL_LIBRARY_PROMPTS: LibraryPrompt[] = [
  ...FLAGSHIP_PROMPTS,
  ...FLAGSHIP_EXTRA_PROMPTS,
  ...COMMUNITY_PROMPTS,
];

export const ALL_FLAGSHIP_PROMPTS: LibraryPrompt[] = [
  ...FLAGSHIP_PROMPTS,
  ...FLAGSHIP_EXTRA_PROMPTS,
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

export function getRandomLibraryPrompt(
  pool: LibraryPrompt[] = ALL_FLAGSHIP_PROMPTS,
  excludeId?: string
): LibraryPrompt {
  const candidates = excludeId ? pool.filter((p) => p.id !== excludeId) : pool;
  const source = candidates.length > 0 ? candidates : ALL_LIBRARY_PROMPTS;
  const idx = Math.floor(Math.random() * source.length);
  return source[idx];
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

export function formatPromptForCopy(
  promptText: string,
  format: "plain" | "markdown" | "json",
  meta?: { title: string; category: string; llm: string }
): string {
  const clean = promptText.trim();
  if (format === "plain") return clean;
  if (format === "markdown") {
    const header = meta
      ? `# ${meta.title}\n\n> Category: \`${meta.category}\` · Target: \`${meta.llm}\`\n\n`
      : "";
    return `${header}${clean}\n`;
  }
  return JSON.stringify(
    {
      role: "user",
      content: clean,
      ...(meta
        ? {
            metadata: {
              title: meta.title,
              category: meta.category,
              target: meta.llm,
            },
          }
        : {}),
    },
    null,
    2
  );
}

export function estimatePromptTokens(text: string): number {
  const clean = text.trim();
  if (!clean) return 0;
  return Math.max(1, Math.round(clean.length / 4));
}

const TRENDING_CATEGORY_BOOST: Record<string, number> = {
  video: 34,
  image: 30,
  agents: 28,
  "web-dev": 22,
  "ui-design": 20,
  marketing: 14,
  startups: 12,
  coding: 10,
  data: 8,
  career: 8,
  email: 6,
  writing: 4,
  analysis: 6,
  studying: 4,
  productivity: 4,
  legal: 2,
};

const TRENDING_TITLE_RE =
  /\b(2026|veo|sora|runway|agy|short|shorts|reel|reels|viral|youtube|explainer|agent|mcp|automation|n8n|zapier|vibecod|next\.?js|artifact|tailwind|motion|3d|isometric|poster|thumbnail|carousel|hook|ai workflow|system prompt|llm)\b/i;

const TRENDING_TOOL_BOOST = new Set([
  "video-script",
  "image-gen",
  "artifacts",
  "ui-motion",
]);

function computeTrendingScore(p: LibraryPrompt): number {
  let score = 0;
  // Momentum category weight (video/image/agents/modern web lead right now)
  score += TRENDING_CATEGORY_BOOST[p.category] ?? 0;
  // Explicit trending flag
  if (p.isTrending) score += 20;
  // Hot 2026 topic keywords in title
  if (TRENDING_TITLE_RE.test(p.title)) score += 16;
  // Media & interactive output formats
  for (const t of p.tools) {
    if (TRENDING_TOOL_BOOST.has(t)) score += 7;
  }
  // Fillable templates get shared & reused far more
  score += Math.min(18, p.variables.length * 6);
  // Slight tie-breaker from quality popularity (kept small so it diverges from Popular)
  score += Math.round(p.popularity * 0.2);
  // Keep community & flagship mixed genuinely when momentum is high
  if (p.source === "community-cc0" && p.variables.length >= 2) score += 5;
  return score;
}

const EVERGREEN_POPULAR_BOOST: Record<string, number> = {
  coding: 14,
  writing: 14,
  studying: 13,
  productivity: 13,
  career: 12,
  analysis: 12,
  email: 11,
  marketing: 10,
  data: 10,
  "web-dev": 8,
  "ui-design": 7,
  startups: 7,
  legal: 6,
  image: 5,
  agents: 5,
  video: 4,
};

function computePopularScore(p: LibraryPrompt): number {
  let score = p.popularity * 1.15;
  // Broad cross-LLM utility (works in ChatGPT + Claude + Gemini + DeepSeek + Copilot)
  score += Math.min(18, p.llms.length * 3.5);
  // Evergreen daily-use domains
  score += EVERGREEN_POPULAR_BOOST[p.category] ?? 0;
  // Quality/readiness signals
  if (p.isFeatured) score += 10;
  if (p.proTip) score += 6;
  // Practical prompt length sweet spot (easy to paste, thorough enough to work)
  const len = p.prompt.length;
  if (len >= 320 && len <= 1500) score += 8;
  else if (len >= 180 && len < 320) score += 3;
  // Starter & Pro are broadly used by the largest audience
  if (p.difficulty === "Starter") score += 7;
  else if (p.difficulty === "Pro") score += 5;
  return score;
}

function getAlphaSortKey(title: string): { bucket: number; normalized: string } {
  const trimmed = title.trim();
  const startsWithLetter = /^[A-Za-z]/.test(trimmed);
  return {
    bucket: startsWithLetter ? 0 : 1,
    normalized: trimmed.toLowerCase(),
  };
}

/**
 * Interleaves prompts round-robin across categories so the default "All"
 * catalog view shows true variety (Images, Videos, Websites, UI Design,
 * Coding, Writing, Marketing, etc.) right on Page 1 instead of clustering one type.
 */
function buildBalancedAllOrder(items: LibraryPrompt[]): LibraryPrompt[] {
  const byCategory = new Map<string, LibraryPrompt[]>();
  for (const cat of PROMPT_LIBRARY_CATEGORIES) {
    byCategory.set(cat.id, []);
  }
  for (const item of items) {
    const arr = byCategory.get(item.category);
    if (arr) arr.push(item);
    else byCategory.set(item.category, [item]);
  }
  // Inside each category: flagship first, then best popularity, then title
  for (const arr of byCategory.values()) {
    arr.sort((a, b) => {
      if (a.source !== b.source) return a.source === "skillwick" ? -1 : 1;
      if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
      return b.popularity - a.popularity || a.title.localeCompare(b.title);
    });
  }

  // Round-robin across categories starting with the top showcase order
  const catOrder = PROMPT_LIBRARY_CATEGORIES.map((c) => c.id);
  const result: LibraryPrompt[] = [];
  let added = true;
  let round = 0;
  while (added) {
    added = false;
    for (const catId of catOrder) {
      const bucket = byCategory.get(catId);
      if (bucket && round < bucket.length) {
        result.push(bucket[round]);
        added = true;
      }
    }
    round += 1;
  }
  return result;
}

export function queryPromptCatalog(
  query: PromptCatalogQuery = {}
): PromptCatalogResult {
  const q = (query.q ?? "").trim().toLowerCase();
  const category = query.category ?? "all";
  const categories = query.categories && query.categories.length > 0 ? query.categories : null;
  const llm = query.llm ?? "all";
  const tool = query.tool ?? "all";
  const source = query.source ?? "all";
  const difficulty = query.difficulty ?? "all";
  const onlyTemplated = Boolean(query.onlyTemplated);
  const sort = query.sort ?? "all";
  const onlySaved = Boolean(query.onlySaved);
  const savedSet = new Set(query.savedIds ?? []);
  const page = Math.max(1, query.page ?? 1);
  const pageSize = Math.min(60, Math.max(1, query.pageSize ?? 18));

  const categoryCounts: Record<string, number> = { all: 0 };
  const llmCounts: Record<string, number> = { all: 0 };
  const toolCounts: Record<string, number> = { all: 0 };
  const sourceCounts: Record<PromptSourceType, number> = {
    skillwick: 0,
    "community-cc0": 0,
  };
  let templatedCount = 0;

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
    if (p.variables.length > 0) templatedCount += 1;
  }

  let matches = basePool.filter((p) => {
    if (categories) {
      if (!categories.includes(p.category)) return false;
    } else if (category !== "all" && p.category !== category) {
      return false;
    }
    if (llm !== "all" && !p.llms.includes(llm)) return false;
    if (tool !== "all" && !p.tools.includes(tool)) return false;
    if (source !== "all" && p.source !== source) return false;
    if (difficulty !== "all" && p.difficulty !== difficulty) return false;
    if (onlyTemplated && p.variables.length === 0) return false;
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

  if (sort === "a-z") {
    matches = matches.slice().sort((a, b) => {
      const ka = getAlphaSortKey(a.title);
      const kb = getAlphaSortKey(b.title);
      if (ka.bucket !== kb.bucket) return ka.bucket - kb.bucket;
      return ka.normalized.localeCompare(kb.normalized, "en", {
        sensitivity: "base",
        numeric: true,
      });
    });
  } else if (sort === "trending") {
    matches = matches.slice().sort((a, b) => {
      const sa = computeTrendingScore(a);
      const sb = computeTrendingScore(b);
      if (sa !== sb) return sb - sa;
      if (a.variables.length !== b.variables.length) {
        return b.variables.length - a.variables.length;
      }
      return b.popularity - a.popularity || a.title.localeCompare(b.title);
    });
  } else if (sort === "popular") {
    matches = matches.slice().sort((a, b) => {
      const sa = computePopularScore(a);
      const sb = computePopularScore(b);
      if (sa !== sb) return sb - sa;
      if (a.llms.length !== b.llms.length) return b.llms.length - a.llms.length;
      return b.popularity - a.popularity || a.title.localeCompare(b.title);
    });
  } else {
    // "all": balanced round-robin showcase across every category
    matches = buildBalancedAllOrder(matches);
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
    templatedCount,
  };
}
