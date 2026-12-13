import type {
  MarketplaceCategory,
  MarketplaceSkillSummary,
  MarketplaceSort,
} from "../../types/skill.ts";
import {
  getAitmplSkillDetailsSummaryBatch,
  queryAitmplCatalog,
} from "./aitmpl-catalog.ts";
import {
  getCuratedDetailsBatch,
  queryCuratedCatalog,
  type InitialCuratedHubData,
} from "./skillwick-catalog.ts";
import {
  getUiSkillDetailsSummaryBatch,
  queryUiSkillsCatalog,
} from "./ui-skills-catalog.ts";

interface UnifiedCategoryDef {
  slug: string;
  name: string;
  description: string;
}

const UNIFIED_CATEGORY_DEFS: UnifiedCategoryDef[] = [
  {
    slug: "development",
    name: "Development & Architecture",
    description: "Software architecture, PR code review, clean code, git workflows, and tooling.",
  },
  {
    slug: "web-frontend",
    name: "Web & Frontend",
    description: "React, Next.js, Tailwind CSS, shadcn/ui, components, and modern web apps.",
  },
  {
    slug: "ui-ux-motion",
    name: "UI, UX & Motion",
    description: "Design systems, Web Animation, Libraries.dev effects, 3D WebGL, typography, and a11y.",
  },
  {
    slug: "ai-agents",
    name: "AI, Agents & Prompts",
    description: "AI research, prompt engineering, multi-agent orchestration, MCP, and automation.",
  },
  {
    slug: "security",
    name: "Security & Privacy",
    description: "AppSec audits, vulnerability scanning, API security, and privacy sanitization.",
  },
  {
    slug: "testing-qa",
    name: "Testing & QA",
    description: "Systematic debugging, Playwright E2E, visual regression, and release verification.",
  },
  {
    slug: "backend-apis",
    name: "Backend & APIs",
    description: "Scalable REST/GraphQL services, webhooks, rate limits, and third-party APIs.",
  },
  {
    slug: "databases-data",
    name: "Databases & Data",
    description: "PostgreSQL, Supabase RLS, indexing, ETL pipelines, and scientific analytics.",
  },
  {
    slug: "business-marketing",
    name: "Business & Marketing",
    description: "SEO, growth strategy, product management, branding, and executive workflows.",
  },
  {
    slug: "docs-productivity",
    name: "Docs & Productivity",
    description: "Spreadsheets, PDFs, decks, planning specs, resumes, and workspace organization.",
  },
  {
    slug: "performance",
    name: "Performance",
    description: "60fps compositor rendering, Core Web Vitals, bundle optimization, and profiling.",
  },
  {
    slug: "devops-cloud",
    name: "DevOps & Cloud",
    description: "Docker multi-stage images, CI/CD, observability, deployments, and cloud infra.",
  },
  {
    slug: "mobile-ios",
    name: "Mobile & iOS",
    description: "Mobile UX ergonomics, SwiftUI/CoreMotion kits, Expo, and iOS automation.",
  },
  {
    slug: "video-shorts",
    name: "Video & Shorts",
    description: "Faceless Shorts, explainer reels, captions, motion storyboards, and audio studios.",
  },
];

const UNIFIED_DEF_BY_SLUG = new Map(
  UNIFIED_CATEGORY_DEFS.map((d) => [d.slug, d])
);

function mapToUnifiedCategorySlug(rawSlug: string, rawName: string): string {
  const s = rawSlug.trim().toLowerCase();
  const n = rawName.trim().toLowerCase();

  if (s === "video-shorts" || s === "video" || s === "media" || n.includes("video")) {
    return "video-shorts";
  }
  if (
    s === "web-frontend" ||
    s === "web-development" ||
    s === "frontend" ||
    s === "frameworks" ||
    s === "shadcn-ui-development"
  ) {
    return "web-frontend";
  }
  if (
    s === "design-creative" ||
    s === "creative-design" ||
    s === "motion" ||
    s === "interaction" ||
    s === "visual" ||
    s === "typography" ||
    s === "color" ||
    s === "3d" ||
    s === "systems" ||
    s === "accessibility"
  ) {
    return "ui-ux-motion";
  }
  if (
    s === "development" ||
    s === "architecture" ||
    s === "code-quality" ||
    s === "git-workflow" ||
    s === "git" ||
    s === "tooling" ||
    s === "general"
  ) {
    return "development";
  }
  if (
    s === "ai-research" ||
    s === "ai-maestro" ||
    s === "prompt-engineering" ||
    s === "automation" ||
    s === "workflow-automation"
  ) {
    return "ai-agents";
  }
  if (s === "api-backend" || s === "web-data") {
    return "backend-apis";
  }
  if (s === "security") {
    return "security";
  }
  if (s === "testing-qa" || s === "testing" || s === "debugging") {
    return "testing-qa";
  }
  if (s === "performance") {
    return "performance";
  }
  if (
    s === "databases" ||
    s === "database" ||
    s === "data-analytics" ||
    s === "scientific"
  ) {
    return "databases-data";
  }
  if (
    s === "devops-cloud" ||
    s === "sentry" ||
    s === "railway" ||
    s === "utilities"
  ) {
    return "devops-cloud";
  }
  if (s === "mobile-cross-platform" || s === "mobile") {
    return "mobile-ios";
  }
  if (
    s === "business-strategy" ||
    s === "business-marketing" ||
    s === "marketing-growth" ||
    s === "marketing" ||
    s === "enterprise-communication" ||
    s === "career"
  ) {
    return "business-marketing";
  }
  return "docs-productivity";
}

const BEST_FIRST_ORDER = [
  "aitmpl--creative-design--frontend-design",
  "code-reviewer",
  "senior-frontend",
  "ui-ux-pro-max",
  "impeccable-design-craft",
  "libraries-dev-master",
  "60fps-animation",
  "uiskills--ibelick--ui-skills-root",
  "watermarks-remover",
  "react-best-practices",
  "senior-backend",
  "senior-architect",
  "taste-anti-slop-ui",
  "motion-framer-choreography",
  "ui-design-system",
  "aitmpl--development--skill-creator",
  "senior-fullstack",
  "accessible-animation",
  "border-beam-fx",
  "gsap-web",
  "aitmpl--business-marketing--seo-optimizer",
  "brainstorming",
  "aitmpl--creative-design--canvas-design",
  "aitmpl--development--webapp-testing",
  "uiskills--addyosmani--accessibility",
  "mobile-design",
  "senior-security",
  "vulnerability-scanner",
  "thinking-orbs-fx",
  "liquid-gooey-fx",
  "metal-fx-shader",
  "micro-interaction",
  "page-transition-animation",
  "supabase-postgres-best-practices",
  "faceless-shorts-director",
  "componentry-loom",
];

const BEST_FIRST_PRIORITY = new Map(
  BEST_FIRST_ORDER.map((slug, idx) => [slug, idx])
);

const TRENDING_FIRST_ORDER = [
  "libraries-dev-master",
  "60fps-animation",
  "aitmpl--creative-design--frontend-design",
  "border-beam-fx",
  "thinking-orbs-fx",
  "liquid-gooey-fx",
  "code-reviewer",
  "senior-frontend",
  "ui-ux-pro-max",
  "gsap-web",
  "micro-interaction",
  "page-transition-animation",
  "react-best-practices",
  "accessible-animation",
  "uiskills--ibelick--ui-skills-root",
  "impeccable-design-craft",
  "brainstorming",
  "nextjs-best-practices",
  "systematic-debugging",
  "agent-development",
  "vulnerability-scanner",
  "supabase-postgres-best-practices",
  "metal-fx-shader",
  "distortion-waves-fx",
  "bot-avatars-fx",
  "svg-animation",
  "mirroir-iphone-mcp-driver",
];

const TRENDING_FIRST_PRIORITY = new Map(
  TRENDING_FIRST_ORDER.map((slug, idx) => [slug, idx])
);

const RECENT_FIRST_ORDER = [
  "senior-backend",
  "senior-architect",
  "senior-fullstack",
  "lottie-animation",
  "glassmorphism",
  "ascii-animation",
  "voice-glow-fx",
  "img-fx-loader",
  "voice-ring-fx",
  "magnetic-ui-kit",
  "voice-position-kit",
  "mood-recognition-kit",
  "mobile-design",
  "clean-code",
  "git-commit-helper",
  "3d-web-experience",
  "docker-expert",
  "api-security-best-practices",
  "writing-plans",
  "product-manager-toolkit",
];

const RECENT_FIRST_PRIORITY = new Map(
  RECENT_FIRST_ORDER.map((slug, idx) => [slug, idx])
);

function buildUnifiedCatalog(): {
  skills: MarketplaceSkillSummary[];
  categories: MarketplaceCategory[];
} {
  const curated = queryCuratedCatalog({ sort: "popular", page: 1, pageSize: 200 }).skills;
  const aitmpl = queryAitmplCatalog({ sort: "all", page: 1, pageSize: 500 }).skills;
  const uiSkills = queryUiSkillsCatalog({ sort: "all", page: 1, pageSize: 1000 }).skills;

  // Map download counts from AITMPL onto matching curated entries so combined score is accurate
  const extractAitmplRawId = (item: MarketplaceSkillSummary) =>
    item.slug.slice(`aitmpl--${item.categorySlug}--`.length);

  const aitmplById = new Map<string, MarketplaceSkillSummary>();
  for (const a of aitmpl) {
    aitmplById.set(extractAitmplRawId(a), a);
  }

  const normalizedCurated = curated.map((c) => {
    const uSlug = mapToUnifiedCategorySlug(c.categorySlug, c.category);
    const uDef = UNIFIED_DEF_BY_SLUG.get(uSlug)!;
    const matchA = aitmplById.get(c.slug);
    return {
      ...c,
      category: uDef.name,
      categorySlug: uDef.slug,
      downloads: matchA ? Math.max(c.downloads, matchA.downloads) : c.downloads,
      githubStars: matchA ? Math.max(c.githubStars, matchA.githubStars) : c.githubStars,
    };
  });

  const curatedSlugSet = new Set(curated.map((c) => c.slug));
  const uniqueAitmpl = aitmpl
    .filter((a) => !curatedSlugSet.has(extractAitmplRawId(a)))
    .map((a) => {
      const uSlug = mapToUnifiedCategorySlug(a.categorySlug, a.category);
      const uDef = UNIFIED_DEF_BY_SLUG.get(uSlug)!;
      return {
        ...a,
        category: uDef.name,
        categorySlug: uDef.slug,
      };
    });

  const normalizedUi = uiSkills.map((u) => {
    const uSlug = mapToUnifiedCategorySlug(u.categorySlug, u.category);
    const uDef = UNIFIED_DEF_BY_SLUG.get(uSlug)!;
    return {
      ...u,
      category: uDef.name,
      categorySlug: uDef.slug,
    };
  });

  const allSkills = [...normalizedCurated, ...uniqueAitmpl, ...normalizedUi];

  const counts = new Map<string, number>();
  for (const s of allSkills) {
    counts.set(s.categorySlug, (counts.get(s.categorySlug) ?? 0) + 1);
  }

  const categories: MarketplaceCategory[] = UNIFIED_CATEGORY_DEFS.filter(
    (d) => (counts.get(d.slug) ?? 0) > 0
  )
    .map((d) => ({
      slug: d.slug,
      name: `${d.name} (${counts.get(d.slug) ?? 0})`,
      description: d.description,
    }))
    .sort((a, b) => {
      if (a.slug === "video-shorts") return -1;
      if (b.slug === "video-shorts") return 1;
      return (counts.get(b.slug) ?? 0) - (counts.get(a.slug) ?? 0);
    });

  return { skills: allSkills, categories };
}

const UNIFIED = buildUnifiedCatalog();
export const UNIFIED_TOTAL_COUNT = UNIFIED.skills.length;

function computeQualityWeight(s: MarketplaceSkillSummary): number {
  const bestIdx = BEST_FIRST_PRIORITY.get(s.slug);
  if (bestIdx !== undefined) return 1_000_000 - bestIdx;
  if (s.isCurated && s.isFeatured) return 500_000 + s.downloads + s.githubStars;
  if (s.isFeatured) return 250_000 + s.downloads + s.githubStars;
  if (s.isCurated) return 50_000 + s.downloads + s.githubStars * 5;
  return s.downloads + s.githubStars;
}

export function queryUnifiedCatalog(options: {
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
  const isCompoundVideoTrending =
    rawCategory === "video-shorts:trending" || rawCategory === "video-shorts-trending";
  const category = isCompoundVideoTrending
    ? "video-shorts"
    : rawCategory === "trending"
      ? "all"
      : rawCategory;
  const sort: MarketplaceSort =
    isCompoundVideoTrending || rawCategory === "trending"
      ? "trending"
      : options.sort ?? "popular";
  const page = Math.max(1, options.page ?? 1);
  const pageSize = Math.min(2000, Math.max(1, options.pageSize ?? 12));

  let matches = UNIFIED.skills;

  if (category && category !== "all") {
    matches = matches.filter(
      (item) =>
        item.categorySlug === category || item.category.toLowerCase() === category
    );
  }

  if (q) {
    matches = matches.filter((item) => {
      const hay = [
        item.name,
        item.description,
        item.category,
        item.author,
        ...(item.uses ?? []),
        ...item.tags,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }

  matches = matches.slice();

  if (sort === "popular") {
    matches.sort((a, b) => computeQualityWeight(b) - computeQualityWeight(a));
  } else if (sort === "trending") {
    matches.sort((a, b) => {
      const aPrio = TRENDING_FIRST_PRIORITY.get(a.slug) ?? Number.MAX_SAFE_INTEGER;
      const bPrio = TRENDING_FIRST_PRIORITY.get(b.slug) ?? Number.MAX_SAFE_INTEGER;
      if (aPrio !== bPrio) return aPrio - bPrio;
      const aHot =
        (a.isTrending ? 10_000 : 0) +
        (a.isFeatured ? 5_000 : 0) +
        a.downloads +
        a.githubStars;
      const bHot =
        (b.isTrending ? 10_000 : 0) +
        (b.isFeatured ? 5_000 : 0) +
        b.downloads +
        b.githubStars;
      return bHot - aHot;
    });
  } else if (sort === "recent") {
    matches.sort((a, b) => {
      const aPrio = RECENT_FIRST_PRIORITY.get(a.slug) ?? Number.MAX_SAFE_INTEGER;
      const bPrio = RECENT_FIRST_PRIORITY.get(b.slug) ?? Number.MAX_SAFE_INTEGER;
      if (aPrio !== bPrio) return aPrio - bPrio;
      const aRec =
        (a.isRecent ? 10_000 : 0) +
        (a.slug.startsWith("aitmpl--") ? 2_500 : 0) +
        a.downloads;
      const bRec =
        (b.isRecent ? 10_000 : 0) +
        (b.slug.startsWith("aitmpl--") ? 2_500 : 0) +
        b.downloads;
      return bRec - aRec;
    });
  } else {
    // Overall popularity & download demand (#1 -> #1,440)
    matches.sort((a, b) => {
      const dDiff = b.downloads - a.downloads;
      if (dDiff !== 0) return dDiff;
      return b.githubStars - a.githubStars;
    });
  }

  const totalAvailable = matches.length;
  const totalPages = Math.max(1, Math.ceil(totalAvailable / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    skills: matches.slice(start, start + pageSize),
    categories: UNIFIED.categories,
    totalAvailable,
    page: safePage,
    pageSize,
    totalPages,
  };
}

export function getInitialUnifiedHubData(): InitialCuratedHubData {
  const popular = queryUnifiedCatalog({ sort: "popular", page: 1, pageSize: 12 });
  const trending = queryUnifiedCatalog({ sort: "trending", page: 1, pageSize: 6 });
  const recent = queryUnifiedCatalog({ sort: "recent", page: 1, pageSize: 6 });
  const detailSlugs = [
    ...popular.skills.slice(0, 12).map((s) => s.slug),
    ...trending.skills.slice(0, 3).map((s) => s.slug),
    ...recent.skills.slice(0, 3).map((s) => s.slug),
  ];

  return {
    discoverSkills: popular.skills,
    trendingSkills: trending.skills,
    recentSkills: recent.skills,
    categories: popular.categories,
    totalPages: popular.totalPages,
    totalAvailable: popular.totalAvailable,
    detailsBySlug: {
      ...getCuratedDetailsBatch(detailSlugs),
      ...getAitmplSkillDetailsSummaryBatch(detailSlugs),
      ...getUiSkillDetailsSummaryBatch(detailSlugs),
    },
  };
}
