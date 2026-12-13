import type {
  AIPlatformTarget,
  EnhancementMode,
  OutputDetailLevel,
  PromptCategory,
} from "@/types/prompt";

export interface ModeDefinition {
  id: EnhancementMode;
  label: string;
  shortLabel: string;
  description: string;
  guidance: string;
}

export const ENHANCEMENT_MODES: ModeDefinition[] = [
  {
    id: "quick",
    label: "Quick Enhance",
    shortLabel: "Quick",
    description: "Sharpens clarity and intent without adding unnecessary length.",
    guidance:
      "Tighten ambiguity, clarify the exact deliverable, and keep the resulting prompt concise and punchy.",
  },
  {
    id: "professional",
    label: "Professional Enhance",
    shortLabel: "Professional",
    description: "Balanced, structured prompt with role, context, and clear standards.",
    guidance:
      "Define an appropriate expert role, establish objective and context, structure clear requirements, and specify expected output format.",
  },
  {
    id: "expert",
    label: "Expert Enhance",
    shortLabel: "Expert",
    description: "Deep specifications, edge-case constraints, and quality rubrics.",
    guidance:
      "Produce an authoritative, comprehensive prompt with rigorous constraints, edge-case considerations, verification criteria, and structured output rules.",
  },
  {
    id: "developer",
    label: "Developer Mode",
    shortLabel: "Developer",
    description: "Tailored for architecture, coding, debugging, and web builds.",
    guidance:
      "Include technical stack expectations, architectural boundaries, error handling, edge cases, security/performance standards, and code deliverables.",
  },
  {
    id: "creative",
    label: "Creative Mode",
    shortLabel: "Creative",
    description: "Optimized for storytelling, brand voice, and original concepts.",
    guidance:
      "Establish voice, emotional tone, narrative arc or stylistic direction, target audience resonance, and originality constraints.",
  },
  {
    id: "academic",
    label: "Academic Mode",
    shortLabel: "Academic",
    description: "Built for deep learning, structured research, and clear explanations.",
    guidance:
      "Emphasize conceptual accuracy, step-by-step reasoning, evidence/citation expectations, counterarguments, and pedagogical clarity.",
  },
  {
    id: "business",
    label: "Business Mode",
    shortLabel: "Business",
    description: "Focused on strategy, GTM, executive memos, and ROI clarity.",
    guidance:
      "Align on business KPIs, target market, decision criteria, stakeholder framing, actionable recommendations, and executive-ready formatting.",
  },
];

export interface PlatformDefinition {
  id: AIPlatformTarget;
  label: string;
  tagline: string;
  formattingGuidance: string;
}

export const AI_PLATFORMS: PlatformDefinition[] = [
  {
    id: "universal",
    label: "Universal AI",
    tagline: "Model-agnostic structure that works across all assistants",
    formattingGuidance:
      "Use clean Markdown headings and bulleted requirements compatible with every major AI assistant without proprietary syntax.",
  },
  {
    id: "chatgpt",
    label: "ChatGPT",
    tagline: "Optimized for OpenAI GPT models",
    formattingGuidance:
      "Use clear role framing, explicit numbered steps, and concise formatting instructions well-suited to GPT instruction hierarchy.",
  },
  {
    id: "gemini",
    label: "Google Gemini",
    tagline: "Optimized for Gemini reasoning & synthesis",
    formattingGuidance:
      "Foreground the primary goal and context clearly, specify multi-part structure, and define explicit output formatting expectations.",
  },
  {
    id: "claude",
    label: "Claude",
    tagline: "Optimized for Anthropic Claude precision",
    formattingGuidance:
      "Use clean structural delimiters (sections or semantic tags where helpful), explicit nuance/constraints, and clear success criteria.",
  },
  {
    id: "deepseek",
    label: "DeepSeek",
    tagline: "Optimized for DeepSeek technical & analytical depth",
    formattingGuidance:
      "State problem assumptions, step-by-step analytical requirements, and exact technical verification criteria.",
  },
  {
    id: "copilot",
    label: "Microsoft Copilot",
    tagline: "Optimized for productivity & workplace execution",
    formattingGuidance:
      "Keep instructions action-oriented, specify deliverable structure (tables, bullets, drafts), and highlight workplace context.",
  },
];

export interface DetailLevelDefinition {
  id: OutputDetailLevel;
  label: string;
  description: string;
}

export const OUTPUT_DETAIL_LEVELS: DetailLevelDefinition[] = [
  {
    id: "short",
    label: "Short",
    description: "Compact & direct (4–8 lines)",
  },
  {
    id: "balanced",
    label: "Balanced",
    description: "Structured & practical",
  },
  {
    id: "detailed",
    label: "Detailed",
    description: "Full specification & rubric",
  },
];

export const PROMPT_CATEGORIES: PromptCategory[] = [
  "General",
  "Software Engineering",
  "Product & Design",
  "Marketing & Growth",
  "Content & Writing",
  "Research & Learning",
  "Business & Strategy",
  "Data & Analysis",
];

export interface ShowcaseExample {
  id: string;
  label: string;
  category: PromptCategory;
  mode: EnhancementMode;
  rawInput: string;
  enhancedOutput: string;
  plainPreview: string;
  highlights: string[];
}

export function formatPromptPlainPreview(markdown: string): string {
  return markdown
    .split("\n")
    .map((line) => {
      const heading = line.match(/^#{1,6}\s+(.+)$/);
      if (heading) {
        return heading[1].toUpperCase();
      }
      const cleaned = line
        .replace(/\*\*([^*]+)\*\*/g, "$1")
        .replace(/`([^`]+)`/g, "$1")
        .replace(/^-\s+/, "• ");
      return cleaned;
    })
    .join("\n");
}

const RAW_SHOWCASE_EXAMPLES: Array<Omit<ShowcaseExample, "plainPreview">> = [
  {
    id: "portfolio",
    label: "Portfolio Website",
    category: "Software Engineering",
    mode: "developer",
    rawInput: "Make a portfolio website.",
    enhancedOutput: `## Role
Act as a senior full-stack web developer and UI/UX designer specializing in modern developer portfolios.

## Objective
Design and build a responsive, high-converting personal portfolio website that showcases technical projects, engineering craft, and clear contact pathways for hiring managers and freelance clients.

## Target Audience
Technical recruiters, engineering managers, and startup founders evaluating software engineering talent within 30–60 seconds.

## Core Sections & Requirements
1. **Hero Section**: Concise value proposition, role specialization, primary CTA ("View Projects"), and secondary CTA ("Download Resume" / "Contact").
2. **Selected Projects**: 3–4 case-study cards with problem statement, architecture decisions, tech stack badges, live demo link, and source repository link.
3. **Experience & Skills**: Scannable timeline highlighting measurable outcomes rather than generic tool lists.
4. **Contact & Socials**: Accessible contact form with validation plus direct links (GitHub, LinkedIn, Email).

## Technical & Design Direction
- **Stack**: Next.js (App Router), TypeScript, Tailwind CSS, semantic HTML.
- **Visual System**: Clean typography, dark/light theme support, subtle motion, and >= 4.5:1 contrast ratio.
- **Performance & Accessibility**: Keyboard navigable, responsive across mobile/tablet/desktop, optimized images and metadata.

## Expected Output
Provide a recommended folder structure, reusable component breakdown, and complete, production-ready code for the landing layout and project showcase section.`,
    highlights: [
      "Defined senior developer/designer role",
      "Clarified 30-second recruiter audience",
      "Added measurable case-study structure",
      "Specified tech stack, accessibility, and output format",
    ],
  },
  {
    id: "debugging",
    label: "API Latency Triage",
    category: "Software Engineering",
    mode: "expert",
    rawInput: "Why is my Node API slow sometimes and how do I fix it?",
    enhancedOutput: `## Role
Act as a principal backend performance engineer experienced in Node.js event-loop diagnostics, PostgreSQL query tuning, and distributed caching.

## Objective
Diagnose intermittent tail-latency spikes (p95/p99) in a Node.js API and produce a prioritized remediation plan without introducing premature complexity.

## Context to Account For
Intermittent slowness ("sometimes slow") typically points to event-loop blocking, database connection pool exhaustion, unindexed queries under load, N+1 calls, or upstream timeouts rather than constant CPU saturation.

## Investigation Checklist
1. **Instrumentation**: Specify exact metrics to capture (p50/p95/p99 latency, event-loop lag, DB pool wait time, GC pause duration).
2. **Root-Cause Isolation**: Group hypotheses by layer (Application/Event Loop, Database, Network/Upstream, Memory/GC) and explain how to confirm each.
3. **Fixes Ranked by Impact vs. Effort**: Provide concrete code or configuration fixes for the top causes.

## Constraints
- Do not recommend microservices or full rewrites.
- Distinguish quick wins (under 1 day) from structural improvements.

## Expected Output Format
Present a diagnostic decision tree, followed by a prioritized action table (Symptom -> Root Cause -> Verification Command/Metric -> Fix).`,
    highlights: [
      "Reframed vague 'sometimes slow' into p95/p99 tail latency",
      "Structured investigation across 4 system layers",
      "Added anti-bloat constraints (no rewrite advice)",
    ],
  },
  {
    id: "gtm",
    label: "SaaS Launch Plan",
    category: "Business & Strategy",
    mode: "business",
    rawInput: "Help me launch my B2B SaaS product.",
    enhancedOutput: `## Role
Act as a B2B SaaS product marketing strategist who specializes in zero-to-one launches for bootstrapped and seed-stage teams.

## Objective
Create a practical 30-day pre-launch and launch-week go-to-market plan to acquire the first 50 qualified design partners or paying users.

## Task Requirements
1. **Positioning & ICP**: Define how to sharpen the Ideal Customer Profile, core pain point, and one-sentence value proposition before outreach begins.
2. **Channel Strategy (Max 3 Channels)**: Focus on high-signal B2B channels (e.g., founder-led outbound, niche communities, targeted content/demos) with realistic weekly execution targets.
3. **Launch Assets Checklist**: Landing page proof points, 90-second product walkthrough script, and onboarding email sequence.
4. **Feedback & Conversion Loop**: Metrics to track daily (activation rate, qualified demos, objections) and how to iterate messaging during launch week.

## Constraints
- Assume a lean team with limited ad budget ($0–$500).
- Avoid generic enterprise marketing fluff; prioritize specific, executable actions.

## Expected Output Format
Organize as a week-by-week execution roadmap with templates for 1 cold outreach message and 1 launch announcement post.`,
    highlights: [
      "Scoped to realistic 30-day timeline & first 50 users",
      "Constrained budget & limited channels to prevent scatter",
      "Requested ready-to-use outreach and launch templates",
    ],
  },
];

export const SHOWCASE_EXAMPLES: ShowcaseExample[] = RAW_SHOWCASE_EXAMPLES.map(
  (example) => ({
    ...example,
    plainPreview: formatPromptPlainPreview(example.enhancedOutput),
  })
);

export const QUICK_IDEAS: Array<{
  label: string;
  idea: string;
  category: PromptCategory;
  mode: EnhancementMode;
}> = [
  {
    label: "Portfolio website",
    idea: "Make a portfolio website.",
    category: "Software Engineering",
    mode: "developer",
  },
  {
    label: "Debug React re-renders",
    idea: "My React dashboard lags when typing in a search filter. Help me fix it.",
    category: "Software Engineering",
    mode: "developer",
  },
  {
    label: "Explain transformers",
    idea: "Explain how transformer attention works so I actually understand the math.",
    category: "Research & Learning",
    mode: "academic",
  },
  {
    label: "Product launch email",
    idea: "Write a product launch email for an AI meeting notes tool.",
    category: "Marketing & Growth",
    mode: "business",
  },
  {
    label: "Sci-fi short story",
    idea: "Write a short story about an archivist who discovers deleted memories on Mars.",
    category: "Content & Writing",
    mode: "creative",
  },
];
