import type {
  MarketplaceCategory,
  MarketplacePermissions,
  MarketplaceSkillDetail,
  MarketplaceSkillSummary,
  MarketplaceSort,
} from "../../types/skill.ts";
import { scanSkillSafety } from "./parser.ts";

import { getSiteUrl } from "../seo/site.ts";

const MDSKILLS_BASE = "https://www.mdskills.ai";
const REQUEST_TIMEOUT_MS = 10_000;
const getUserAgent = () => `Skillwick-SkillsHub/1.0 (+${getSiteUrl()})`;

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const categoriesCache: { entry: CacheEntry<MarketplaceCategory[]> | null } = {
  entry: null,
};
const listCache = new Map<string, CacheEntry<MarketplaceSkillSummary[]>>();
const detailCache = new Map<string, CacheEntry<MarketplaceSkillDetail>>();

interface RawMdSkill {
  slug?: string;
  name?: string;
  description?: string;
  owner?: string;
  repo?: string;
  skill_path?: string;
  github_url?: string | null;
  weekly_installs?: number;
  downloads?: number;
  tags?: string[];
  platforms?: string[];
  artifact_type?: string;
  format_standard?: string;
  github_stars?: number;
  github_forks?: number;
  license?: string | null;
  content?: string | null;
  readme?: string | null;
  is_paid?: boolean;
  price_amount?: number | null;
  price_currency?: string | null;
  purchase_url?: string | null;
  updated_at?: string | null;
  category?: { slug?: string; name?: string } | null;
  permissions?: MarketplacePermissions | null;
}

function normalizeSummary(raw: RawMdSkill): MarketplaceSkillSummary {
  const slug = String(raw.slug ?? "").trim();
  const isPaid = Boolean(raw.is_paid);
  const eligibilityReason = isPaid
    ? "Commercial / paid listing on mdskills.ai. Review original listing rather than automated import."
    : null;

  return {
    slug,
    name: String(raw.name ?? slug).trim(),
    description: String(raw.description ?? "").trim(),
    category: raw.category?.name?.trim() || "General",
    categorySlug: raw.category?.slug?.trim() || "general",
    author: raw.owner?.trim() || "Community Author",
    owner: raw.owner?.trim() || "",
    repo: raw.repo?.trim() || "",
    skillPath: raw.skill_path?.trim() || "SKILL.md",
    platforms: Array.isArray(raw.platforms) ? raw.platforms.slice(0, 18) : [],
    tags: Array.isArray(raw.tags) ? raw.tags.slice(0, 12) : [],
    artifactType: raw.artifact_type?.trim() || "skill_pack",
    formatStandard: raw.format_standard?.trim() || "skill_md",
    sourceUrl: `${MDSKILLS_BASE}/skills/${encodeURIComponent(slug)}`,
    repoUrl: raw.github_url || null,
    license: raw.license?.trim() || "Unspecified",
    githubStars: Number(raw.github_stars ?? 0),
    githubForks: Number(raw.github_forks ?? 0),
    downloads: Number(raw.downloads ?? 0),
    weeklyInstalls: Number(raw.weekly_installs ?? 0),
    isPaid,
    priceAmount: raw.price_amount ?? null,
    priceCurrency: raw.price_currency ?? null,
    purchaseUrl: raw.purchase_url ?? null,
    isEligibleForImport: !isPaid,
    eligibilityReason,
    updatedAt: raw.updated_at ?? null,
  };
}

async function fetchMdSkillsJson<T>(pathAndQuery: string): Promise<{
  ok: boolean;
  data?: T;
  status?: number;
  error?: string;
}> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${MDSKILLS_BASE}${pathAndQuery}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "User-Agent": getUserAgent(),
      },
      signal: controller.signal,
      next: { revalidate: 120 },
    });

    if (response.status === 429) {
      return {
        ok: false,
        status: 429,
        error:
          "mdskills.ai public API rate limit reached (60 req/min). Please retry shortly or import a local SKILL.md / GitHub URL.",
      };
    }

    if (response.status === 404) {
      return {
        ok: false,
        status: 404,
        error: "Listing not found or no longer available on mdskills.ai.",
      };
    }

    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        error: `mdskills.ai responded with HTTP ${response.status}. Public catalogue temporarily unavailable.`,
      };
    }

    const data = (await response.json()) as T;
    return { ok: true, data, status: response.status };
  } catch (err) {
    const isAbort = err instanceof Error && err.name === "AbortError";
    return {
      ok: false,
      status: 503,
      error: isAbort
        ? "Timed out connecting to mdskills.ai. You can retry or import directly from GitHub or a SKILL.md file."
        : "Unable to reach mdskills.ai right now. Import from GitHub or upload a SKILL.md file instead.",
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchMarketplaceCategories(): Promise<{
  ok: boolean;
  categories: MarketplaceCategory[];
  error?: string;
}> {
  const now = Date.now();
  if (categoriesCache.entry && categoriesCache.entry.expiresAt > now) {
    return { ok: true, categories: categoriesCache.entry.value };
  }

  const res = await fetchMdSkillsJson<MarketplaceCategory[]>("/api/categories");
  if (!res.ok || !Array.isArray(res.data)) {
    return {
      ok: false,
      categories: [],
      error: res.error ?? "Unable to load mdskills.ai categories.",
    };
  }

  const normalized = res.data.map((cat) => ({
    slug: String(cat.slug ?? ""),
    name: String(cat.name ?? cat.slug ?? ""),
    description: String(cat.description ?? ""),
    icon: cat.icon,
  }));

  categoriesCache.entry = {
    value: normalized,
    expiresAt: now + 5 * 60_000,
  };

  return { ok: true, categories: normalized };
}

export interface DiscoverQueryOptions {
  q?: string;
  category?: string;
  artifactType?: string;
  sort?: MarketplaceSort;
  page?: number;
  pageSize?: number;
}

export async function discoverMarketplaceSkills(
  options: DiscoverQueryOptions = {}
): Promise<{
  ok: boolean;
  skills: MarketplaceSkillSummary[];
  totalAvailable: number;
  page: number;
  pageSize: number;
  totalPages: number;
  error?: string;
}> {
  const q = (options.q ?? "").trim();
  const category = (options.category ?? "").trim();
  const artifactType = (options.artifactType ?? "").trim();
  const sort: MarketplaceSort = options.sort ?? "popular";
  const page = Math.max(1, options.page ?? 1);
  const pageSize = Math.min(24, Math.max(4, options.pageSize ?? 12));

  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (category && category !== "all") params.set("category", category);
  if (artifactType && artifactType !== "all") params.set("artifact_type", artifactType);
  params.set("sort", sort);
  params.set("limit", "50");

  const cacheKey = params.toString();
  const now = Date.now();
  const cached = listCache.get(cacheKey);

  let allSkills: MarketplaceSkillSummary[];

  if (cached && cached.expiresAt > now) {
    allSkills = cached.value;
  } else {
    const res = await fetchMdSkillsJson<{ skills?: RawMdSkill[] }>(
      `/api/skills?${cacheKey}`
    );

    if (!res.ok || !res.data || !Array.isArray(res.data.skills)) {
      return {
        ok: false,
        skills: [],
        totalAvailable: 0,
        page,
        pageSize,
        totalPages: 0,
        error: res.error ?? "Failed to retrieve skills from mdskills.ai.",
      };
    }

    allSkills = res.data.skills.map(normalizeSummary);
    listCache.set(cacheKey, {
      value: allSkills,
      expiresAt: now + 90_000,
    });
  }

  const totalAvailable = allSkills.length;
  const totalPages = Math.max(1, Math.ceil(totalAvailable / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    ok: true,
    skills: allSkills.slice(start, start + pageSize),
    totalAvailable,
    page: safePage,
    pageSize,
    totalPages,
  };
}

export async function fetchMarketplaceSkillDetail(slug: string): Promise<{
  ok: boolean;
  skill?: MarketplaceSkillDetail;
  status?: number;
  error?: string;
}> {
  const safeSlug = slug.trim();
  if (!safeSlug) {
    return { ok: false, status: 400, error: "Missing skill slug." };
  }

  const now = Date.now();
  const cached = detailCache.get(safeSlug);
  if (cached && cached.expiresAt > now) {
    return { ok: true, skill: cached.value };
  }

  const res = await fetchMdSkillsJson<{ skill?: RawMdSkill } & RawMdSkill>(
    `/api/skills/${encodeURIComponent(safeSlug)}`
  );

  if (!res.ok || !res.data) {
    return {
      ok: false,
      status: res.status ?? 503,
      error: res.error ?? "Unable to fetch skill details from mdskills.ai.",
    };
  }

  const raw: RawMdSkill = res.data.skill ?? res.data;
  const summary = normalizeSummary(raw);
  const rawContent = String(raw.content ?? "").trim();
  const readmeContent = String(raw.readme ?? "").trim();
  const effectiveContent = rawContent || readmeContent;

  const isEligible = !summary.isPaid && effectiveContent.length >= 10;
  let eligibilityReason = summary.eligibilityReason;
  if (!summary.isPaid && effectiveContent.length < 10) {
    eligibilityReason =
      "No readable SKILL.md or README content is exposed by the upstream listing.";
  }

  const detail: MarketplaceSkillDetail = {
    ...summary,
    isEligibleForImport: isEligible,
    eligibilityReason,
    skillMdContent: rawContent,
    readmeContent,
    permissions: raw.permissions ?? null,
    safetyWarnings: effectiveContent ? scanSkillSafety(effectiveContent) : [],
  };

  detailCache.set(safeSlug, {
    value: detail,
    expiresAt: now + 180_000,
  });

  return { ok: true, skill: detail };
}
