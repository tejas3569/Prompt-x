import type {
  LibraryPrompt,
  PromptCategoryMeta,
  PromptLibraryCategory,
  PromptLibraryLLM,
  PromptLibraryTool,
  PromptLLMMeta,
  PromptToolMeta,
} from "../../types/prompt-library.ts";

export const PROMPT_LIBRARY_COUNT = 229;

export const PROMPT_LIBRARY_CATEGORIES: PromptCategoryMeta[] = [
  {
    id: "coding",
    label: "Coding & Engineering",
    shortLabel: "Coding",
    description: "Architecture, PR reviews, debugging, refactoring, tests, and DevOps.",
    accentHex: "#EA580C",
    studioCategory: "Software Engineering",
  },
  {
    id: "analysis",
    label: "Analysis & Research",
    shortLabel: "Analysis",
    description: "Deep synthesis, competitive tear-downs, fact-checking, and decision memos.",
    accentHex: "#38BDF8",
    studioCategory: "Data & Analysis",
  },
  {
    id: "marketing",
    label: "Marketing & Growth",
    shortLabel: "Marketing",
    description: "Positioning, SEO briefs, landing page copy, campaigns, and social growth.",
    accentHex: "#F59E0B",
    studioCategory: "Marketing & Growth",
  },
  {
    id: "writing",
    label: "Writing & Content",
    shortLabel: "Writing",
    description: "Long-form essays, editing passes, voice preservation, and storytelling.",
    accentHex: "#A78BFA",
    studioCategory: "Content & Writing",
  },
  {
    id: "startups",
    label: "Startups & Strategy",
    shortLabel: "Startups",
    description: "GTM roadmaps, pitch narratives, pricing experiments, and founder ops.",
    accentHex: "#10B981",
    studioCategory: "Business & Strategy",
  },
  {
    id: "email",
    label: "Email & Outreach",
    shortLabel: "Email",
    description: "Cold outreach, executive updates, launch sequences, and tough replies.",
    accentHex: "#FB923C",
    studioCategory: "Content & Writing",
  },
  {
    id: "legal",
    label: "Legal & Compliance",
    shortLabel: "Legal",
    description: "Contract clause triage, privacy checklists, NDA reviews, and policy drafts.",
    accentHex: "#94A3B8",
    studioCategory: "Business & Strategy",
  },
  {
    id: "studying",
    label: "Studying & Learning",
    shortLabel: "Studying",
    description: "Socratic tutors, mental models, exam prep, spaced repetition, and notes.",
    accentHex: "#22D3EE",
    studioCategory: "Research & Learning",
  },
  {
    id: "design",
    label: "Design & Artifacts",
    shortLabel: "Design",
    description: "UX critiques, interactive artifacts, design systems, and WCAG audits.",
    accentHex: "#EC4899",
    studioCategory: "Product & Design",
  },
  {
    id: "image",
    label: "Image & Creative Media",
    shortLabel: "Image",
    description: "Art-directed image prompts, product shots, isometric dioramas, and posters.",
    accentHex: "#F97316",
    studioCategory: "Product & Design",
  },
  {
    id: "data",
    label: "Data & SQL",
    shortLabel: "Data",
    description: "SQL optimization, schema modeling, cohort analysis, JSON, and spreadsheets.",
    accentHex: "#34D399",
    studioCategory: "Data & Analysis",
  },
  {
    id: "productivity",
    label: "Productivity & Ops",
    shortLabel: "Productivity",
    description: "Meeting synthesis, sprint planning, interviews, SOPs, and daily focus.",
    accentHex: "#FBBF24",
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
    studioPlatform: "claude",
  },
  {
    id: "chatgpt",
    label: "ChatGPT",
    shortLabel: "ChatGPT",
    models: "GPT-4o / o3 / GPT-5",
    accentHex: "#10B981",
    tagline: "Explicit role hierarchy, numbered steps & output format",
    studioPlatform: "chatgpt",
  },
  {
    id: "gemini",
    label: "Gemini",
    shortLabel: "Gemini",
    models: "2.5 Pro / 2.5 Flash",
    accentHex: "#38BDF8",
    tagline: "Goal-first synthesis & multi-part structured deliverables",
    studioPlatform: "gemini",
  },
  {
    id: "deepseek",
    label: "DeepSeek",
    shortLabel: "DeepSeek",
    models: "R1 Reasoning / V3",
    accentHex: "#60A5FA",
    tagline: "Assumptions, step-by-step verification & technical rigor",
    studioPlatform: "deepseek",
  },
  {
    id: "perplexity",
    label: "Perplexity",
    shortLabel: "Perplexity",
    models: "Sonar Deep Research",
    accentHex: "#22D3EE",
    tagline: "Source-grounded synthesis with explicit citation requests",
    studioPlatform: "universal",
  },
  {
    id: "grok",
    label: "Grok",
    shortLabel: "Grok",
    models: "Grok 3 / Think",
    accentHex: "#CBD5E1",
    tagline: "Direct, high-signal answers without hedging filler",
    studioPlatform: "universal",
  },
  {
    id: "copilot",
    label: "Microsoft Copilot",
    shortLabel: "Copilot",
    models: "M365 / GitHub Copilot",
    accentHex: "#818CF8",
    tagline: "Workplace-ready action tables, bullets & executive drafts",
    studioPlatform: "copilot",
  },
  {
    id: "llama",
    label: "Llama & Mistral",
    shortLabel: "Llama",
    models: "Llama 4 / Mistral Large",
    accentHex: "#F59E0B",
    tagline: "Clean system-style prompt framing for open-weight models",
    studioPlatform: "universal",
  },
];

export const PROMPT_LIBRARY_TOOLS: PromptToolMeta[] = [
  {
    id: "artifacts",
    label: "Claude Artifacts",
    shortLabel: "Artifacts",
    description: "Interactive HTML/React/SVG prototypes and visual deliverables.",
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
    description: "Structured synthesis, citations, and comparative evaluation.",
  },
  {
    id: "code-agent",
    label: "Code Agent",
    shortLabel: "Code Agent",
    description: "Implementation, PR review, debugging, and test generation.",
  },
  {
    id: "structured-json",
    label: "Structured JSON",
    shortLabel: "JSON",
    description: "Deterministic schemas, tables, and machine-readable outputs.",
  },
  {
    id: "image-editor",
    label: "Image Editor",
    shortLabel: "Image",
    description: "Art-directed photography, product shots, and concept renders.",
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
    description: "Repeatable checklists, SOPs, and end-to-end playbooks.",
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

/**
 * Adapts a base prompt into the preferred structural convention of any target LLM.
 * Keeps user-filled variables intact while layering model-appropriate framing.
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
  }
}
