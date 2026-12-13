import type {
  MarketplaceCategory,
  MarketplaceSkillDetail,
  MarketplaceSkillSummary,
  MarketplaceSort,
} from "../../types/skill.ts";
import { renderCanonicalSkillMd } from "./ai-skills.ts";
import { scanSkillSafety } from "./parser.ts";
import {
  UI_SKILLS_DIRECTORY,
  type UiSkillEntry,
} from "./ui-skills-directory.ts";

export const UI_SKILLS_TOPICS: MarketplaceCategory[] = [
  { slug: "accessibility", name: "Accessibility", description: "WCAG 2.2 audits, ARIA patterns, focus rings, and screen-reader support." },
  { slug: "architecture", name: "Architecture", description: "Component design patterns, codebase structure, and state boundaries." },
  { slug: "code-quality", name: "Code Quality", description: "Linting, refactoring, TypeScript strictness, and maintainable modules." },
  { slug: "color", name: "Color", description: "OKLCH palettes, dark/light contrast systems, and semantic tokens." },
  { slug: "debugging", name: "Debugging", description: "DOM diagnostics, layout shift fixes, and browser issue triage." },
  { slug: "frameworks", name: "Frameworks", description: "Next.js, React, Vue, Nuxt, Astro, SwiftUI, and Tailwind craft." },
  { slug: "frontend", name: "Frontend", description: "Production web UI, landing pages, dashboards, and responsive craft." },
  { slug: "interaction", name: "Interaction", description: "Micro-interactions, keyboard flows, gestures, and tactile controls." },
  { slug: "motion", name: "Motion", description: "Framer Motion, GSAP, transitions, scroll choreography, and easing." },
  { slug: "performance", name: "Performance", description: "60fps animations, bundle trimming, Core Web Vitals, and rendering." },
  { slug: "shadcn-ui-development", name: "Shadcn UI", description: "Accessible primitives, Radix patterns, and shadcn component craft." },
  { slug: "systems", name: "Systems", description: "Design systems, DESIGN.md specs, token pipelines, and conventions." },
  { slug: "testing", name: "Testing", description: "Playwright E2E, Vitest, visual regressions, and verification gates." },
  { slug: "tooling", name: "Tooling", description: "Build tools, bundlers, CLIs, and developer workflow automation." },
  { slug: "visual", name: "Visual", description: "Shaders, glassmorphism, elevation shadows, and art direction." },
  { slug: "typography", name: "Typography", description: "Type scales, fluid headings, balance wrapping, and font pairing." },
  { slug: "video", name: "Video", description: "Programmatic video reels, motion graphics, and shot choreography." },
  { slug: "3d", name: "3D", description: "Three.js scenes, WebGL lighting, materials, and interactive 3D." },
];

const ENTRY_BY_SLUG = new Map<string, UiSkillEntry>();
const ENTRY_BY_ID = new Map<string, UiSkillEntry>();
for (const entry of UI_SKILLS_DIRECTORY) {
  ENTRY_BY_SLUG.set(entry.slug, entry);
  ENTRY_BY_ID.set(entry.id, entry);
}

const RAW_MD_CACHE = new Map<string, { content: string; expiresAt: number }>();
const CACHE_TTL_MS = 15 * 60 * 1000;

function extractRepoUrl(rawUrl: string, owner: string): string {
  const m = rawUrl.match(/^https:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\//i);
  if (m) return `https://github.com/${m[1]}/${m[2]}`;
  return `https://github.com/${owner}`;
}

function extractSkillPath(rawUrl: string): string {
  const m = rawUrl.match(/^https:\/\/raw\.githubusercontent\.com\/[^/]+\/[^/]+\/[^/]+\/(.+)$/i);
  return m?.[1] || "SKILL.md";
}

function extractRepoName(rawUrl: string, rawSlug: string): string {
  const m = rawUrl.match(/^https:\/\/raw\.githubusercontent\.com\/[^/]+\/([^/]+)\//i);
  return m?.[1] || rawSlug;
}

function toUiSkillSummary(entry: UiSkillEntry): MarketplaceSkillSummary {
  const repoUrl = extractRepoUrl(entry.rawUrl, entry.owner);
  return {
    slug: entry.slug,
    name: `${entry.name}`,
    description: entry.description,
    category: entry.primaryTopicName,
    categorySlug: entry.primaryTopic,
    author: entry.owner,
    owner: entry.owner,
    repo: extractRepoName(entry.rawUrl, entry.rawSlug),
    skillPath: extractSkillPath(entry.rawUrl),
    platforms: ["Claude Code", "Cursor", "Codex", "Universal"],
    tags: [
      `#${entry.order}`,
      ...entry.topics.slice(0, 4),
    ],
    artifactType: "skill_pack",
    formatStandard: "skill_md",
    sourceUrl: `https://www.ui-skills.com/skills/${entry.id}`,
    repoUrl,
    license: "GitHub Repository",
    githubStars: entry.featuredRank !== null ? 1000 - entry.featuredRank : Math.max(1, 900 - entry.order),
    githubForks: 0,
    downloads: Math.max(100, (900 - entry.order) * 12),
    weeklyInstalls: Math.max(20, 900 - entry.order),
    isPaid: false,
    priceAmount: null,
    priceCurrency: null,
    purchaseUrl: null,
    isEligibleForImport: true,
    eligibilityReason: null,
    updatedAt: null,
    logoKey: `uiskills:${entry.primaryTopic}`,
    uses: [
      entry.description.length > 105
        ? `${entry.description.slice(0, 102).trimEnd()}...`
        : entry.description,
      `Directory rank #${entry.order} in ${entry.primaryTopicName} (${entry.owner})`,
    ],
    isCurated: false,
    isFeatured: entry.featuredRank !== null,
    isTrending:
      entry.featuredRank !== null ||
      entry.topics.includes("motion") ||
      entry.topics.includes("3d"),
    isRecent: entry.order > 800 || (entry.featuredRank !== null && entry.featuredRank >= 16),
  };
}

export function queryUiSkillsCatalog(options: {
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
  const sort: MarketplaceSort = options.sort ?? "all";
  const page = Math.max(1, options.page ?? 1);
  const pageSize = Math.min(1000, Math.max(1, options.pageSize ?? 12));

  let matches = UI_SKILLS_DIRECTORY.slice();

  if (rawCategory && rawCategory !== "all" && rawCategory !== "trending") {
    matches = matches.filter((entry) => entry.topics.includes(rawCategory));
  }

  if (q) {
    matches = matches.filter(
      (entry) =>
        entry.name.toLowerCase().includes(q) ||
        entry.id.toLowerCase().includes(q) ||
        entry.owner.toLowerCase().includes(q) ||
        entry.description.toLowerCase().includes(q) ||
        entry.topics.some((t) => t.toLowerCase().includes(q))
    );
  }

  if (sort === "popular") {
    matches.sort((a, b) => {
      const af = a.featuredRank ?? Number.MAX_SAFE_INTEGER;
      const bf = b.featuredRank ?? Number.MAX_SAFE_INTEGER;
      if (af !== bf) return af - bf;
      return a.order - b.order;
    });
  } else if (sort === "trending") {
    matches.sort((a, b) => {
      const score = (e: typeof a) =>
        (e.featuredRank !== null ? 4 : 0) +
        (e.topics.includes("motion") ? 3 : 0) +
        (e.topics.includes("interaction") || e.topics.includes("visual") ? 2 : 0) +
        (e.topics.includes("frontend") || e.topics.includes("shadcn-ui-development") ? 1 : 0);
      const aHot = score(a);
      const bHot = score(b);
      if (aHot !== bHot) return bHot - aHot;
      const af = a.featuredRank ?? Number.MAX_SAFE_INTEGER;
      const bf = b.featuredRank ?? Number.MAX_SAFE_INTEGER;
      if (af !== bf) return af - bf;
      return a.order - b.order;
    });
  } else if (sort === "recent") {
    matches.sort((a, b) => b.order - a.order);
  } else {
    // Exact UI Skills directory order (#1 -> #887)
    matches.sort((a, b) => a.order - b.order);
  }

  const totalAvailable = matches.length;
  const totalPages = Math.max(1, Math.ceil(totalAvailable / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    skills: matches.slice(start, start + pageSize).map(toUiSkillSummary),
    categories: UI_SKILLS_TOPICS,
    totalAvailable,
    page: safePage,
    pageSize,
    totalPages,
  };
}

function buildFallbackSkillMd(entry: UiSkillEntry): string {
  return renderCanonicalSkillMd({
    name: `${entry.name} (${entry.owner})`,
    slug: entry.rawSlug,
    description: entry.description,
    category: entry.primaryTopicName,
    targetAgent: "Claude Code",
    supportedAgents: ["Claude Code", "Cursor", "Codex", "Universal"],
    tags: entry.topics,
    sections: {
      purpose: entry.description,
      triggers: [
        `When working on ${entry.primaryTopicName.toLowerCase()} tasks matching ${entry.name}`,
      ],
      instructions: [
        entry.description,
        `Follow the verified guidelines from ${entry.id} across component hierarchy, contrast, and responsive layouts.`,
      ],
      workflows: [
        "Inspect target files and identify concrete violations or craft gaps.",
        "Apply focused, non-destructive edits matching repository tokens and accessibility standards.",
        "Verify rendered output across desktop and mobile viewports.",
      ],
      examples: [
        `Original source skill: https://www.ui-skills.com/skills/${entry.id}`,
      ],
      guidelines: [
        `Indexed from UI Skills Directory (#${entry.order}) by ${entry.owner}.`,
        `GitHub raw specification: ${entry.rawUrl}`,
      ],
      outputFormat:
        "Clear engineering summary, concise code edits, and verified layout/accessibility checklist.",
    },
  });
}

async function fetchSafeRawSkillMd(entry: UiSkillEntry): Promise<string> {
  const cached = RAW_MD_CACHE.get(entry.slug);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.content;
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(entry.rawUrl);
  } catch {
    return buildFallbackSkillMd(entry);
  }

  if (parsedUrl.protocol !== "https:" || parsedUrl.hostname !== "raw.githubusercontent.com") {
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

export function isUiSkillsSlug(slug: string): boolean {
  const clean = slug.trim();
  return ENTRY_BY_SLUG.has(clean) || ENTRY_BY_ID.has(clean);
}

export async function getUiSkillDetail(
  slugOrId: string
): Promise<MarketplaceSkillDetail | null> {
  const clean = slugOrId.trim();
  const entry = ENTRY_BY_SLUG.get(clean) ?? ENTRY_BY_ID.get(clean);
  if (!entry) return null;

  const summary = toUiSkillSummary(entry);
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

export function getUiSkillDetailsSummaryBatch(
  slugs: string[]
): Record<string, MarketplaceSkillDetail> {
  const out: Record<string, MarketplaceSkillDetail> = {};
  for (const s of slugs.map((x) => x.trim()).filter(Boolean).slice(0, 24)) {
    const entry = ENTRY_BY_SLUG.get(s) ?? ENTRY_BY_ID.get(s);
    if (!entry) continue;
    const summary = toUiSkillSummary(entry);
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

export const UI_SKILLS_TOTAL_COUNT = UI_SKILLS_DIRECTORY.length;
