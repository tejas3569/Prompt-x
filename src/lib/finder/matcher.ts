import type {
  FinderCoverage,
  FinderDomainId,
  FinderGenerateRequest,
  FinderMatchRequest,
  FinderMatchResponse,
  FinderMissingPiece,
  GeneratedPackResponse,
  MatchedPromptItem,
  MatchedSkillItem,
} from "../../types/finder.ts";
import type { LibraryPrompt } from "../../types/prompt-library.ts";
import type {
  MarketplaceSkillSummary,
  SkillStructuredSections,
  SkillTargetAgent,
} from "../../types/skill.ts";
import { ALL_LIBRARY_PROMPTS } from "../prompts/catalog.ts";
import { renderCanonicalSkillMd } from "../skills/ai-skills.ts";
import { scanSkillSafety, slugifySkillName } from "../skills/parser.ts";
import { evaluateSkillQualityDeterministic } from "../skills/quality.ts";
import { queryUnifiedCatalog } from "../skills/unified-catalog.ts";
import {
  detectFinderDomain,
  FINDER_DOMAIN_BY_ID,
  getQuestionsForDomain,
} from "./questions.ts";

const STOP_WORDS = new Set([
  "a",
  "an",
  "the",
  "and",
  "or",
  "but",
  "for",
  "with",
  "to",
  "of",
  "in",
  "on",
  "at",
  "by",
  "from",
  "is",
  "are",
  "was",
  "be",
  "this",
  "that",
  "these",
  "those",
  "it",
  "its",
  "as",
  "into",
  "about",
  "want",
  "need",
  "like",
  "make",
  "build",
  "create",
  "help",
  "me",
  "my",
  "our",
  "your",
  "you",
  "can",
  "will",
  "should",
  "would",
  "just",
  "some",
  "more",
  "get",
  "give",
  "use",
  "using",
  "also",
  "option",
  "suit",
  "find",
  "best",
  "good",
  "great",
  "type",
  "idea",
  "info",
  "information",
  "how",
  "what",
  "which",
  "that",
  "they",
  "them",
  "then",
  "very",
  "no",
  "not",
  "preference",
  "any",
  "tool",
  "assistant",
  "ai",
  "skill",
  "skills",
  "prompt",
  "prompts",
]);

const SYNONYM_MAP: Record<string, string[]> = {
  website: ["web", "frontend", "react", "nextjs", "landing", "ui", "tailwind", "site"],
  web: ["website", "frontend", "react", "nextjs", "html", "css"],
  site: ["website", "landing", "frontend", "web"],
  landing: ["landing", "hero", "conversion", "marketing", "website", "saas"],
  portfolio: ["portfolio", "personal", "showcase", "frontend", "design", "animation"],
  ecommerce: ["store", "shop", "cart", "checkout", "product", "commerce"],
  store: ["ecommerce", "shop", "product", "commerce"],
  saas: ["saas", "pricing", "dashboard", "auth", "waitlist", "startup", "b2b"],
  dashboard: ["dashboard", "analytics", "admin", "chart", "table", "saas"],
  story: ["storyboard", "video", "narrative", "scene", "script", "short", "visual"],
  visual: ["image", "video", "storyboard", "design", "render", "art"],
  visuals: ["image", "video", "storyboard", "design", "render", "art"],
  video: ["video", "shorts", "veo", "sora", "runway", "storyboard", "motion", "reel"],
  short: ["shorts", "faceless", "reel", "tiktok", "youtube", "vertical", "video"],
  shorts: ["shorts", "faceless", "reel", "tiktok", "youtube", "vertical", "video"],
  reel: ["reels", "shorts", "video", "vertical", "tiktok"],
  image: ["image", "photo", "studio", "render", "illustration", "poster", "imagen"],
  photo: ["image", "photoreal", "camera", "studio", "lighting"],
  product: ["product", "studio", "commercial", "ecommerce", "saas"],
  anime: ["anime", "illustration", "illustrated", "cartoon", "art"],
  "3d": ["3d", "webgl", "three", "isometric", "blender", "render", "shader"],
  mobile: ["mobile", "ios", "android", "expo", "swiftui", "flutter", "react-native"],
  ios: ["ios", "swiftui", "mobile", "iphone", "apple"],
  android: ["android", "mobile", "kotlin", "flutter"],
  api: ["api", "rest", "graphql", "backend", "endpoint", "webhook", "server"],
  backend: ["backend", "api", "server", "database", "auth", "node", "postgres"],
  database: ["database", "postgres", "supabase", "sql", "rls", "schema", "migration"],
  supabase: ["supabase", "postgres", "rls", "auth", "sql", "database"],
  security: ["security", "appsec", "owasp", "audit", "vulnerability", "auth", "privacy"],
  auth: ["auth", "oauth", "login", "security", "rls", "jwt"],
  agent: ["agent", "mcp", "automation", "workflow", "orchestration", "system"],
  automation: ["automation", "workflow", "n8n", "zapier", "agent", "webhook"],
  mcp: ["mcp", "agent", "tool", "server", "claude"],
  seo: ["seo", "search", "content", "marketing", "meta", "ranking"],
  marketing: ["marketing", "growth", "seo", "copy", "launch", "campaign", "gtm"],
  email: ["email", "outreach", "cold", "newsletter", "sequence", "drip"],
  copy: ["copy", "copywriting", "writing", "headline", "landing", "marketing"],
  design: ["design", "ui", "ux", "typography", "system", "figma", "layout"],
  motion: ["motion", "animation", "framer", "gsap", "60fps", "transition"],
  animation: ["animation", "motion", "framer", "gsap", "60fps", "svg", "lottie"],
  research: ["research", "analysis", "report", "brief", "competitor", "citation"],
  data: ["data", "analytics", "sql", "csv", "spreadsheet", "chart", "report"],
  study: ["study", "learning", "roadmap", "exam", "explain", "tutor"],
  debug: ["debug", "debugging", "testing", "error", "bug", "qa"],
  nextjs: ["nextjs", "next", "react", "frontend", "tailwind", "app-router"],
  tailwind: ["tailwind", "css", "frontend", "ui", "styling"],
  cinematic: ["cinematic", "film", "camera", "lighting", "video", "moody"],
  explainer: ["explainer", "shorts", "educational", "infographic", "script", "diagram"],
  isometric: ["isometric", "3d", "render", "clay", "glass"],
  minimal: ["minimal", "minimalist", "clean", "editorial", "brand"],
  dark: ["dark", "obsidian", "modern", "tech", "sleek"],
  voiceover: ["voiceover", "narration", "audio", "script", "shorts"],
};

const VALID_TARGET_AGENTS: Set<SkillTargetAgent> = new Set([
  "Claude",
  "Claude Code",
  "ChatGPT",
  "Codex",
  "Cursor",
  "Gemini",
  "Windsurf",
  "GitHub Copilot",
  "Universal",
]);

const ANSWER_LABEL_MAP: Record<string, string> = {
  saas: "SaaS / Product website",
  landing: "Marketing landing page",
  portfolio: "Portfolio / Personal website",
  ecommerce: "E-commerce store",
  dashboard: "Web app / Dashboard",
  "blog-docs": "Blog / Docs / Directory",
  "minimal-clean": "Minimal & clean aesthetic",
  "dark-modern": "Dark modern tech aesthetic",
  "editorial-bold": "Bold editorial aesthetic",
  "playful-motion": "Animated & interactive",
  nextjs: "Next.js + Tailwind CSS",
  react: "React + Vite",
  "html-css": "HTML, CSS, and JavaScript",
  "no-preference": "Best-fit modern stack",
  video: "Video scenes / Short",
  image: "Image set / Keyframes",
  both: "Both images and video scenes",
  "cinematic-live": "Cinematic / Realistic",
  "3d-isometric": "3D render / Isometric",
  "anime-illustrated": "Illustrated / Anime",
  "product-studio": "Product / Commercial studio",
  "explainer-motion": "Explainer / Infographic motion",
  "minimal-brand": "Minimal / Editorial brand",
  dramatic: "Dramatic & moody lighting",
  "warm-hopeful": "Warm golden lighting",
  "crisp-clean": "Bright & clean lighting",
  futuristic: "Futuristic / neon lighting",
  "react-native": "React Native / Expo",
  swiftui: "iOS SwiftUI",
  flutter: "Flutter",
  pwa: "Mobile-first Web / PWA",
  "ui-ux": "Screens & UX polish",
  mvp: "Full app architecture",
  motion: "Gestures & animations",
  performance: "Speed & store readiness",
  "api-routes": "REST / GraphQL API routes",
  "database-rls": "Database schema & RLS policies",
  "auth-security": "Authentication & security hardening",
  webhooks: "Payments & webhooks",
  "nextjs-supabase": "Next.js + Supabase",
  "node-postgres": "Node.js + PostgreSQL",
  "python-fastapi": "Python + FastAPI",
  "coding-skill": "Coding agent SKILL.md",
  automation: "Task automation workflow",
  "mcp-tool": "MCP server / tool calling",
  "rag-chatbot": "Knowledge / RAG assistant",
  "landing-copy": "Landing page copy",
  seo: "SEO & content strategy",
  "email-outreach": "Email & outreach sequence",
  "launch-gtm": "Full launch / GTM plan",
  "crisp-direct": "Crisp & direct voice",
  "warm-friendly": "Warm & friendly voice",
  executive: "Executive & authoritative voice",
  "bold-creative": "Bold & story-driven voice",
  "design-system": "Design system & tokens",
  "motion-ui": "Animations & micro-interactions",
  "a11y-audit": "UX & accessibility audit",
  "visual-brand": "Brand & visual direction",
  "dark-precision": "Dark precision aesthetic",
  "minimal-swiss": "Minimal editorial aesthetic",
  "tactile-3d": "Tactile 3D glass aesthetic",
  "warm-craft": "Warm human craft aesthetic",
  report: "Structured research brief",
  comparison: "Comparison / decision matrix",
  "data-analysis": "Data & spreadsheet analysis",
  "study-plan": "Learning / study roadmap",
  concise: "Quick executive summary",
  balanced: "Balanced breakdown",
  deep: "Deep expert dive",
  focused: "Focused & quick",
  standard: "Standard",
  comprehensive: "Deep expert",
  build: "Build or code it",
  visual: "Create visuals / video",
  write: "Write or explain",
  plan: "Plan, audit, or automate",
};

function tokenizeText(raw: string): string[] {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9+.#-]+/g, " ")
    .split(/\s+/)
    .map((t) => t.replace(/^[.-]+|[.-]+$/g, ""))
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));
}

function formatAnswerValue(val: string | string[] | undefined): string {
  if (!val) return "";
  if (Array.isArray(val)) {
    return val
      .map((item) => ANSWER_LABEL_MAP[item] ?? item)
      .filter(Boolean)
      .join(", ");
  }
  return ANSWER_LABEL_MAP[val] ?? val.trim();
}

function flattenAnswersText(answers?: Record<string, string | string[]>): string {
  if (!answers) return "";
  return Object.values(answers)
    .flatMap((v) => (Array.isArray(v) ? v : [v]))
    .map((s) => String(s ?? "").trim())
    .filter((s) => s.length > 0 && s !== "no-preference" && s !== "Universal")
    .join(" ");
}

function expandTerms(coreTokens: string[]): {
  core: Set<string>;
  expanded: Set<string>;
} {
  const core = new Set(coreTokens);
  const expanded = new Set(coreTokens);
  for (const tok of coreTokens) {
    const syns = SYNONYM_MAP[tok];
    if (syns) {
      for (const s of syns) expanded.add(s);
    }
    if (tok.endsWith("s") && tok.length > 4) {
      const singular = tok.slice(0, -1);
      expanded.add(singular);
      const sSyns = SYNONYM_MAP[singular];
      if (sSyns) sSyns.forEach((s) => expanded.add(s));
    }
  }
  return { core, expanded };
}

function countWordMatch(hay: string, term: string): boolean {
  if (term.length <= 2) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`).test(hay);
  }
  return hay.includes(term);
}

// Strong relevance thresholds
const SKILL_GOOD_THRESHOLD = 46;
const PROMPT_GOOD_THRESHOLD = 46;
const SKILL_MIN_DISPLAY = 26;
const PROMPT_MIN_DISPLAY = 26;

function scoreSkill(
  skill: MarketplaceSkillSummary,
  coreTerms: Set<string>,
  expandedTerms: Set<string>,
  answerTerms: Set<string>,
  domain: FinderDomainId,
  preferredCategories: Set<string>,
  rawIdeaLower: string
): { score: number; reasons: string[] } {
  const nameL = skill.name.toLowerCase();
  const descL = skill.description.toLowerCase();
  const tagsL = skill.tags.map((t) => t.toLowerCase());
  const tagsJoined = tagsL.join(" ");
  const usesJoined = (skill.uses ?? []).join(" ").toLowerCase();
  const catL = `${skill.categorySlug} ${skill.category}`.toLowerCase();
  const combined = `${nameL} ${descL} ${tagsJoined} ${usesJoined} ${catL}`;

  let raw = 0;
  let coreHits = 0;
  const matchedLabels: string[] = [];

  for (const term of coreTerms) {
    let hit = false;
    if (countWordMatch(nameL, term)) {
      raw += 24;
      hit = true;
    }
    if (tagsL.some((t) => t === term || t.includes(term))) {
      raw += 16;
      hit = true;
    }
    if (countWordMatch(usesJoined, term)) {
      raw += 12;
      hit = true;
    }
    if (countWordMatch(descL, term)) {
      raw += 10;
      hit = true;
    }
    if (hit) {
      coreHits += 1;
      if (matchedLabels.length < 4 && !matchedLabels.includes(term)) {
        matchedLabels.push(term);
      }
    }
  }

  const matchedRoots = new Set<string>();
  const toRoot = (t: string) => (t.endsWith("s") && t.length > 4 ? t.slice(0, -1) : t);
  for (const term of coreTerms) {
    matchedRoots.add(toRoot(term));
  }

  for (const term of expandedTerms) {
    if (coreTerms.has(term) || matchedRoots.has(toRoot(term))) continue;
    if (countWordMatch(nameL, term)) {
      raw += 10;
      if (matchedLabels.length < 4 && !matchedLabels.includes(term)) {
        matchedLabels.push(term);
      }
    } else if (tagsL.some((t) => t === term || t.includes(term))) {
      raw += 7;
    } else if (countWordMatch(descL, term)) {
      raw += 4;
    }
  }

  for (const term of answerTerms) {
    if (countWordMatch(nameL, term) || tagsL.some((t) => t.includes(term))) {
      raw += 10;
      if (matchedLabels.length < 4 && !matchedLabels.includes(term)) {
        matchedLabels.push(term);
      }
    } else if (countWordMatch(combined, term)) {
      raw += 5;
    }
  }

  // Exact short phrase bonus inside name/desc
  const cleanPhrase = rawIdeaLower.replace(/[^a-z0-9\s]/g, "").trim();
  if (cleanPhrase.length >= 6 && cleanPhrase.length <= 40) {
    if (nameL.includes(cleanPhrase)) raw += 26;
    else if (descL.includes(cleanPhrase)) raw += 14;
  }

  // Only award category affinity if there is at least SOME textual relevance
  if (preferredCategories.has(skill.categorySlug) && (coreHits > 0 || raw >= 12)) {
    raw += domain === "general" ? 4 : 14;
  }

  // Subtle quality bonus when relevant
  if (raw >= 18) {
    if (skill.isCurated) raw += 6;
    if (skill.isFeatured) raw += 5;
    if (skill.downloads > 200) raw += 3;
  }

  // If user asked for niche terms that matched ZERO core words AND low expanded overlap, cap tightly
  if (coreTerms.size >= 2 && coreHits === 0 && raw < 28) {
    return { score: Math.min(20, Math.round(raw)), reasons: [] };
  }

  // Normalize cleanly to 0..100 so strong multi-signal matches reach 90-100%,
  // while low-overlap niche queries stay truthfully lower.
  let score = Math.max(0, Math.min(100, Math.round((raw / (raw + 34)) * 116)));
  if (coreTerms.size >= 4) {
    const coverageRatio = coreHits / Math.min(coreTerms.size, 5);
    if (coreHits <= 1 && coverageRatio < 0.34) {
      score = Math.min(38, Math.round(score * 0.55));
    } else if (coverageRatio < 0.4) {
      score = Math.round(score * 0.84);
    }
  }
  const reasons: string[] = [];
  if (matchedLabels.length > 0) {
    reasons.push(`Matches: ${matchedLabels.join(", ")}`);
  }
  if (preferredCategories.has(skill.categorySlug) && score >= 40) {
    reasons.push(skill.category.replace(/\s*\(\d+\)\s*$/, ""));
  }
  return { score, reasons };
}

function scorePrompt(
  prompt: LibraryPrompt,
  coreTerms: Set<string>,
  expandedTerms: Set<string>,
  answerTerms: Set<string>,
  domain: FinderDomainId,
  preferredCategories: Set<string>,
  rawIdeaLower: string
): { score: number; reasons: string[] } {
  const titleL = prompt.title.toLowerCase();
  const sumL = prompt.summary.toLowerCase();
  const tagsL = prompt.tags.map((t) => t.toLowerCase());
  const tagsJoined = tagsL.join(" ");
  const promptBodyL = prompt.prompt.toLowerCase().slice(0, 500);
  const combined = `${titleL} ${sumL} ${tagsJoined} ${prompt.category}`;

  let raw = 0;
  let coreHits = 0;
  const matchedLabels: string[] = [];

  for (const term of coreTerms) {
    let hit = false;
    if (countWordMatch(titleL, term)) {
      raw += 24;
      hit = true;
    }
    if (tagsL.some((t) => t === term || t.includes(term))) {
      raw += 16;
      hit = true;
    }
    if (countWordMatch(sumL, term)) {
      raw += 12;
      hit = true;
    }
    if (!hit && countWordMatch(promptBodyL, term)) {
      raw += 6;
      hit = true;
    }
    if (hit) {
      coreHits += 1;
      if (matchedLabels.length < 4 && !matchedLabels.includes(term)) {
        matchedLabels.push(term);
      }
    }
  }

  const matchedRootsP = new Set<string>();
  const toRootP = (t: string) => (t.endsWith("s") && t.length > 4 ? t.slice(0, -1) : t);
  for (const term of coreTerms) {
    matchedRootsP.add(toRootP(term));
  }

  for (const term of expandedTerms) {
    if (coreTerms.has(term) || matchedRootsP.has(toRootP(term))) continue;
    if (countWordMatch(titleL, term)) {
      raw += 10;
      if (matchedLabels.length < 4 && !matchedLabels.includes(term)) {
        matchedLabels.push(term);
      }
    } else if (tagsL.some((t) => t === term || t.includes(term))) {
      raw += 7;
    } else if (countWordMatch(sumL, term)) {
      raw += 4;
    }
  }

  for (const term of answerTerms) {
    if (countWordMatch(titleL, term) || tagsL.some((t) => t.includes(term))) {
      raw += 10;
      if (matchedLabels.length < 4 && !matchedLabels.includes(term)) {
        matchedLabels.push(term);
      }
    } else if (countWordMatch(combined, term)) {
      raw += 5;
    }
  }

  const cleanPhrase = rawIdeaLower.replace(/[^a-z0-9\s]/g, "").trim();
  if (cleanPhrase.length >= 6 && cleanPhrase.length <= 40) {
    if (titleL.includes(cleanPhrase)) raw += 24;
    else if (sumL.includes(cleanPhrase)) raw += 12;
  }

  if (preferredCategories.has(prompt.category) && (coreHits > 0 || raw >= 12)) {
    raw += domain === "general" ? 4 : 15;
  }

  if (raw >= 18) {
    if (prompt.source === "skillwick") raw += 6;
    if (prompt.isFeatured) raw += 4;
    if (prompt.variables.length > 0) raw += 3;
  }

  if (coreTerms.size >= 2 && coreHits === 0 && raw < 28) {
    return { score: Math.min(20, Math.round(raw)), reasons: [] };
  }

  let score = Math.max(0, Math.min(100, Math.round((raw / (raw + 32)) * 116)));
  if (coreTerms.size >= 4) {
    const coverageRatio = coreHits / Math.min(coreTerms.size, 5);
    if (coreHits <= 1 && coverageRatio < 0.34) {
      score = Math.min(38, Math.round(score * 0.55));
    } else if (coverageRatio < 0.4) {
      score = Math.round(score * 0.84);
    }
  }
  const reasons: string[] = [];
  if (matchedLabels.length > 0) {
    reasons.push(`Matches: ${matchedLabels.join(", ")}`);
  }
  if (prompt.variables.length > 0 && score >= 40) {
    reasons.push("Fillable blanks");
  }
  return { score, reasons };
}

// Cache full catalog references once per module lifecycle
let cachedAllSkills: MarketplaceSkillSummary[] | null = null;
function getAllSkillsSnapshot(): MarketplaceSkillSummary[] {
  if (!cachedAllSkills) {
    cachedAllSkills = queryUnifiedCatalog({ page: 1, pageSize: 2000 }).skills;
  }
  return cachedAllSkills;
}

export function matchSkillsAndPrompts(
  req: FinderMatchRequest
): FinderMatchResponse {
  const idea = (req.idea ?? "").trim();
  const detectedId = detectFinderDomain(idea, req.domain);
  const domainMeta = FINDER_DOMAIN_BY_ID[detectedId];
  const questions = getQuestionsForDomain(detectedId, idea);
  const limit = Math.min(8, Math.max(2, req.limit ?? 3));

  const answerText = flattenAnswersText(req.answers);
  const ideaTokens = tokenizeText(idea);
  const answerTokens = tokenizeText(answerText);
  const { core, expanded } = expandTerms([...ideaTokens, ...answerTokens]);
  const answerSet = new Set(answerTokens);

  const preferredSkillCats = new Set(domainMeta.preferredSkillCategories);
  const preferredPromptCats = new Set(domainMeta.preferredPromptCategories);

  // Storyboard outputType nudge
  if (req.outputType === "image") {
    preferredPromptCats.add("image");
    expanded.add("image");
    expanded.add("photo");
  } else if (req.outputType === "video") {
    preferredPromptCats.add("video");
    preferredSkillCats.add("video-shorts");
    expanded.add("video");
    expanded.add("shorts");
  }

  const rawIdeaLower = idea.toLowerCase();
  const allSkills = getAllSkillsSnapshot();

  const scoredSkills: MatchedSkillItem[] = [];
  for (const s of allSkills) {
    const { score, reasons } = scoreSkill(
      s,
      core,
      expanded,
      answerSet,
      detectedId,
      preferredSkillCats,
      rawIdeaLower
    );
    if (score >= SKILL_MIN_DISPLAY) {
      scoredSkills.push({
        slug: s.slug,
        name: s.name,
        description: s.description,
        category: s.category.replace(/\s*\(\d+\)\s*$/, ""),
        categorySlug: s.categorySlug,
        author: s.author,
        platforms: s.platforms,
        tags: s.tags,
        uses: s.uses ?? [],
        downloads: s.downloads,
        githubStars: s.githubStars,
        sourceUrl: s.sourceUrl,
        repoUrl: s.repoUrl,
        license: s.license,
        isCurated: Boolean(s.isCurated),
        isFeatured: Boolean(s.isFeatured),
        logoKey: s.logoKey,
        score,
        matchReasons: reasons,
      });
    }
  }
  scoredSkills.sort(
    (a, b) =>
      b.score - a.score ||
      Number(b.isCurated) - Number(a.isCurated) ||
      b.downloads - a.downloads
  );
  const topSkills = scoredSkills.slice(0, limit);

  const scoredPrompts: MatchedPromptItem[] = [];
  for (const p of ALL_LIBRARY_PROMPTS) {
    const { score, reasons } = scorePrompt(
      p,
      core,
      expanded,
      answerSet,
      detectedId,
      preferredPromptCats,
      rawIdeaLower
    );
    if (score >= PROMPT_MIN_DISPLAY) {
      scoredPrompts.push({ prompt: p, score, matchReasons: reasons });
    }
  }
  scoredPrompts.sort(
    (a, b) =>
      b.score - a.score ||
      Number(b.prompt.source === "skillwick") -
        Number(a.prompt.source === "skillwick") ||
      b.prompt.popularity - a.prompt.popularity
  );
  const topPrompts = scoredPrompts.slice(0, limit);

  const topSkillScore = topSkills[0]?.score ?? 0;
  const topPromptScore = topPrompts[0]?.score ?? 0;
  const hasGoodSkill = topSkillScore >= SKILL_GOOD_THRESHOLD;
  const hasGoodPrompt = topPromptScore >= PROMPT_GOOD_THRESHOLD;

  let coverage: FinderCoverage = "none";
  let missing: FinderMissingPiece = "both";
  let coverageSummary = "";

  if (hasGoodSkill && hasGoodPrompt) {
    coverage = "strong";
    missing = "none";
    coverageSummary =
      "Great match! We found ready-to-use Skills and Prompts in Skillwick for your idea. You can use them right away or generate a custom tailored pack.";
  } else if (hasGoodSkill && !hasGoodPrompt) {
    coverage = "partial";
    missing = "prompt";
    coverageSummary =
      "We found strong matching Skills in our hub, but no exact Prompt for your details. Generate a custom Prompt (or full pack) tailored to your idea.";
  } else if (!hasGoodSkill && hasGoodPrompt) {
    coverage = "partial";
    missing = "skill";
    coverageSummary =
      "We found strong matching Prompts in our library, but no exact Skill for this niche. Generate a custom SKILL.md (or full pack) tailored to your workflow.";
  } else {
    coverage = "none";
    missing = "both";
    coverageSummary =
      "No close match exists in Skillwick's catalog for this exact idea yet. Generate a custom Skill + Prompt built specifically for your answers.";
  }

  return {
    idea,
    detectedDomain: domainMeta,
    questions,
    coverage,
    missing,
    coverageSummary,
    topSkillScore,
    topPromptScore,
    skills: topSkills,
    prompts: topPrompts,
    recommendGenerate: coverage !== "strong",
    catalogStats: {
      totalSkillsScanned: allSkills.length,
      totalPromptsScanned: ALL_LIBRARY_PROMPTS.length,
    },
  };
}

function resolveTargetAgent(
  req: FinderGenerateRequest,
  domain: FinderDomainId
): SkillTargetAgent {
  if (req.targetAgent && VALID_TARGET_AGENTS.has(req.targetAgent)) {
    return req.targetAgent;
  }
  const answerTool = req.answers?.targetTool;
  if (typeof answerTool === "string" && VALID_TARGET_AGENTS.has(answerTool as SkillTargetAgent)) {
    return answerTool as SkillTargetAgent;
  }
  return FINDER_DOMAIN_BY_ID[domain].defaultTargetAgent;
}

function resolveTargetPlatform(
  req: FinderGenerateRequest,
  agent: SkillTargetAgent,
  domain: FinderDomainId
): string {
  if (req.targetPlatform?.trim()) return req.targetPlatform.trim();
  if (agent === "Claude" || agent === "Claude Code") return "claude";
  if (agent === "ChatGPT" || agent === "Codex") return "chatgpt";
  if (agent === "Gemini") return "gemini";
  if (agent === "GitHub Copilot") return "copilot";
  return FINDER_DOMAIN_BY_ID[domain].defaultPromptPlatform;
}

function buildHumanSummaryTitle(idea: string, domain: FinderDomainId): string {
  const words = idea
    .replace(/[^\w\s-]/g, " ")
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0)
    .slice(0, 6);
  if (words.length === 0) return `${FINDER_DOMAIN_BY_ID[domain].shortLabel} Specialist`;
  const title = words
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
  return title.slice(0, 56);
}

function formatAnswersLines(answers?: Record<string, string | string[]>): string[] {
  if (!answers) return [];
  const labelMap: Record<string, string> = {
    siteType: "Website type",
    visualStyle: "Visual style",
    techStack: "Tech stack",
    targetTool: "Target AI tool",
    visualOutput: "Output format",
    visualMood: "Mood & lighting",
    platform: "Platform",
    appFocus: "Focus",
    backendFocus: "Backend focus",
    backendStack: "Stack",
    agentType: "Agent type",
    marketingGoal: "Marketing goal",
    tone: "Tone / voice",
    designDeliverable: "Deliverable",
    vibe: "Aesthetic vibe",
    researchType: "Output type",
    depth: "Depth",
    goalType: "Main goal",
    extraDetails: "Specific details",
  };
  return Object.entries(answers)
    .map(([k, v]) => {
      const formatted = formatAnswerValue(v);
      if (!formatted) return "";
      return `- ${labelMap[k] ?? k}: ${formatted}`;
    })
    .filter(Boolean);
}

function mapDomainToSkillCategory(domain: FinderDomainId): string {
  switch (domain) {
    case "website":
      return "Web & Frontend";
    case "story-visual":
      return "Design & Creative";
    case "mobile":
      return "Mobile";
    case "backend-api":
      return "API & Backend";
    case "ai-agent":
      return "AI & Agents";
    case "marketing":
      return "Business & Marketing";
    case "design":
      return "Design & Creative";
    case "research-data":
      return "Data & Analytics";
    default:
      return "Productivity";
  }
}

/**
 * Deterministic Instant Blueprint generator — ensures users ALWAYS receive a
 * complete, well-structured Skill (SKILL.md) + tailored Prompt even when live AI
 * keys are not configured or offline.
 */
export function buildInstantGeneratedPack(
  req: FinderGenerateRequest
): GeneratedPackResponse {
  const idea = req.idea.trim() || "Custom project workflow";
  const domain = detectFinderDomain(idea, req.domain);
  const domainMeta = FINDER_DOMAIN_BY_ID[domain];
  const targetAgent = resolveTargetAgent(req, domain);
  const targetPlatform = resolveTargetPlatform(req, targetAgent, domain);
  const skillCategory = mapDomainToSkillCategory(domain);
  const shortTitle = buildHumanSummaryTitle(idea, domain);
  const answerLines = formatAnswersLines(req.answers);

  const skillName =
    domain === "website"
      ? `${shortTitle.replace(/Website/i, "").trim() || "Modern"} Web Builder`.trim()
      : domain === "story-visual"
        ? `${shortTitle.slice(0, 32).trim()} Visual Director`.trim()
        : `${shortTitle.slice(0, 36).trim()} Specialist`.trim();

  const slug = slugifySkillName(skillName);
  const extra =
    typeof req.answers?.extraDetails === "string"
      ? req.answers.extraDetails.trim()
      : "";

  const domainInstructions: Record<FinderDomainId, string[]> = {
    website: [
      "Start with a clear page hierarchy, mobile-first responsive grid, and strong above-the-fold value proposition.",
      "Keep typography paired cleanly with >= 4.5:1 text contrast, consistent spacing tokens, and accessible interactive states.",
      "Separate data/layout cleanly from interactive client components; avoid bloat and unused dependencies.",
      "Include realistic empty, loading, and error states plus clean SEO metadata and OpenGraph tags.",
    ],
    "story-visual": [
      "Lock a shared Consistency Guide (subject appearance, palette, lighting direction, and lens mood) across every shot.",
      "Write natural, descriptive prompts naming subject action, framing, camera movement, lighting, and exact aspect ratio.",
      "For video, pace scenes cleanly with explicit timecodes, one smooth camera move per clip, and audio/narration cues.",
      "Avoid conflicting buzzwords and include a concise list of visual artifacts to avoid.",
    ],
    mobile: [
      "Design thumb-friendly touch targets (>= 44pt), safe-area insets, and smooth native-feeling navigation transitions.",
      "Handle loading skeletons, offline states, and permission prompts gracefully without blocking the user.",
      "Optimize list virtualization, image caching, and 60fps gestures for mid-range devices.",
    ],
    "backend-api": [
      "Validate every external input strictly with schemas and return predictable HTTP status codes without leaking internals.",
      "Verify authentication and tenant authorization before any database read or mutation; enforce RLS where applicable.",
      "Add rate limiting, idempotency on webhooks/writes, and explicit handling for upstream timeouts.",
    ],
    "ai-agent": [
      "Define explicit scope boundaries, tool permissions, and stop conditions before executing multi-step tasks.",
      "Require structured output schemas and surface uncertainties clearly rather than inventing missing facts.",
      "Verify changes with automated tests or dry-run checks before committing side effects.",
    ],
    marketing: [
      "Lead with the customer's concrete pain point, clear differentiation, and one unmistakable call-to-action.",
      "Keep copy crisp, scannable, and free of hollow hype words; back claims with specific benefits or proof slots.",
      "Adapt formatting naturally for the channel (landing page sections, email cadence, SEO metadata, or pitch flow).",
    ],
    design: [
      "Anchor every visual choice in semantic color, spacing, radius, and typography tokens for consistency.",
      "Prioritize visual hierarchy, calm negative space, accessible contrast, and reduced-motion support.",
      "Specify exact states (default, hover, focus-visible, active, disabled, empty) for interactive components.",
    ],
    "research-data": [
      "Separate verified facts, stated assumptions, and open questions clearly so decisions stay trustworthy.",
      "Use structured tables, decision matrices, or ranked recommendations tied to explicit criteria.",
      "Close with prioritized next steps and concrete risks to watch.",
    ],
    general: [
      "Clarify the exact objective, constraints, audience, and definition of done before producing the final output.",
      "Break complex tasks into clear sequential milestones with testable quality checkpoints.",
      "Keep outputs direct, actionable, and tailored to the user's stated context without generic filler.",
    ],
  };

  const domainWorkflows: Record<FinderDomainId, string[]> = {
    website: [
      "Confirm site sections, user journey, and brand direction from the brief.",
      "Establish design tokens (colors, fonts, spacing) and core reusable UI primitives.",
      "Build responsive sections end-to-end with realistic sample copy and micro-interactions.",
      "Verify mobile/desktop layouts, keyboard focus, contrast, and production build health.",
    ],
    "story-visual": [
      "Extract core narrative beats, subject details, mood, and target AI app format.",
      "Draft the reusable Consistency Guide to keep characters, objects, and lighting locked.",
      "Generate ordered scene-by-scene image or timed video prompts with framing and audio cues.",
      "Review continuity across frames and export copy-ready blocks for immediate pasting.",
    ],
    mobile: [
      "Map core screens, navigation flow, and offline/state requirements.",
      "Create reusable themed primitives respecting platform safe areas and typography.",
      "Implement screens with smooth transitions, loading states, and error recovery.",
      "Test on narrow/large screen sizes and verify performance and accessibility.",
    ],
    "backend-api": [
      "Define request/response contracts, database tables, and ownership rules.",
      "Implement auth verification, schema validation, and rate limiting at the route boundary.",
      "Write safe, indexed queries and idempotent mutation logic with structured error handling.",
      "Verify happy-path, unauthorized, malformed, and edge-case tests.",
    ],
    "ai-agent": [
      "Define triggers, required inputs, allowed tools, and explicit guardrails.",
      "Author step-by-step execution rules and deterministic fallback handling.",
      "Add concrete input/output examples covering typical and edge-case runs.",
      "Validate output quality against a checklist before returning results.",
    ],
    marketing: [
      "Clarify target audience, core pain point, offer, and desired conversion action.",
      "Draft structured messaging pillars and hook variations.",
      "Produce complete channel-ready copy with clear hierarchy and CTA placement.",
      "Tighten phrasing for clarity, credibility, and voice consistency.",
    ],
    design: [
      "Define aesthetic direction, contrast targets, and semantic token scale.",
      "Build core layout structure and interactive component states.",
      "Layer subtle, purposeful motion respecting reduced-motion preferences.",
      "Run a final visual polish and accessibility check across breakpoints.",
    ],
    "research-data": [
      "Frame the core question, scope, and evaluation criteria.",
      "Synthesize findings into clear structured sections and comparison tables.",
      "Highlight trade-offs, blind spots, and confidence levels explicitly.",
      "Deliver an executive summary and actionable recommendation checklist.",
    ],
    general: [
      "Restate the goal, target audience, and success criteria concisely.",
      "Plan the cleanest structure and step-by-step execution path.",
      "Execute with concrete examples, clear formatting, and zero filler.",
      "Review output against all user constraints before finalizing.",
    ],
  };

  const contextTags = tokenizeText(`${idea} ${flattenAnswersText(req.answers)}`)
    .slice(0, 5);
  const tags = Array.from(
    new Set([domainMeta.id, ...domainMeta.preferredSkillCategories.slice(0, 2), ...contextTags])
  ).slice(0, 6);

  const sections: SkillStructuredSections = {
    purpose: `Guide ${targetAgent} to execute "${idea}" with repeatable, high-craft standards${answerLines.length > 0 ? " aligned to the user's selected preferences" : ""}.`,
    triggers: [
      `When working on: ${idea.slice(0, 120)}`,
      `When creating or refining ${domainMeta.label.toLowerCase()} deliverables`,
      ...(extra ? [`When handling requirements such as: ${extra.slice(0, 110)}`] : []),
    ],
    instructions: [
      ...domainInstructions[domain],
      ...(answerLines.length > 0
        ? [`Honor the user's chosen configuration: ${answerLines.map((l) => l.replace(/^- /, "")).join("; ")}.`]
        : []),
      ...(extra ? [`Explicit requirement to respect: ${extra}`] : []),
    ],
    workflows: domainWorkflows[domain],
    examples: [
      `Input: "${idea.slice(0, 110)}" -> Output: Structured, ready-to-use ${domainMeta.shortLabel.toLowerCase()} plan and deliverable following all constraints above.`,
      ...(extra
        ? [`Constraint check: Ensure "${extra.slice(0, 90)}" is addressed explicitly in the final result.`]
        : [`Quality check: Verify accessibility, clarity, and completeness before finishing.`]),
    ],
    guidelines: [
      "Stay faithful to the user's stated goal and constraints without unnecessary bloat.",
      "Ask a crisp clarifying question only when a critical requirement is truly missing.",
      "Never introduce insecure defaults, fabricated metrics, or placeholder claims.",
    ],
    outputFormat:
      domain === "website"
        ? "Return a clean site blueprint, design tokens, complete responsive code, and verification checklist."
        : domain === "story-visual"
          ? "Return a reusable Consistency Guide followed by numbered, copy-ready image or timed video scene prompts."
          : "Return a concise plan, the complete copy-ready deliverable, and a short verification checklist.",
  };

  const supportedAgents = Array.from(
    new Set([targetAgent, "Claude Code", "Cursor", "ChatGPT", "Gemini", "Universal"])
  );

  const skillMd = renderCanonicalSkillMd({
    name: skillName,
    slug,
    description: sections.purpose.slice(0, 220),
    category: skillCategory,
    targetAgent,
    supportedAgents,
    tags,
    sections,
  });

  const quality = evaluateSkillQualityDeterministic(skillName, skillMd, targetAgent);
  const safetyWarnings = scanSkillSafety(skillMd);

  const promptLines: string[] = [
    `Act as a senior ${domainMeta.label} specialist.`,
    "",
    `## Goal`,
    idea,
  ];
  if (answerLines.length > 0) {
    promptLines.push("", "## Requirements & Preferences", ...answerLines);
  }
  promptLines.push(
    "",
    "## Standards to Follow",
    ...sections.instructions.slice(0, 5).map((line) => `- ${line}`),
    "",
    "## Expected Deliverable",
    sections.outputFormat,
    "",
    "Before finishing, briefly list the key trade-offs or assumptions you made and give me 2 quick next steps to improve the result."
  );

  const customPrompt = promptLines.join("\n");

  return {
    domain,
    sourceMode: "instant-blueprint",
    rationale: `Generated a custom ${domainMeta.shortLabel} Skill + Prompt blueprint tailored to your exact idea and answers.`,
    skill: {
      name: skillName,
      slug,
      description: sections.purpose.slice(0, 220),
      category: skillCategory,
      targetAgent,
      supportedAgents,
      tags,
      skillMd,
      sections,
      supportingFiles: [],
      quality,
      safetyWarnings,
    },
    prompt: {
      title: `${shortTitle} — Tailored Prompt`,
      summary: `Ready-to-paste prompt crafted for ${targetPlatform.toUpperCase()} based on your idea and answers.`,
      targetPlatform,
      prompt: customPrompt,
      usageTip: `Save or paste the Skill into ${targetAgent} for reusable rules, then run this Prompt to execute your exact idea right away.`,
      variables: [],
    },
  };
}

export function buildFinderGenerateAIPrompts(req: FinderGenerateRequest): {
  systemPrompt: string;
  userPrompt: string;
  maxTokens: number;
} {
  const domain = detectFinderDomain(req.idea, req.domain);
  const domainMeta = FINDER_DOMAIN_BY_ID[domain];
  const targetAgent = resolveTargetAgent(req, domain);
  const targetPlatform = resolveTargetPlatform(req, targetAgent, domain);
  const answerLines = formatAnswersLines(req.answers);

  const platformNative =
    targetPlatform.toLowerCase().includes("claude")
      ? "Because the prompt targets Claude, separate sections with crisp XML tags (<role>, <context>, <instructions>, <constraints>, <output_format>) where helpful, and require a short verification check before responding."
      : `Format the prompt cleanly with scannable Markdown sections optimized for ${targetPlatform}.`;

  const systemPrompt = [
    "You are Skillwick's Principal AI Skill & Prompt Architect — operating to the exact engineering standard of Anthropic Claude and staff-level AI systems engineers.",
    "Given a user's idea and clarifying answers, craft ONE deeply specialized, production-grade agent Skill (SKILL.md sections) AND ONE exceptionally accurate, immediately pasteable Prompt that pair together seamlessly.",
    "Return ONLY valid JSON with no markdown fences around the JSON and no extra commentary.",
    'JSON schema: {"rationale": string, "skill": {"name": string, "description": string, "tags": string[], "purpose": string, "triggers": string[], "instructions": string[], "workflows": string[], "examples": string[], "guidelines": string[], "outputFormat": string}, "prompt": {"title": string, "summary": string, "prompt": string, "usageTip": string, "variables": string[]}}',
    "Strict Frontier-LLM Quality Bar (target 95-100/100 on Skillwick's Quality Rubric):",
    "- ANTI-SLOP BANLIST: NEVER write vague filler ('world-class expert', 'be creative', 'ensure high quality', 'write clean code', 'follow best practices'). Every single rule MUST be concrete, domain-specific, and observable in the output.",
    "- skill.name: Crisp, memorable 2-4 word specialist name (never generic like 'AI Helper' or 'Pro').",
    "- skill.description: 25-45 clear words stating the exact problem solved, stack/craft, and deliverable.",
    "- skill.purpose: Concrete scope + explicit boundary non-goals (what this skill deliberately does NOT do so the agent never drifts).",
    "- skill.triggers: 4-5 razor-sharp activation phrases, file types, or scenarios + 1 clear non-trigger boundary.",
    "- skill.instructions: 7-10 opinionated, verifiable domain rules covering architecture/craft, edge cases, failure-mode prevention, performance, security, and accessibility.",
    "- skill.workflows: 4-5 numbered execution phases from discovery/inspect -> plan -> execute -> automated/visual verify -> concise report.",
    "- skill.examples: 3 realistic 'Scenario -> Action -> Verifiable Output' walkthroughs tailored to this exact idea (include short fenced code/template snippets inside strings when technical).",
    "- skill.guidelines: 4-6 explicit anti-patterns & common LLM failure modes to avoid.",
    "- skill.outputFormat: Exact deliverable checklist, section/file structure, and falsifiable acceptance criteria.",
    `- prompt.prompt: Immediately copy-pasteable flagship prompt containing Role/Domain Stance, Goal & Success Criteria, Context incorporating every user answer, Step-by-Step Instructions, Explicit Constraints & Failure Modes to Avoid, Ambiguity Handling (state assumptions or ask up to 3 targeted clarifying questions if blocking info is missing), Exact Output Schema, and a 2-4 item Quality Self-Check. ${platformNative} Use {{VARIABLE}} tokens ONLY for essential private details the user must fill in, and list them in prompt.variables.`,
    "- Never invent fake statistics, never include unsafe shell commands, and never drop any user answer.",
  ].join("\n");

  const userPrompt = [
    `Domain: ${domainMeta.label}`,
    `Target Skill Agent: ${targetAgent}`,
    `Target Prompt Platform: ${targetPlatform}`,
    `User Idea: ${req.idea.trim()}`,
    ...(answerLines.length > 0 ? ["User Answers (must be reflected deeply in both Skill and Prompt):", ...answerLines] : []),
    req.outputType ? `Visual Output Type: ${req.outputType}` : "",
    "Generate the single sharpest, most accurate, Anthropic-grade Skill + Prompt pair possible for this exact request.",
  ]
    .filter(Boolean)
    .join("\n\n");

  return { systemPrompt, userPrompt, maxTokens: 4096 };
}

function extractJsonObject(raw: string): Record<string, unknown> | null {
  const trimmed = raw.trim();
  const candidates: string[] = [trimmed];
  const fence = /```(?:json)?\s*([\s\S]*?)\s*```/i.exec(trimmed);
  if (fence?.[1]) candidates.unshift(fence[1].trim());
  const first = trimmed.indexOf("{");
  const last = trimmed.lastIndexOf("}");
  if (first >= 0 && last > first) candidates.push(trimmed.slice(first, last + 1));

  for (const c of candidates) {
    try {
      const parsed = JSON.parse(c);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
    } catch {
      // try next
    }
  }
  return null;
}

function toStringList(value: unknown, max = 8): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((v) => String(v ?? "").trim())
    .filter(Boolean)
    .slice(0, max);
}

export function parseFinderGeneratedAIOutput(
  rawText: string,
  req: FinderGenerateRequest
): GeneratedPackResponse | null {
  const parsed = extractJsonObject(rawText);
  if (!parsed) return null;

  const rawSkill = parsed.skill as Record<string, unknown> | undefined;
  const rawPrompt = parsed.prompt as Record<string, unknown> | undefined;
  if (!rawSkill || !rawPrompt) return null;

  const promptText = String(rawPrompt.prompt ?? "").trim();
  const skillName = String(rawSkill.name ?? "").trim();
  if (!skillName || promptText.length < 30) return null;

  const domain = detectFinderDomain(req.idea, req.domain);
  const targetAgent = resolveTargetAgent(req, domain);
  const targetPlatform = resolveTargetPlatform(req, targetAgent, domain);
  const skillCategory = mapDomainToSkillCategory(domain);
  const slug = slugifySkillName(skillName);

  const sections: SkillStructuredSections = {
    purpose: String(rawSkill.purpose ?? rawSkill.description ?? "").trim(),
    triggers: toStringList(rawSkill.triggers, 6),
    instructions: toStringList(rawSkill.instructions, 10),
    workflows: toStringList(rawSkill.workflows, 8),
    examples: toStringList(rawSkill.examples, 5),
    guidelines: toStringList(rawSkill.guidelines, 6),
    outputFormat: String(rawSkill.outputFormat ?? "").trim(),
  };

  if (sections.instructions.length === 0 || !sections.purpose) return null;

  const tags = Array.from(new Set(toStringList(rawSkill.tags, 6).map((t) => t.toLowerCase())));
  const supportedAgents = Array.from(
    new Set([targetAgent, "Claude Code", "Cursor", "ChatGPT", "Gemini", "Universal"])
  );
  const description = String(rawSkill.description ?? sections.purpose).trim().slice(0, 220);

  const skillMd = renderCanonicalSkillMd({
    name: skillName,
    slug,
    description,
    category: skillCategory,
    targetAgent,
    supportedAgents,
    tags,
    sections,
  });

  const quality = evaluateSkillQualityDeterministic(skillName, skillMd, targetAgent);
  const safetyWarnings = scanSkillSafety(skillMd);

  return {
    domain,
    sourceMode: "ai",
    rationale: String(parsed.rationale ?? "Custom AI-generated Skill + Prompt pack tailored to your idea.").trim(),
    skill: {
      name: skillName,
      slug,
      description,
      category: skillCategory,
      targetAgent,
      supportedAgents,
      tags,
      skillMd,
      sections,
      supportingFiles: [],
      quality,
      safetyWarnings,
    },
    prompt: {
      title: String(rawPrompt.title ?? `${skillName} Prompt`).trim(),
      summary: String(rawPrompt.summary ?? `Tailored prompt for ${targetPlatform}.`).trim(),
      targetPlatform,
      prompt: promptText,
      usageTip: String(
        rawPrompt.usageTip ?? `Load the Skill in ${targetAgent}, then paste this Prompt to run your idea.`
      ).trim(),
      variables: toStringList(rawPrompt.variables, 8),
    },
  };
}
