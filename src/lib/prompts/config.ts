import type {
  LibraryPrompt,
  PromptCategoryMeta,
  PromptCollectionPreset,
  PromptLibraryCategory,
  PromptLibraryLLM,
  PromptLibraryTool,
  PromptLLMMeta,
  PromptModifierId,
  PromptToolMeta,
} from "../../types/prompt-library.ts";

/** Kept in sync with ALL_LIBRARY_PROMPTS.length by tests/prompt-library.test.ts */
export const PROMPT_LIBRARY_COUNT = 503;
export const PROMPT_LIBRARY_LABEL = "500+";

export const PROMPT_LIBRARY_CATEGORIES: PromptCategoryMeta[] = [
  // Build & Create
  {
    id: "web-dev",
    label: "Web Development",
    shortLabel: "Web Dev",
    description: "Next.js, React, Tailwind, landing pages, performance, and full-stack apps.",
    accentHex: "#38BDF8",
    group: "Build & Create",
    studioCategory: "Software Engineering",
  },
  {
    id: "ui-design",
    label: "UI & UX Design",
    shortLabel: "UI Design",
    description: "Design systems, typography, micro-motion, Figma specs, and WCAG audits.",
    accentHex: "#EC4899",
    group: "Build & Create",
    studioCategory: "Product & Design",
  },
  {
    id: "image",
    label: "Image Generation",
    shortLabel: "Image Gen",
    description: "Photoreal studio shots, 3D renders, logos, posters, and brand art direction.",
    accentHex: "#F97316",
    group: "Build & Create",
    studioCategory: "Product & Design",
  },
  {
    id: "video",
    label: "Video & Motion",
    shortLabel: "Video",
    description: "Veo, Sora, Runway shots, cinematic storyboards, Shorts scripts, and pacing.",
    accentHex: "#F43F5E",
    group: "Build & Create",
    studioCategory: "Product & Design",
  },
  {
    id: "coding",
    label: "Coding & Engineering",
    shortLabel: "Coding",
    description: "Architecture RFCs, PR reviews, debugging, tests, security, and DevOps.",
    accentHex: "#EA580C",
    group: "Build & Create",
    studioCategory: "Software Engineering",
  },
  {
    id: "agents",
    label: "AI Agents & Automation",
    shortLabel: "AI Agents",
    description: "System prompts, MCP workflows, tool schemas, RAG evals, and automations.",
    accentHex: "#8B5CF6",
    group: "Build & Create",
    studioCategory: "Software Engineering",
  },
  // Strategy & Growth
  {
    id: "marketing",
    label: "Marketing & Growth",
    shortLabel: "Marketing",
    description: "Positioning, SEO briefs, landing page copy, ads, and launch campaigns.",
    accentHex: "#F59E0B",
    group: "Strategy & Growth",
    studioCategory: "Marketing & Growth",
  },
  {
    id: "startups",
    label: "Startups & Strategy",
    shortLabel: "Startups",
    description: "GTM roadmaps, pitch narratives, pricing models, and founder operations.",
    accentHex: "#10B981",
    group: "Strategy & Growth",
    studioCategory: "Business & Strategy",
  },
  {
    id: "writing",
    label: "Writing & Content",
    shortLabel: "Writing",
    description: "Long-form essays, editing passes, voice guides, and storytelling craft.",
    accentHex: "#A78BFA",
    group: "Strategy & Growth",
    studioCategory: "Content & Writing",
  },
  {
    id: "email",
    label: "Email & Outreach",
    shortLabel: "Email",
    description: "Cold sequences, executive updates, launch drips, and boundary replies.",
    accentHex: "#FB923C",
    group: "Strategy & Growth",
    studioCategory: "Content & Writing",
  },
  // Knowledge & Ops
  {
    id: "analysis",
    label: "Analysis & Research",
    shortLabel: "Analysis",
    description: "Citation-backed briefs, competitor tear-downs, and decision matrices.",
    accentHex: "#0EA5E9",
    group: "Knowledge & Ops",
    studioCategory: "Data & Analysis",
  },
  {
    id: "data",
    label: "Data & SQL",
    shortLabel: "Data & SQL",
    description: "Query tuning, schema modeling, cohort retention, JSON, and spreadsheets.",
    accentHex: "#34D399",
    group: "Knowledge & Ops",
    studioCategory: "Data & Analysis",
  },
  {
    id: "studying",
    label: "Studying & Learning",
    shortLabel: "Studying",
    description: "Feynman tutors, spaced repetition, exam drills, and paper breakdowns.",
    accentHex: "#22D3EE",
    group: "Knowledge & Ops",
    studioCategory: "Research & Learning",
  },
  {
    id: "legal",
    label: "Legal & Compliance",
    shortLabel: "Legal",
    description: "Contract red-flag triage, GDPR/CCPA audits, and NDA translations.",
    accentHex: "#94A3B8",
    group: "Knowledge & Ops",
    studioCategory: "Business & Strategy",
  },
  {
    id: "productivity",
    label: "Productivity & Ops",
    shortLabel: "Productivity",
    description: "Meeting recaps, SOP runbooks, sprint planning, and personal systems.",
    accentHex: "#FBBF24",
    group: "Knowledge & Ops",
    studioCategory: "General",
  },
  {
    id: "career",
    label: "Career & Interviews",
    shortLabel: "Career",
    description: "ATS resumes, portfolio bullets, mock interviews, and salary negotiation.",
    accentHex: "#14B8A6",
    group: "Knowledge & Ops",
    studioCategory: "General",
  },
];

export const PROMPT_LIBRARY_LLMS: PromptLLMMeta[] = [
  {
    id: "claude",
    label: "Claude",
    shortLabel: "Claude",
    models: "Opus 4 / Sonnet 4 / Haiku",
    accentHex: "#EA580C",
    tagline: "XML-delimited structure & nuanced instruction adherence",
    kind: "text",
    studioPlatform: "claude",
  },
  {
    id: "chatgpt",
    label: "ChatGPT",
    shortLabel: "ChatGPT",
    models: "GPT-4o / o3 / GPT-5",
    accentHex: "#10B981",
    tagline: "Explicit role hierarchy, numbered steps & crisp format",
    kind: "text",
    studioPlatform: "chatgpt",
  },
  {
    id: "gemini",
    label: "Gemini",
    shortLabel: "Gemini",
    models: "2.5 Pro / 2.5 Flash",
    accentHex: "#38BDF8",
    tagline: "Goal-first synthesis & multi-part structured deliverables",
    kind: "text",
    studioPlatform: "gemini",
  },
  {
    id: "deepseek",
    label: "DeepSeek",
    shortLabel: "DeepSeek",
    models: "R1 Reasoning / V3",
    accentHex: "#60A5FA",
    tagline: "Assumptions, step-by-step verification & technical rigor",
    kind: "text",
    studioPlatform: "deepseek",
  },
  {
    id: "perplexity",
    label: "Perplexity",
    shortLabel: "Perplexity",
    models: "Sonar Deep Research",
    accentHex: "#22D3EE",
    tagline: "Source-grounded synthesis with inline citation rules",
    kind: "text",
    studioPlatform: "universal",
  },
  {
    id: "grok",
    label: "Grok",
    shortLabel: "Grok",
    models: "Grok 3 / Think",
    accentHex: "#CBD5E1",
    tagline: "Direct, high-signal answers without hedging filler",
    kind: "text",
    studioPlatform: "universal",
  },
  {
    id: "copilot",
    label: "Microsoft Copilot",
    shortLabel: "Copilot",
    models: "M365 / GitHub Copilot",
    accentHex: "#818CF8",
    tagline: "Workplace-ready action tables, bullets & executive drafts",
    kind: "text",
    studioPlatform: "copilot",
  },
  {
    id: "llama",
    label: "Llama & Mistral",
    shortLabel: "Llama",
    models: "Llama 4 / Mistral Large",
    accentHex: "#F59E0B",
    tagline: "Clean system-style framing for open-weight models",
    kind: "text",
    studioPlatform: "universal",
  },
  {
    id: "image-models",
    label: "Midjourney / FLUX / Imagen",
    shortLabel: "Image AI",
    models: "Midjourney v7 / FLUX / GPT Image / Imagen",
    accentHex: "#F97316",
    tagline: "Lens optics, lighting rig, materials & negative constraints",
    kind: "media",
    studioPlatform: "chatgpt",
  },
  {
    id: "video-models",
    label: "Veo / Sora / Runway",
    shortLabel: "Video AI",
    models: "Veo 3 / Sora / Runway / Kling",
    accentHex: "#F43F5E",
    tagline: "Camera motion, shot timing, lighting & audio direction",
    kind: "media",
    studioPlatform: "gemini",
  },
];

export const PROMPT_LIBRARY_TOOLS: PromptToolMeta[] = [
  {
    id: "artifacts",
    label: "Claude Artifacts",
    shortLabel: "Artifacts",
    description: "Interactive HTML/React/SVG prototypes and visual canvases.",
  },
  {
    id: "ui-motion",
    label: "UI & Motion",
    shortLabel: "UI & Motion",
    description: "Design systems, micro-interactions, responsive layouts, and animation.",
  },
  {
    id: "code-agent",
    label: "Code Agent",
    shortLabel: "Code Agent",
    description: "Full-stack builds, PR review, debugging, refactoring, and tests.",
  },
  {
    id: "image-gen",
    label: "Image Generation",
    shortLabel: "Image Gen",
    description: "Photography, 3D renders, logos, brand posters, and visual concepts.",
  },
  {
    id: "video-script",
    label: "Video & Shotlist",
    shortLabel: "Video",
    description: "AI video camera prompts, Shorts/Reels scripts, and storyboards.",
  },
  {
    id: "extended-thinking",
    label: "Extended Thinking",
    shortLabel: "Thinking",
    description: "Multi-step reasoning, trade-offs, and first-principles audits.",
  },
  {
    id: "deep-research",
    label: "Deep Research",
    shortLabel: "Research",
    description: "Source-grounded synthesis, citations, and comparative evaluation.",
  },
  {
    id: "structured-json",
    label: "Structured JSON",
    shortLabel: "JSON",
    description: "Deterministic schemas, tables, and machine-readable outputs.",
  },
  {
    id: "writing-voice",
    label: "Voice & Copy",
    shortLabel: "Writing",
    description: "Tone control, persuasive copywriting, and clarity edits.",
  },
  {
    id: "workflow",
    label: "Step Workflow",
    shortLabel: "Workflow",
    description: "Repeatable checklists, SOPs, automations, and playbooks.",
  },
];

export const PROMPT_COLLECTIONS: PromptCollectionPreset[] = [
  {
    id: "web-builder",
    label: "Web Builder Pack",
    description: "React, Next.js, UI systems & shipping fast",
    accentHex: "#38BDF8",
    categories: ["web-dev", "ui-design", "coding"],
  },
  {
    id: "image-studio",
    label: "Image Creator Kit",
    description: "Product shots, 3D, posters & brand visuals",
    accentHex: "#F97316",
    categories: ["image"],
    llms: ["image-models"],
  },
  {
    id: "video-reels",
    label: "Video & Shorts Kit",
    description: "Veo/Sora camera prompts, hooks & storyboards",
    accentHex: "#F43F5E",
    categories: ["video"],
    llms: ["video-models"],
  },
  {
    id: "founder-launch",
    label: "Founder Launch Pack",
    description: "GTM, landing copy, cold email & pitch decks",
    accentHex: "#10B981",
    categories: ["startups", "marketing", "email"],
  },
  {
    id: "ai-automation",
    label: "AI Agents & Data",
    description: "System prompts, MCP tools, SQL & evals",
    accentHex: "#8B5CF6",
    categories: ["agents", "data"],
  },
  {
    id: "job-hunt",
    label: "Career & Interviews",
    description: "Resumes, portfolios, coaching & negotiation",
    accentHex: "#14B8A6",
    categories: ["career", "studying"],
  },
];

export const PROMPT_MODIFIERS: Array<{
  id: PromptModifierId;
  label: string;
  instruction: string;
}> = [
  {
    id: "concise",
    label: "Shorter & Sharper",
    instruction:
      "Keep the final response tight, scannable, and under ~300 words with zero filler.",
  },
  {
    id: "detailed",
    label: "More Detailed",
    instruction:
      "Go deeper with concrete nuance, edge cases, trade-offs, and practical implementation detail.",
  },
  {
    id: "step-by-step",
    label: "Step-by-Step",
    instruction:
      "Walk through your reasoning and execution sequentially as clear numbered steps.",
  },
  {
    id: "examples",
    label: "Include Examples",
    instruction:
      "Include at least 2 concrete, realistic before/after or worked examples.",
  },
  {
    id: "beginner",
    label: "Beginner-Friendly",
    instruction:
      "Explain any technical jargon in plain English so a smart newcomer can follow immediately.",
  },
];

export const CATEGORY_META_BY_ID: Record<PromptLibraryCategory, PromptCategoryMeta> =
  Object.fromEntries(PROMPT_LIBRARY_CATEGORIES.map((c) => [c.id, c])) as Record<
    PromptLibraryCategory,
    PromptCategoryMeta
  >;

export const LLM_META_BY_ID: Record<PromptLibraryLLM, PromptLLMMeta> =
  Object.fromEntries(PROMPT_LIBRARY_LLMS.map((l) => [l.id, l])) as Record<
    PromptLibraryLLM,
    PromptLLMMeta
  >;

export const TOOL_META_BY_ID: Record<PromptLibraryTool, PromptToolMeta> =
  Object.fromEntries(PROMPT_LIBRARY_TOOLS.map((t) => [t.id, t])) as Record<
    PromptLibraryTool,
    PromptToolMeta
  >;

export function applyPromptModifiers(
  promptText: string,
  modifiers: PromptModifierId[]
): string {
  const clean = promptText.trim();
  if (modifiers.length === 0) return clean;
  const lines = PROMPT_MODIFIERS.filter((m) => modifiers.includes(m.id)).map(
    (m) => `- ${m.instruction}`
  );
  if (lines.length === 0) return clean;
  return `${clean}\n\n## Extra Response Adjustments\n${lines.join("\n")}`;
}

/**
 * Adapts a base prompt into the preferred structural convention of any target LLM
 * or creative media generator while preserving user-filled variables.
 */
export function adaptPromptForLLM(
  rawPrompt: string,
  target: PromptLibraryLLM | "original",
  prompt?: Pick<LibraryPrompt, "title" | "category">
): string {
  const clean = rawPrompt.trim();
  if (target === "original") return clean;

  const title = prompt?.title ?? "Task";

  switch (target) {
    case "claude":
      return [
        `<task name="${title}">`,
        `<instructions>`,
        clean,
        `</instructions>`,
        `<quality_guidelines>`,
        `- Think through edge cases and trade-offs before finalizing your answer.`,
        `- State assumptions clearly if any required context is missing.`,
        `- Deliver clean, concise Markdown with zero filler preamble.`,
        `</quality_guidelines>`,
        `</task>`,
      ].join("\n");

    case "chatgpt":
      return [
        `### Objective: ${title}`,
        "",
        clean,
        "",
        "### Execution & Formatting Rules",
        "1. Follow every requirement above in order; do not skip edge cases.",
        "2. Present the answer with clear headings, concise bullets, and concrete examples.",
        "3. Call out any missing information or key assumptions at the end.",
      ].join("\n");

    case "gemini":
      return [
        `**Goal**: Complete the "${title}" task below with clear, structured synthesis.`,
        "",
        `**Instructions**:`,
        clean,
        "",
        `**Output Requirements**:`,
        "- Lead with the direct, highest-signal answer or deliverable.",
        "- Organize supporting details into clearly labeled Markdown sections or a compact table.",
        "- Flag practical next steps and constraints.",
      ].join("\n");

    case "deepseek":
      return [
        `[SYSTEM / TASK: ${title}]`,
        "",
        clean,
        "",
        `[VERIFICATION REQUIREMENTS]`,
        "- Explicitly list assumptions and boundary conditions first.",
        "- Reason step by step through architecture, logic, or quantitative trade-offs.",
        "- Self-check your final output for contradictions, gaps, or untested edge cases.",
      ].join("\n");

    case "perplexity":
      return [
        `${clean}`,
        "",
        "Research & Citation Rules:",
        "- Ground factual claims in verifiable, recent primary sources and cite inline links.",
        "- Separate confirmed facts from estimates or interpretation.",
        "- Close with a compact comparison table and a concise executive takeaway.",
      ].join("\n");

    case "grok":
      return [
        `${clean}`,
        "",
        "Response style: Be direct, specific, and high-signal. Skip disclaimers, corporate hedging, and fluff. Show concrete numbers, trade-offs, and blunt recommendations.",
      ].join("\n");

    case "copilot":
      return [
        `Task: ${title}`,
        "",
        clean,
        "",
        "Workplace Deliverable Format:",
        "- Summarize the key takeaway in 2 lines at the top.",
        "- Use scannable bullets or a structured table ready to paste into docs or email.",
        "- Include owner/next-step recommendations.",
      ].join("\n");

    case "llama":
      return [
        `### Instruction`,
        `You are completing: ${title}.`,
        "",
        clean,
        "",
        `### Constraints`,
        `- Follow instructions literally and avoid unnecessary commentary.`,
        `- Use clean Markdown structure and verify completeness before finishing.`,
      ].join("\n");

    case "image-models":
      return [
        clean,
        "",
        "Visual Discipline: Natural physical lighting, crisp focal plane, authentic material micro-texture, balanced composition with clean negative space, zero watermarks, zero garbled text, no plastic/over-processed glow.",
      ].join("\n");

    case "video-models":
      return [
        clean,
        "",
        "Video Direction Notes: Smooth motivated camera movement, consistent subject identity and wardrobe across frames, realistic motion physics, grounded ambient lighting, crisp pacing without jarring cuts or morphing artifacts.",
      ].join("\n");
  }
}
