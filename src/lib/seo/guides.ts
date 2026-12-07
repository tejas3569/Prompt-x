import type { AIPlatformTarget, EnhancementMode } from "@/types/prompt";

export interface SkillwickGuide {
  slug: string;
  title: string;
  headline: string;
  shortDescription: string;
  badge: string;
  mode: EnhancementMode;
  platform: AIPlatformTarget;
  keywords: string[];
  whySkillwickHelps: string[];
  rawExample: string;
  enhancedExample: string;
  faqs: Array<{ q: string; a: string }>;
}

export const SKILLWICK_GUIDES: SkillwickGuide[] = [
  {
    slug: "skillwick-for-chatgpt",
    title: "Skillwick for ChatGPT — AI Prompt Optimizer",
    headline: "Use Skillwick AI to Write Better ChatGPT Prompts",
    shortDescription:
      "Transform brief ideas into structured ChatGPT prompts with clear role framing, numbered instructions, constraints, and exact output formatting.",
    badge: "ChatGPT Compatible",
    mode: "professional",
    platform: "chatgpt",
    keywords: [
      "Skillwick ChatGPT",
      "Skillwick for ChatGPT",
      "ChatGPT prompt enhancer",
      "ChatGPT prompt optimizer",
      "Skillwick AI ChatGPT",
    ],
    whySkillwickHelps: [
      "Replaces vague one-liners with explicit role, objective, and task hierarchy suited for GPT models.",
      "Eliminates guesswork by defining output format (tables, checklists, code, or executive summary).",
      "Preserves your original goal without adding bloated boilerplate.",
    ],
    rawExample: "Help me write a cold email to sell my design service.",
    enhancedExample: `## Role
Act as a B2B SaaS outbound copywriter specializing in high-reply cold outreach.

## Objective
Write a concise cold email introducing a productized UI/UX design service to early-stage founders without sounding spammy.

## Requirements
1. Subject line under 6 words focused on a specific conversion problem.
2. Personalized opening observation placeholder ({{Company_Observation}}).
3. Clear 1-sentence value proposition + low-friction call to action.

## Constraints
- Maximum 110 words in the email body.
- Avoid hype words ("revolutionary", "skyrocket", "guaranteed").

## Expected Output Format
Provide 2 distinct email variants plus a 1-sentence follow-up message.`,
    faqs: [
      {
        q: "How does Skillwick optimize prompts specifically for ChatGPT?",
        a: "When ChatGPT compatibility is selected in Skillwick Studio, the engine structures role framing, numbered steps, and explicit output constraints aligned with GPT instruction hierarchy.",
      },
      {
        q: "Can I edit the output before pasting into ChatGPT?",
        a: "Yes. Every enhanced prompt in Skillwick Studio is fully editable inline, with one-click Copy to Clipboard and .md/.txt export.",
      },
    ],
  },
  {
    slug: "skillwick-for-gemini",
    title: "Skillwick for Google Gemini — Structured Prompt Builder",
    headline: "Engineer High-Precision Google Gemini Prompts with Skillwick",
    shortDescription:
      "Structure context, multi-part tasks, and explicit output rubrics for Google Gemini using Skillwick AI.",
    badge: "Gemini Compatible",
    mode: "professional",
    platform: "gemini",
    keywords: [
      "Skillwick Gemini",
      "Skillwick for Gemini",
      "Google Gemini prompt enhancer",
      "Gemini prompt engineering",
    ],
    whySkillwickHelps: [
      "Foregrounds the primary objective and background context at the top of the prompt.",
      "Breaks complex multi-part questions into clean, ordered reasoning sections.",
      "Adds verification criteria and formatting instructions tailored for synthesis.",
    ],
    rawExample: "Compare React vs Next.js for my startup app.",
    enhancedExample: `## Role
Act as a principal frontend architect advising an early-stage SaaS engineering team.

## Objective
Provide a practical, unbiased comparison between client-side React (SPA) and Next.js (App Router) for a new B2B web application.

## Evaluation Dimensions
1. SEO & initial load performance
2. Backend API integration & authentication ergonomics
3. Developer velocity & deployment complexity
4. Long-term maintainability for a 2–4 engineer team

## Expected Output Format
Start with a 3-bullet executive recommendation, followed by a comparison table and clear decision triggers ("Choose React SPA if... / Choose Next.js if...").`,
    faqs: [
      {
        q: "Do Skillwick prompts work across Gemini, ChatGPT, and Claude?",
        a: "Yes. Skillwick defaults to Universal AI compatibility and also offers dedicated Gemini optimization.",
      },
    ],
  },
  {
    slug: "skillwick-for-claude",
    title: "Skillwick for Claude — Precision Prompt Engineering",
    headline: "Craft Clear, Nuanced Claude Prompts with Skillwick AI",
    shortDescription:
      "Generate cleanly delimited, constraint-driven prompts designed for Anthropic Claude accuracy and depth.",
    badge: "Claude Compatible",
    mode: "expert",
    platform: "claude",
    keywords: [
      "Skillwick Claude",
      "Skillwick for Claude",
      "Claude prompt optimizer",
      "Anthropic Claude prompt builder",
    ],
    whySkillwickHelps: [
      "Structures clear section boundaries, negative constraints, and explicit success criteria.",
      "Prevents overly verbose or generic replies by defining exact scope and tone.",
      "Ideal for code review, architecture specs, and long-form technical writing.",
    ],
    rawExample: "Review my TypeScript API handler for security bugs.",
    enhancedExample: `## Role
Act as a senior application security engineer performing a focused code review on a TypeScript HTTP API handler.

## Objective
Identify concrete security vulnerabilities, validation gaps, and error-handling leaks in the code provided below.

## Review Checklist
1. Input validation & schema enforcement
2. Authentication, authorization, and tenant isolation (IDOR)
3. Secret/credential handling and error-message leakage
4. Rate limiting, SSRF, or injection risks

## Constraints
- Report only verifiable issues present in the code; do not invent hypothetical infrastructure flaws.
- Rank findings by severity (Critical, High, Medium, Low) with exact remediation snippets.`,
    faqs: [
      {
        q: "Does Skillwick preserve my existing prompt when improving it for Claude?",
        a: "Yes. Use Improve Draft mode in Skillwick Studio to upgrade your existing prompt while keeping every original requirement intact.",
      },
    ],
  },
  {
    slug: "skillwick-for-deepseek",
    title: "Skillwick for DeepSeek — Technical & Coding Prompt Builder",
    headline: "Build Analytical & Coding Prompts for DeepSeek with Skillwick",
    shortDescription:
      "Turn brief programming or math questions into structured, constraint-checked prompts optimized for DeepSeek.",
    badge: "DeepSeek Compatible",
    mode: "developer",
    platform: "deepseek",
    keywords: [
      "Skillwick DeepSeek",
      "Skillwick for DeepSeek",
      "DeepSeek prompt enhancer",
      "DeepSeek coding prompt builder",
    ],
    whySkillwickHelps: [
      "Clarifies technical assumptions, language/framework versions, and edge cases.",
      "Specifies test cases and verification steps alongside code generation.",
      "Reduces back-and-forth debugging loops.",
    ],
    rawExample: "Write a rate limiter in TypeScript.",
    enhancedExample: `## Role
Act as a senior backend systems engineer writing production TypeScript.

## Objective
Implement an in-memory sliding-window rate limiter utility in TypeScript with zero external dependencies.

## Technical Requirements
- Support configurable window duration (ms), max requests per window, and daily cap.
- Return remaining quota, reset timestamp, and Retry-After seconds.
- Periodically prune expired entries to prevent unbounded memory growth.

## Expected Output
Provide the complete TypeScript module plus 3 unit test cases covering allowed requests, blocked requests, and window reset.`,
    faqs: [
      {
        q: "Which mode works best with DeepSeek?",
        a: "Developer Mode paired with DeepSeek compatibility adds technical constraints, edge cases, and verification expectations.",
      },
    ],
  },
  {
    slug: "skillwick-for-copilot",
    title: "Skillwick for Microsoft Copilot — Workplace Prompt Optimizer",
    headline: "Upgrade Microsoft Copilot Prompts with Skillwick AI",
    shortDescription:
      "Turn rough workplace notes into crisp, action-oriented prompts for Microsoft Copilot deliverables.",
    badge: "Copilot Compatible",
    mode: "business",
    platform: "copilot",
    keywords: [
      "Skillwick Copilot",
      "Skillwick Microsoft Copilot",
      "Copilot prompt enhancer",
      "workplace AI prompt builder",
    ],
    whySkillwickHelps: [
      "Frames workplace context, stakeholders, and exact deliverable structure (tables, summaries, action items).",
      "Keeps tone professional and concise for executive and team communication.",
    ],
    rawExample: "Summarize our Q3 project status for leadership.",
    enhancedExample: `## Role
Act as a technical program manager preparing an executive status brief.

## Objective
Transform raw Q3 engineering notes into a concise 1-page leadership update.

## Required Sections
1. Executive Summary (3 bullets max: On Track / At Risk status)
2. Key Milestones Completed
3. Blockers & Mitigation Owners
4. Decisions Needed This Week

## Constraints
- Keep total length under 250 words and avoid technical jargon where business impact is clearer.`,
    faqs: [
      {
        q: "Can teams export prompts for documentation?",
        a: "Yes. Skillwick Studio exports any enhanced prompt as clean Markdown (.md) or plain text (.txt).",
      },
    ],
  },
  {
    slug: "skillwick-developer-prompts",
    title: "Skillwick Developer Mode — Coding & Architecture Prompts",
    headline: "Skillwick Developer Mode for Software Engineering",
    shortDescription:
      "Generate comprehensive software engineering, debugging, website, and API prompts using Skillwick Developer Mode.",
    badge: "Developer Mode",
    mode: "developer",
    platform: "universal",
    keywords: [
      "Skillwick Developer Mode",
      "AI coding prompt generator",
      "Skillwick website prompt",
      "software architecture prompt builder",
    ],
    whySkillwickHelps: [
      "Adds stack boundaries, security hygiene, error handling, and responsive/accessibility criteria.",
      "Converts short build ideas like 'Make a portfolio website' into full engineering specs.",
    ],
    rawExample: "Make a portfolio website.",
    enhancedExample: `## Role
Act as a senior full-stack developer and UI/UX designer.

## Objective
Design and build a responsive personal portfolio website highlighting engineering projects, architecture decisions, and clear contact options.

## Requirements
1. Hero section with value proposition and primary CTA.
2. 3–4 project case studies with problem, stack, and live/repo links.
3. Accessible contact form and clean dark/light theme support.

## Expected Output
Provide component structure and production-ready Next.js + TypeScript + Tailwind CSS code.`,
    faqs: [
      {
        q: "Does Developer Mode work for debugging as well as building?",
        a: "Yes. Developer Mode structures reproduction context, root-cause hypotheses, and verification steps for bugs and performance bottlenecks.",
      },
    ],
  },
  {
    slug: "skillwick-business-prompts",
    title: "Skillwick Business Mode — Strategy & Marketing Prompts",
    headline: "Skillwick Business Mode for Founders, Marketing & Strategy",
    shortDescription:
      "Turn rough business ideas into structured GTM plans, positioning docs, and ROI-focused AI prompts.",
    badge: "Business Mode",
    mode: "business",
    platform: "universal",
    keywords: [
      "Skillwick Business Mode",
      "AI marketing prompt generator",
      "SaaS GTM prompt builder",
      "Skillwick business prompts",
    ],
    whySkillwickHelps: [
      "Clarifies Ideal Customer Profile (ICP), budget/team constraints, and measurable KPIs.",
      "Eliminates generic marketing fluff in favor of actionable launch steps.",
    ],
    rawExample: "Help me launch my B2B SaaS product.",
    enhancedExample: `## Role
Act as a B2B SaaS product marketing strategist for seed-stage startups.

## Objective
Create a focused 30-day launch roadmap to acquire the first 50 qualified users on a lean budget.

## Deliverables
- Sharpened ICP & 1-sentence value proposition
- Top 3 high-signal acquisition channels with weekly targets
- Launch announcement and cold outreach templates`,
    faqs: [
      {
        q: "Can I customize tone and target audience in Skillwick?",
        a: "Yes. Expand Advanced Customization in Prompt Studio to specify tone, target audience, constraints, and output format.",
      },
    ],
  },
  {
    slug: "skillwick-academic-prompts",
    title: "Skillwick Academic Mode — Research & Learning Prompts",
    headline: "Skillwick Academic Mode for Deep Learning & Research",
    shortDescription:
      "Structure complex study, intuition-building, and research synthesis prompts with Skillwick Academic Mode.",
    badge: "Academic Mode",
    mode: "academic",
    platform: "universal",
    keywords: [
      "Skillwick Academic Mode",
      "AI study prompt builder",
      "research prompt optimizer",
      "Skillwick learning prompts",
    ],
    whySkillwickHelps: [
      "Pairs intuitive mental models with formal rigor, examples, and counterexamples.",
      "Requests step-by-step verification and knowledge-check questions.",
    ],
    rawExample: "Explain how transformer attention works.",
    enhancedExample: `## Role
Act as a machine learning educator skilled at bridging intuition and mathematical precision.

## Objective
Explain scaled dot-product self-attention clearly from first principles.

## Structure
1. Core intuition (Query, Key, Value analogy)
2. Step-by-step matrix dimensions and scaling factor
3. Concrete numerical walkthrough with 3 tokens
4. Common misconceptions + 3 self-check questions`,
    faqs: [
      {
        q: "Can I choose short or detailed output depth?",
        a: "Yes. Skillwick Studio lets you switch between Short, Balanced, and Detailed output levels.",
      },
    ],
  },
  {
    slug: "skillwick-creative-prompts",
    title: "Skillwick Creative Mode — Storytelling & Brand Prompts",
    headline: "Skillwick Creative Mode for Writing, Storytelling & Brand Voice",
    shortDescription:
      "Elevate creative briefs, fiction concepts, and content hooks while preserving your unique voice.",
    badge: "Creative Mode",
    mode: "creative",
    platform: "universal",
    keywords: [
      "Skillwick Creative Mode",
      "AI storytelling prompt generator",
      "creative writing prompt optimizer",
      "Skillwick creative prompts",
    ],
    whySkillwickHelps: [
      "Establishes narrative tension, sensory style, pacing, and originality constraints.",
      "Avoids cliché AI phrasing while protecting your story premise.",
    ],
    rawExample: "Write a sci-fi story about deleted memories on Mars.",
    enhancedExample: `## Role
Act as a literary science-fiction short-story writer focused on grounded atmosphere and character tension.

## Objective
Write an engaging opening scene set in a Martian archive where an archivist uncovers unauthorized deleted memories.

## Creative Direction
- Show worldbuilding through concrete sensory details rather than exposition dumps.
- End the scene on a sharp moral dilemma.
- Avoid generic sci-fi clichés; keep prose tight (~650 words).`,
    faqs: [
      {
        q: "Can Skillwick generate alternative creative angles?",
        a: "Yes. Enable 'Also generate 2 alternative prompt versions' under Advanced Customization in Prompt Studio.",
      },
    ],
  },
];

export function getGuideBySlug(slug: string): SkillwickGuide | undefined {
  return SKILLWICK_GUIDES.find((g) => g.slug === slug);
}
