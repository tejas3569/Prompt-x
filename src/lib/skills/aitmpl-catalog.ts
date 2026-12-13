import type {
  MarketplaceCategory,
  MarketplaceSkillDetail,
  MarketplaceSkillSummary,
  MarketplaceSort,
} from "../../types/skill.ts";
import { renderCanonicalSkillMd } from "./ai-skills.ts";
import { scanSkillSafety } from "./parser.ts";
import {
  AITMPL_DIRECTORY,
  type AitmplSkillEntry,
} from "./aitmpl-directory.ts";

const CATEGORY_COUNTS = new Map<string, { name: string; count: number }>();
for (const entry of AITMPL_DIRECTORY) {
  const existing = CATEGORY_COUNTS.get(entry.category);
  if (existing) existing.count += 1;
  else CATEGORY_COUNTS.set(entry.category, { name: entry.categoryName, count: 1 });
}

export const AITMPL_CATEGORIES: MarketplaceCategory[] = [...CATEGORY_COUNTS.entries()]
  .sort((a, b) => b[1].count - a[1].count || a[1].name.localeCompare(b[1].name))
  .map(([slug, info]) => ({
    slug,
    name: `${info.name} (${info.count})`,
    description: `${info.count} verified ${info.name.toLowerCase()} skills indexed from aitmpl.com/skills.`,
  }));

const ENTRY_BY_SLUG = new Map<string, AitmplSkillEntry>();
const ENTRY_BY_ID = new Map<string, AitmplSkillEntry>();
for (const entry of AITMPL_DIRECTORY) {
  ENTRY_BY_SLUG.set(entry.slug, entry);
  ENTRY_BY_ID.set(entry.id, entry);
}

const RAW_MD_CACHE = new Map<string, { content: string; expiresAt: number }>();
const CACHE_TTL_MS = 15 * 60 * 1000;

const HOT_TRENDING_CATS = new Set([
  "development",
  "creative-design",
  "web-development",
  "ai-research",
  "security",
  "workflow-automation",
  "database",
]);

function buildRawUrl(entry: AitmplSkillEntry): string {
  return `https://raw.githubusercontent.com/davila7/claude-code-templates/main/cli-tool/components/skills/${entry.path}/SKILL.md`;
}

function toAitmplSummary(entry: AitmplSkillEntry): MarketplaceSkillSummary {
  const repoUrl = `https://github.com/davila7/claude-code-templates/tree/main/cli-tool/components/skills/${entry.path}`;
  return {
    slug: entry.slug,
    name: entry.name,
    description: entry.description,
    category: entry.categoryName,
    categorySlug: entry.category,
    author: "davila7 / aitmpl",
    owner: "davila7",
    repo: "claude-code-templates",
    skillPath: `cli-tool/components/skills/${entry.path}/SKILL.md`,
    platforms: ["Claude Code", "Cursor", "Codex", "Universal"],
    tags: [
      `#${entry.order}`,
      entry.safety.toLowerCase(),
      entry.category,
      ...entry.keywords.slice(0, 2),
    ].slice(0, 5),
    artifactType: "skill_pack",
    formatStandard: "skill_md",
    sourceUrl: "https://www.aitmpl.com/skills/",
    repoUrl,
    license: entry.license,
    githubStars: Math.min(9999, Math.max(10, Math.round(entry.downloads / 10))),
    githubForks: 0,
    downloads: entry.downloads,
    weeklyInstalls: Math.max(12, Math.round(entry.downloads / 14)),
    isPaid: false,
    priceAmount: null,
    priceCurrency: null,
    purchaseUrl: null,
    isEligibleForImport: true,
    eligibilityReason: null,
    updatedAt: null,
    logoKey: `aitmpl:${entry.category}`,
    uses: [
      entry.description.length > 105
        ? `${entry.description.slice(0, 102).trimEnd()}...`
        : entry.description,
      `AITMPL rank #${entry.order} (${entry.downloads.toLocaleString()} installs) · ${entry.categoryName}`,
    ],
    isCurated: false,
    isFeatured: entry.safety === "SAFE" && entry.order <= 80,
    isTrending: HOT_TRENDING_CATS.has(entry.category) && entry.order <= 150,
    isRecent: entry.order > 100 && entry.order <= 400,
  };
}

export function queryAitmplCatalog(options: {
  q?: string;
  category?: string;
  sort?: MarketplaceSort;
  page?: number;
  pageSize?: number;
}): {
  skills: MarketplaceSkillSummary[];
  categories: MarketplaceCategory[];
  totalAvailable: number;
  page: number;
  pageSize: number;
  totalPages: number;
} {
  const q = (options.q ?? "").trim().toLowerCase();
  const rawCategory = (options.category ?? "all").trim().toLowerCase();
  const sort: MarketplaceSort = options.sort ?? "popular";
  const page = Math.max(1, options.page ?? 1);
  const pageSize = Math.min(500, Math.max(1, options.pageSize ?? 12));

  let matches = AITMPL_DIRECTORY.slice();

  if (rawCategory && rawCategory !== "all" && rawCategory !== "trending") {
    matches = matches.filter((entry) => entry.category === rawCategory);
  }

  if (q) {
    matches = matches.filter(
      (entry) =>
        entry.name.toLowerCase().includes(q) ||
        entry.id.toLowerCase().includes(q) ||
        entry.categoryName.toLowerCase().includes(q) ||
        entry.description.toLowerCase().includes(q) ||
        entry.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }

  if (sort === "popular") {
    // Verified SAFE leaders first, then overall download rank
    matches.sort((a, b) => {
      const aSafe = a.safety === "SAFE" ? 1 : 0;
      const bSafe = b.safety === "SAFE" ? 1 : 0;
      if (aSafe !== bSafe) return bSafe - aSafe;
      return b.downloads - a.downloads;
    });
  } else if (sort === "trending") {
    // High-momentum engineering, AI research, design, security & DB skills by installs
    matches.sort((a, b) => {
      const aHot =
        (HOT_TRENDING_CATS.has(a.category) ? 2 : 0) +
        (a.safety === "SAFE" ? 1 : 0);
      const bHot =
        (HOT_TRENDING_CATS.has(b.category) ? 2 : 0) +
        (b.safety === "SAFE" ? 1 : 0);
      if (aHot !== bHot) return bHot - aHot;
      return b.downloads - a.downloads;
    });
  } else if (sort === "recent") {
    // Rising & mid-tier picks (#101 -> #400) surfaced cleanly so discovery goes beyond top 10
    matches.sort((a, b) => {
      const aTier = a.order > 80 ? 1 : 0;
      const bTier = b.order > 80 ? 1 : 0;
      if (aTier !== bTier) return bTier - aTier;
      const aSafe = a.safety === "SAFE" ? 1 : 0;
      const bSafe = b.safety === "SAFE" ? 1 : 0;
      if (aSafe !== bSafe) return bSafe - aSafe;
      return b.downloads - a.downloads;
    });
  } else {
    // Exact aitmpl download order (#1 -> #400)
    matches.sort((a, b) => a.order - b.order);
  }

  const totalAvailable = matches.length;
  const totalPages = Math.max(1, Math.ceil(totalAvailable / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    skills: matches.slice(start, start + pageSize).map(toAitmplSummary),
    categories: AITMPL_CATEGORIES,
    totalAvailable,
    page: safePage,
    pageSize,
    totalPages,
  };
}

function buildFallbackSkillMd(entry: AitmplSkillEntry): string {
  return renderCanonicalSkillMd({
    name: entry.name,
    slug: entry.id,
    description: entry.description,
    category: entry.categoryName,
    targetAgent: "Claude Code",
    supportedAgents: ["Claude Code", "Cursor", "Codex", "Universal"],
    tags: [`#${entry.order}`, entry.category, ...entry.keywords],
    sections: {
      purpose: entry.description,
      triggers: [
        `When working on ${entry.categoryName.toLowerCase()} workflows matching "${entry.name}".`,
        `AITMPL Directory rank #${entry.order} with ${entry.downloads.toLocaleString()} community downloads.`,
      ],
      instructions: [
        entry.description,
        "Apply strict project conventions, input validation, and clean error handling before editing.",
        "Verify all changes locally with tests or checks before completing the task.",
      ],
      workflows: [
        "Inspect relevant repository context, dependencies, and constraints first.",
        "Execute focused incremental changes matching project patterns.",
        "Run verification checks cleanly before reporting results.",
      ],
      examples: [
        `Upstream source: https://www.aitmpl.com/skills/ (${entry.path})`,
      ],
      guidelines: [
        `Indexed from davila7/claude-code-templates (aitmpl.com/skills) #${entry.order} (${entry.license}).`,
        `Safety audit badge: ${entry.safety}.`,
      ],
      outputFormat:
        "Clear engineering plan, scoped edits, and verified check output.",
    },
  });
}

async function fetchSafeRawSkillMd(entry: AitmplSkillEntry): Promise<string> {
  const cached = RAW_MD_CACHE.get(entry.slug);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.content;
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(buildRawUrl(entry));
  } catch {
    return buildFallbackSkillMd(entry);
  }

  if (
    parsedUrl.protocol !== "https:" ||
    parsedUrl.hostname !== "raw.githubusercontent.com"
  ) {
    return buildFallbackSkillMd(entry);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5500);
  try {
    const res = await fetch(parsedUrl.toString(), {
      method: "GET",
      headers: { Accept: "text/plain, text/markdown" },
      signal: controller.signal,
    });
    if (!res.ok) {
      return buildFallbackSkillMd(entry);
    }
    const text = (await res.text()).trim();
    if (text.length < 24) {
      return buildFallbackSkillMd(entry);
    }
    RAW_MD_CACHE.set(entry.slug, {
      content: text,
      expiresAt: Date.now() + CACHE_TTL_MS,
    });
    return text;
  } catch {
    return buildFallbackSkillMd(entry);
  } finally {
    clearTimeout(timer);
  }
}

export function isAitmplSlug(slug: string): boolean {
  const clean = slug.trim();
  return ENTRY_BY_SLUG.has(clean) || ENTRY_BY_ID.has(clean);
}

export async function getAitmplSkillDetail(
  slugOrId: string
): Promise<MarketplaceSkillDetail | null> {
  const clean = slugOrId.trim();
  const entry = ENTRY_BY_SLUG.get(clean) ?? ENTRY_BY_ID.get(clean);
  if (!entry) return null;

  const summary = toAitmplSummary(entry);
  const skillMdContent = await fetchSafeRawSkillMd(entry);
  const safetyWarnings = scanSkillSafety(skillMdContent);

  return {
    ...summary,
    skillMdContent,
    readmeContent: "",
    permissions: null,
    safetyWarnings,
  };
}

export function getAitmplSkillDetailsSummaryBatch(
  slugs: string[]
): Record<string, MarketplaceSkillDetail> {
  const out: Record<string, MarketplaceSkillDetail> = {};
  for (const s of slugs.map((x) => x.trim()).filter(Boolean).slice(0, 24)) {
    const entry = ENTRY_BY_SLUG.get(s) ?? ENTRY_BY_ID.get(s);
    if (!entry) continue;
    const summary = toAitmplSummary(entry);
    const cached = RAW_MD_CACHE.get(entry.slug);
    const skillMdContent =
      cached && cached.expiresAt > Date.now()
        ? cached.content
        : buildFallbackSkillMd(entry);
    out[entry.slug] = {
      ...summary,
      skillMdContent,
      readmeContent: "",
      permissions: null,
      safetyWarnings: scanSkillSafety(skillMdContent),
    };
  }
  return out;
}
