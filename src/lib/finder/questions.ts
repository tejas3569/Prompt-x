import type {
  FinderDomainId,
  FinderDomainMeta,
  FinderQuestion,
  FinderStarterChip,
} from "../../types/finder.ts";

export const FINDER_DOMAINS: FinderDomainMeta[] = [
  {
    id: "website",
    label: "Website & Web App",
    shortLabel: "Website",
    description:
      "Landing pages, portfolios, SaaS apps, e-commerce stores, dashboards, and docs sites.",
    accentHex: "#38BDF8",
    preferredSkillCategories: ["web-frontend", "ui-ux-motion", "performance"],
    preferredPromptCategories: ["web-dev", "ui-design", "marketing"],
    defaultTargetAgent: "Claude Code",
    defaultPromptPlatform: "claude",
    suggestedExamples: [
      "I want to build a modern SaaS website with pricing and waitlist",
      "Build a minimal developer portfolio with smooth scroll animations",
      "Create an online store website for handmade ceramics",
    ],
  },
  {
    id: "story-visual",
    label: "Story → Visuals (Image & Video)",
    shortLabel: "Story → Visuals",
    description:
      "Turn stories, scripts, or product concepts into cohesive image sets and timed video scenes.",
    accentHex: "#F43F5E",
    preferredSkillCategories: ["video-shorts", "ui-ux-motion", "ai-agents"],
    preferredPromptCategories: ["video", "image", "writing"],
    defaultTargetAgent: "Universal",
    defaultPromptPlatform: "gemini",
    suggestedExamples: [
      "Turn a sci-fi short story about a paper boat into a 60-second video",
      "Create photorealistic product studio photos for matte-black headphones",
      "Make a faceless YouTube Short explaining how black holes form",
    ],
  },
  {
    id: "mobile",
    label: "Mobile App & iOS",
    shortLabel: "Mobile",
    description:
      "iOS, SwiftUI, React Native/Expo, Flutter apps, mobile UX ergonomics, and animations.",
    accentHex: "#A855F7",
    preferredSkillCategories: ["mobile-ios", "ui-ux-motion", "web-frontend"],
    preferredPromptCategories: ["coding", "ui-design", "web-dev"],
    defaultTargetAgent: "Cursor",
    defaultPromptPlatform: "claude",
    suggestedExamples: [
      "Build a habit tracker mobile app with clean daily streaks UI",
      "Design an iOS fitness companion app using SwiftUI",
    ],
  },
  {
    id: "backend-api",
    label: "Backend, API & Database",
    shortLabel: "Backend & Data",
    description:
      "REST/GraphQL endpoints, auth, Supabase/PostgreSQL schemas, RLS, webhooks, and security.",
    accentHex: "#10B981",
    preferredSkillCategories: ["backend-apis", "databases-data", "security"],
    preferredPromptCategories: ["coding", "data", "agents"],
    defaultTargetAgent: "Claude Code",
    defaultPromptPlatform: "claude",
    suggestedExamples: [
      "Design a secure REST API with auth, rate limiting, and Supabase RLS",
      "Set up webhook handling and Stripe billing for a SaaS backend",
    ],
  },
  {
    id: "ai-agent",
    label: "AI Agent & Automation",
    shortLabel: "AI Agents",
    description:
      "Custom SKILL.md packs, MCP tools, multi-agent pipelines, RAG evals, and n8n/Zapier flows.",
    accentHex: "#8B5CF6",
    preferredSkillCategories: ["ai-agents", "development", "backend-apis"],
    preferredPromptCategories: ["agents", "coding", "productivity"],
    defaultTargetAgent: "Claude Code",
    defaultPromptPlatform: "claude",
    suggestedExamples: [
      "Create an AI agent workflow that triages support emails automatically",
      "Build a custom SKILL.md for reviewing pull requests against security rules",
    ],
  },
  {
    id: "marketing",
    label: "Marketing, Content & Launch",
    shortLabel: "Marketing",
    description:
      "Positioning, SEO plans, landing copy, email sequences, social reels, and pitch narratives.",
    accentHex: "#F59E0B",
    preferredSkillCategories: ["business-marketing", "docs-productivity", "video-shorts"],
    preferredPromptCategories: ["marketing", "writing", "email", "startups"],
    defaultTargetAgent: "Universal",
    defaultPromptPlatform: "chatgpt",
    suggestedExamples: [
      "Plan a product launch campaign and cold email sequence for my app",
      "Write high-converting SEO landing page copy for a B2B tool",
    ],
  },
  {
    id: "design",
    label: "UI, UX & Brand Design",
    shortLabel: "UI & Design",
    description:
      "Design systems, typography, 3D WebGL, motion choreography, accessibility, and brand visuals.",
    accentHex: "#EC4899",
    preferredSkillCategories: ["ui-ux-motion", "web-frontend", "performance"],
    preferredPromptCategories: ["ui-design", "image", "web-dev"],
    defaultTargetAgent: "Cursor",
    defaultPromptPlatform: "claude",
    suggestedExamples: [
      "Create a dark glassmorphic design system with typography and color tokens",
      "Audit my app UI for accessibility contrast and micro-interactions",
    ],
  },
  {
    id: "research-data",
    label: "Research, Docs & Strategy",
    shortLabel: "Research & Docs",
    description:
      "Deep analysis reports, competitor comparisons, study plans, spreadsheets, and legal/career docs.",
    accentHex: "#0EA5E9",
    preferredSkillCategories: ["docs-productivity", "databases-data", "business-marketing"],
    preferredPromptCategories: ["analysis", "data", "studying", "productivity", "career", "legal"],
    defaultTargetAgent: "Universal",
    defaultPromptPlatform: "chatgpt",
    suggestedExamples: [
      "Compare top 5 competitors and build a concise strategy matrix",
      "Create a 4-week study roadmap for system design interviews",
    ],
  },
  {
    id: "general",
    label: "Custom / Specialized Idea",
    shortLabel: "Custom Idea",
    description:
      "Unique workflows, niche industries, debugging, DevOps, or cross-domain projects.",
    accentHex: "#EA580C",
    preferredSkillCategories: ["development", "testing-qa", "devops-cloud", "ai-agents"],
    preferredPromptCategories: ["productivity", "coding", "writing", "analysis"],
    defaultTargetAgent: "Universal",
    defaultPromptPlatform: "universal",
    suggestedExamples: [
      "Help me organize a hackathon judging rubric and live scoring workflow",
      "Create a repeatable checklist for auditing Docker production containers",
    ],
  },
];

export const FINDER_DOMAIN_BY_ID: Record<FinderDomainId, FinderDomainMeta> =
  Object.fromEntries(FINDER_DOMAINS.map((d) => [d.id, d])) as Record<
    FinderDomainId,
    FinderDomainMeta
  >;

export const FINDER_STARTER_CHIPS: FinderStarterChip[] = [
  {
    label: "Build a website",
    idea: "I want to build a modern website",
    domain: "website",
  },
  {
    label: "Story → Video short",
    idea: "Turn my story idea into animated video scenes and voiceover",
    domain: "story-visual",
  },
  {
    label: "Generate product images",
    idea: "Create consistent studio product photos and visual prompts",
    domain: "story-visual",
  },
  {
    label: "Mobile app UI",
    idea: "Build a mobile app with clean onboarding and smooth animations",
    domain: "mobile",
  },
  {
    label: "Backend API & auth",
    idea: "Design a secure backend API with authentication and database schema",
    domain: "backend-api",
  },
  {
    label: "AI agent workflow",
    idea: "Create an AI agent automation workflow using MCP and structured prompts",
    domain: "ai-agent",
  },
  {
    label: "Launch & marketing plan",
    idea: "Plan a SaaS launch campaign with SEO copy and email outreach",
    domain: "marketing",
  },
  {
    label: "UI design system",
    idea: "Create a cohesive UI design system with dark mode tokens and motion",
    domain: "design",
  },
];

const DOMAIN_SIGNAL_RULES: Array<{
  domain: FinderDomainId;
  strong: RegExp[];
  weak: RegExp[];
}> = [
  {
    domain: "story-visual",
    strong: [
      /\b(story\s*(to|→|->)?\s*visuals?|storyboards?|faceless\s+shorts?|youtube\s+shorts?|tiktok\s+videos?|reels?\s+scripts?|video\s+scenes?|text\s+to\s+video|image\s+prompts?|product\s+photos?|keyframes?|veo|sora|runway|midjourney|imagen)\b/i,
      /\b(short\s+films?|animated\s+videos?|voiceover\s+scripts?|explainer\s+videos?|cinematic\s+scenes?|photo\s*shoots?|studio\s+shots?|3d\s+render\s+images?|photoreal(istic)?\s+\w*\s*(photos?|images?|shots?|renders?))\b/i,
    ],
    weak: [
      /\b(story|stories|visuals?|scenes?|videos?|movies?|films?|trailers?|shorts?|reels?|animations?|images?|photos?|photorealistic|posters?|thumbnails?|illustrations?|portraits?|anime|characters?|narrat\w*|cartoons?)\b/i,
    ],
  },
  {
    domain: "website",
    strong: [
      /\b(build|create|make|design|launch|develop)\s+(a|an|my|the)?\s*[\w\s-]{0,24}\b(website|web\s*site|web\s*app|landing\s*page|portfolio|e-?commerce|storefront|online\s+store|saas\s+site|blog\s+site|docs\s+site|dashboard\s+app|homepage)\b/i,
      /\b(next\.?js|landing\s*page|portfolio\s+site|company\s+website|marketing\s+site|web\s+portal)\b/i,
    ],
    weak: [
      /\b(website|web|site|landing|portfolio|e-?commerce|store|shop|saas|dashboard|blog|homepage|frontend|react|html|css|tailwind|seo)\b/i,
    ],
  },
  {
    domain: "mobile",
    strong: [
      /\b(mobile\s+app|ios\s+app|android\s+app|react\s+native|expo\s+app|flutter\s+app|swiftui)\b/i,
    ],
    weak: [/\b(mobile|ios|iphone|android|flutter|expo|swift|kotlin|app\s+store)\b/i],
  },
  {
    domain: "backend-api",
    strong: [
      /\b(rest\s+api|graphql\s+api|backend\s+api|supabase\s+rls|postgres\s+schema|database\s+migration|stripe\s+webhook|auth\s+api|microservice)\b/i,
    ],
    weak: [
      /\b(backend|api|endpoint|server|database|postgres|supabase|sql|rls|webhook|auth|oauth|jwt|prisma|redis|docker|deploy|security|rate\s+limit)\b/i,
    ],
  },
  {
    domain: "ai-agent",
    strong: [
      /\b(ai\s+agent|skill\.md|mcp\s+server|multi-?agent|system\s+prompt|rag\s+pipeline|n8n|zapier|agent\s+workflow|prompt\s+engineer)\b/i,
    ],
    weak: [
      /\b(agent|automation|automate|workflow|bot|chatbot|mcp|llm|eval|orchestrat|prompt|skill)\b/i,
    ],
  },
  {
    domain: "marketing",
    strong: [
      /\b(marketing\s+plan|launch\s+campaign|cold\s+email|email\s+sequence|go-?to-?market|gtm\s+plan|seo\s+strategy|ad\s+copy|sales\s+funnel|pitch\s+deck)\b/i,
    ],
    weak: [
      /\b(marketing|seo|growth|launch|campaign|copy|headline|ads|newsletter|outreach|email|pitch|startup|pricing|brand\s+voice|social\s+media|conversion)\b/i,
    ],
  },
  {
    domain: "design",
    strong: [
      /\b(design\s+system|ui\s*\/?\s*ux|figma|color\s+tokens?|typography\s+system|wcag|accessibility\s+audit|micro-?interaction|motion\s+system|wireframe)\b/i,
    ],
    weak: [
      /\b(ui|ux|design|figma|layout|typography|palette|glassmorph|animation|motion|framer|gsap|3d|webgl|shader|icon|logo|brand)\b/i,
    ],
  },
  {
    domain: "research-data",
    strong: [
      /\b(competitor\s+analysis|research\s+report|study\s+plan|study\s+roadmap|decision\s+matrix|data\s+analysis|literature\s+review|market\s+research)\b/i,
    ],
    weak: [
      /\b(research|analyze|analysis|report|data|csv|excel|spreadsheet|chart|study|learn|exam|resume|interview|pdf|summary|legal|contract|strategy|compare)\b/i,
    ],
  },
];

export function detectFinderDomain(
  idea: string,
  explicitDomain?: FinderDomainId
): FinderDomainId {
  if (explicitDomain && explicitDomain in FINDER_DOMAIN_BY_ID) {
    return explicitDomain;
  }

  const text = idea.trim();
  if (!text) return "general";

  let bestDomain: FinderDomainId = "general";
  let bestScore = 0;

  for (const rule of DOMAIN_SIGNAL_RULES) {
    let score = 0;
    for (const re of rule.strong) {
      if (re.test(text)) score += 6;
    }
    for (const re of rule.weak) {
      if (re.test(text)) score += 1.5;
    }
    if (score > bestScore) {
      bestScore = score;
      bestDomain = rule.domain;
    }
  }

  return bestScore >= 1.5 ? bestDomain : "general";
}

export function getQuestionsForDomain(
  domain: FinderDomainId,
  idea = ""
): FinderQuestion[] {
  const lower = idea.toLowerCase();

  switch (domain) {
    case "website":
      return [
        {
          id: "siteType",
          label: "What type of website do you want to build?",
          helper: "This helps us match the exact frontend skill and layout prompt.",
          type: "single",
          required: true,
          options: [
            { id: "saas", label: "SaaS / Product site", hint: "Hero, features, pricing, waitlist" },
            { id: "landing", label: "Marketing Landing Page", hint: "High-conversion single page" },
            { id: "portfolio", label: "Portfolio / Personal", hint: "Showcase work & bio" },
            { id: "ecommerce", label: "E-commerce / Store", hint: "Catalog, cart, checkout" },
            { id: "dashboard", label: "Web App / Dashboard", hint: "Auth, tables, charts, CRUD" },
            { id: "blog-docs", label: "Blog / Docs / Directory", hint: "Content, search, SEO" },
          ],
        },
        {
          id: "visualStyle",
          label: "What look & feel do you prefer?",
          type: "single",
          options: [
            { id: "minimal-clean", label: "Minimal & Clean" },
            { id: "dark-modern", label: "Dark Modern Tech" },
            { id: "editorial-bold", label: "Bold / Editorial" },
            { id: "playful-motion", label: "Animated & Interactive" },
          ],
        },
        {
          id: "techStack",
          label: "Which tech stack are you using?",
          type: "single",
          options: [
            { id: "nextjs", label: "Next.js + Tailwind" },
            { id: "react", label: "React / Vite" },
            { id: "html-css", label: "Plain HTML / CSS / JS" },
            { id: "no-preference", label: "Let AI recommend" },
          ],
        },
        {
          id: "targetTool",
          label: "Which AI assistant will you use?",
          type: "single",
          options: [
            { id: "Claude Code", label: "Claude / Claude Code" },
            { id: "Cursor", label: "Cursor / Windsurf" },
            { id: "ChatGPT", label: "ChatGPT" },
            { id: "Gemini", label: "Gemini" },
            { id: "Universal", label: "Any AI tool" },
          ],
        },
        {
          id: "extraDetails",
          label: "Any special features, sections, or audience? (optional)",
          type: "text",
          placeholder:
            "e.g. Booking calendar, dark/light toggle, Stripe checkout, aimed at local photographers...",
        },
      ];

    case "story-visual": {
      const defaultsToImage =
        /\b(image|photo|poster|logo|thumbnail|product shot|still|illustration)\b/.test(
          lower
        ) && !/\b(video|short|reel|film|movie|scene|motion)\b/.test(lower);
      return [
        {
          id: "visualOutput",
          label: "What do you want to create from this story?",
          type: "single",
          required: true,
          options: [
            { id: "video", label: "Video scenes / Short", hint: "Timed clips & motion" },
            { id: "image", label: "Image set / Keyframes", hint: "Cohesive still visuals" },
            { id: "both", label: "Both images & video", hint: "Keyframes + motion prompts" },
          ],
        },
        {
          id: "visualStyle",
          label: defaultsToImage
            ? "Which visual art style fits best?"
            : "Which visual & animation style fits best?",
          type: "single",
          options: [
            { id: "cinematic-live", label: "Cinematic / Realistic" },
            { id: "3d-isometric", label: "3D Render / Isometric" },
            { id: "anime-illustrated", label: "Illustrated / Anime" },
            { id: "product-studio", label: "Product / Commercial" },
            { id: "explainer-motion", label: "Explainer / Infographic" },
            { id: "minimal-brand", label: "Minimal / Editorial" },
          ],
        },
        {
          id: "visualMood",
          label: "What mood or atmosphere should it feel like?",
          type: "single",
          options: [
            { id: "dramatic", label: "Dramatic & Moody" },
            { id: "warm-hopeful", label: "Warm & Golden" },
            { id: "crisp-clean", label: "Bright & Clean" },
            { id: "futuristic", label: "Futuristic / Neon" },
          ],
        },
        {
          id: "targetTool",
          label: "Where will you paste the prompt?",
          type: "single",
          options: [
            { id: "Gemini", label: "Gemini (Veo / Imagen)" },
            { id: "ChatGPT", label: "ChatGPT (Sora / GPT Image)" },
            { id: "Claude", label: "Claude (Scripts / SVG)" },
            { id: "Universal", label: "AGY / Any AI tool" },
          ],
        },
        {
          id: "extraDetails",
          label: "Character consistency, format, or length? (optional)",
          type: "text",
          placeholder:
            "e.g. 9:16 vertical 60s Short, narrator voiceover, woman in yellow raincoat...",
        },
      ];
    }

    case "mobile":
      return [
        {
          id: "platform",
          label: "Which mobile platform are you building for?",
          type: "single",
          required: true,
          options: [
            { id: "react-native", label: "React Native / Expo" },
            { id: "swiftui", label: "iOS (SwiftUI)" },
            { id: "flutter", label: "Flutter" },
            { id: "pwa", label: "Mobile-first Web / PWA" },
          ],
        },
        {
          id: "appFocus",
          label: "What do you need the most help with?",
          type: "single",
          options: [
            { id: "ui-ux", label: "Screens & UX polish" },
            { id: "mvp", label: "Full app architecture" },
            { id: "motion", label: "Gestures & animations" },
            { id: "performance", label: "Speed & store readiness" },
          ],
        },
        {
          id: "targetTool",
          label: "Which AI assistant will you use?",
          type: "single",
          options: [
            { id: "Cursor", label: "Cursor / Windsurf" },
            { id: "Claude Code", label: "Claude Code" },
            { id: "ChatGPT", label: "ChatGPT" },
            { id: "Universal", label: "Any AI tool" },
          ],
        },
        {
          id: "extraDetails",
          label: "Any core features or offline/auth needs? (optional)",
          type: "text",
          placeholder: "e.g. Push notifications, offline sync, biometric login...",
        },
      ];

    case "backend-api":
      return [
        {
          id: "backendFocus",
          label: "What part are you building or fixing?",
          type: "single",
          required: true,
          options: [
            { id: "api-routes", label: "REST / GraphQL API" },
            { id: "database-rls", label: "Database schema & RLS" },
            { id: "auth-security", label: "Auth & security hardening" },
            { id: "webhooks", label: "Payments & webhooks" },
          ],
        },
        {
          id: "backendStack",
          label: "Preferred stack?",
          type: "single",
          options: [
            { id: "nextjs-supabase", label: "Next.js + Supabase" },
            { id: "node-postgres", label: "Node / Express + Postgres" },
            { id: "python-fastapi", label: "Python / FastAPI" },
            { id: "no-preference", label: "Let AI recommend" },
          ],
        },
        {
          id: "targetTool",
          label: "Which AI assistant will you use?",
          type: "single",
          options: [
            { id: "Claude Code", label: "Claude Code" },
            { id: "Cursor", label: "Cursor" },
            { id: "Codex", label: "Codex / ChatGPT" },
            { id: "Universal", label: "Any AI tool" },
          ],
        },
        {
          id: "extraDetails",
          label: "Any scale, compliance, or edge cases? (optional)",
          type: "text",
          placeholder: "e.g. Multi-tenant teams, idempotent retries, rate limits...",
        },
      ];

    case "ai-agent":
      return [
        {
          id: "agentType",
          label: "What kind of AI agent or workflow do you want?",
          type: "single",
          required: true,
          options: [
            { id: "coding-skill", label: "Coding agent SKILL.md" },
            { id: "automation", label: "Task automation (n8n/API)" },
            { id: "mcp-tool", label: "MCP server / tool calling" },
            { id: "rag-chatbot", label: "Knowledge / RAG assistant" },
          ],
        },
        {
          id: "targetTool",
          label: "Where will this agent run?",
          type: "single",
          options: [
            { id: "Claude Code", label: "Claude Code" },
            { id: "Cursor", label: "Cursor / Codex" },
            { id: "ChatGPT", label: "ChatGPT / API" },
            { id: "Gemini", label: "Gemini" },
            { id: "Universal", label: "Universal / Multi-agent" },
          ],
        },
        {
          id: "extraDetails",
          label: "What inputs, tools, and guardrails does it need? (optional)",
          type: "text",
          placeholder: "e.g. Read GitHub PRs, flag OWASP issues, never modify main branch...",
        },
      ];

    case "marketing":
      return [
        {
          id: "marketingGoal",
          label: "What outcome do you want?",
          type: "single",
          required: true,
          options: [
            { id: "landing-copy", label: "Landing page copy" },
            { id: "seo", label: "SEO & content plan" },
            { id: "email-outreach", label: "Email / outreach sequence" },
            { id: "launch-gtm", label: "Full launch / GTM plan" },
          ],
        },
        {
          id: "tone",
          label: "Which voice fits your brand?",
          type: "single",
          options: [
            { id: "crisp-direct", label: "Crisp & Direct" },
            { id: "warm-friendly", label: "Warm & Friendly" },
            { id: "executive", label: "Executive & Authoritative" },
            { id: "bold-creative", label: "Bold & Story-driven" },
          ],
        },
        {
          id: "extraDetails",
          label: "Who is your target audience & offer? (optional)",
          type: "text",
          placeholder: "e.g. Indie founders launching a $19/mo analytics tool...",
        },
      ];

    case "design":
      return [
        {
          id: "designDeliverable",
          label: "What are you designing?",
          type: "single",
          required: true,
          options: [
            { id: "design-system", label: "Design system & tokens" },
            { id: "motion-ui", label: "Animations & interactions" },
            { id: "a11y-audit", label: "UX & accessibility audit" },
            { id: "visual-brand", label: "Brand / visual direction" },
          ],
        },
        {
          id: "vibe",
          label: "Which aesthetic should it aim for?",
          type: "single",
          options: [
            { id: "dark-precision", label: "Dark Precision" },
            { id: "minimal-swiss", label: "Minimal Editorial" },
            { id: "tactile-3d", label: "Tactile / 3D Glass" },
            { id: "warm-craft", label: "Warm Human Craft" },
          ],
        },
        {
          id: "extraDetails",
          label: "Any brand colors, inspirations, or constraints? (optional)",
          type: "text",
          placeholder: "e.g. High contrast WCAG AA, 60fps CSS transforms, no clutter...",
        },
      ];

    case "research-data":
      return [
        {
          id: "researchType",
          label: "What kind of output do you need?",
          type: "single",
          required: true,
          options: [
            { id: "report", label: "Structured research brief" },
            { id: "comparison", label: "Comparison / decision matrix" },
            { id: "data-analysis", label: "Data & spreadsheet analysis" },
            { id: "study-plan", label: "Learning / study roadmap" },
          ],
        },
        {
          id: "depth",
          label: "How detailed should it be?",
          type: "single",
          options: [
            { id: "concise", label: "Quick executive summary" },
            { id: "balanced", label: "Balanced breakdown" },
            { id: "deep", label: "Deep expert dive" },
          ],
        },
        {
          id: "extraDetails",
          label: "Key context, timeframe, or sources to include? (optional)",
          type: "text",
          placeholder: "e.g. Focus on 2026 pricing tiers, cite assumptions clearly...",
        },
      ];

    default:
      return [
        {
          id: "goalType",
          label: "What is your main goal for this idea?",
          type: "single",
          required: true,
          options: [
            { id: "build", label: "Build or code it" },
            { id: "visual", label: "Create visuals / video" },
            { id: "write", label: "Write or explain" },
            { id: "plan", label: "Plan, audit, or automate" },
          ],
        },
        {
          id: "targetTool",
          label: "Which AI assistant will you use?",
          type: "single",
          options: [
            { id: "Claude Code", label: "Claude / Claude Code" },
            { id: "ChatGPT", label: "ChatGPT" },
            { id: "Gemini", label: "Gemini" },
            { id: "Cursor", label: "Cursor" },
            { id: "Universal", label: "Any AI tool" },
          ],
        },
        {
          id: "depth",
          label: "How comprehensive should the skill & prompt be?",
          type: "single",
          options: [
            { id: "focused", label: "Focused & quick" },
            { id: "standard", label: "Standard (Recommended)" },
            { id: "comprehensive", label: "Deep expert" },
          ],
        },
        {
          id: "extraDetails",
          label: "Add any specifics, audience, or rules (optional)",
          type: "text",
          placeholder:
            "e.g. Tone, industry rules, tools you use, or what success looks like...",
        },
      ];
  }
}
