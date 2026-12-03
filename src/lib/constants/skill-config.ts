import type { RewriteMode, SkillTargetAgent } from "../../types/skill.ts";

export interface TargetAgentMeta {
  id: SkillTargetAgent;
  label: string;
  installPath: string;
  summary: string;
}

export const SKILL_TARGET_AGENTS: TargetAgentMeta[] = [
  {
    id: "Universal",
    label: "Universal",
    installPath: "SKILL.md",
    summary: "Portable format compatible across modern AI coding agents.",
  },
  {
    id: "Claude Code",
    label: "Claude Code",
    installPath: ".claude/skills/<slug>/SKILL.md",
    summary: "Anthropic CLI agent with strict YAML frontmatter & triggers.",
  },
  {
    id: "Claude",
    label: "Claude",
    installPath: "claude-skills/<slug>/SKILL.md",
    summary: "Claude Desktop and web Projects instruction skill format.",
  },
  {
    id: "Cursor",
    label: "Cursor",
    installPath: ".cursor/rules/<slug>.mdc",
    summary: "Globs, activation context, and step-by-step IDE workflows.",
  },
  {
    id: "Codex",
    label: "Codex",
    installPath: ".codex/skills/<slug>/SKILL.md",
    summary: "Deterministic execution checklists and verification scripts.",
  },
  {
    id: "ChatGPT",
    label: "ChatGPT",
    installPath: "chatgpt-instructions/<slug>.md",
    summary: "Role-anchored custom GPT & developer assistant instructions.",
  },
  {
    id: "Gemini",
    label: "Gemini",
    installPath: ".gemini/skills/<slug>/SKILL.md",
    summary: "Structured context framing and explicit constraint blocks.",
  },
  {
    id: "Windsurf",
    label: "Windsurf",
    installPath: ".windsurf/rules/<slug>.md",
    summary: "Workspace rules optimized for Cascade multi-file edits.",
  },
  {
    id: "GitHub Copilot",
    label: "GitHub Copilot",
    installPath: ".github/copilot-instructions.md",
    summary: "Repository coding conventions and review guardrails.",
  },
];

export interface RewriteModeMeta {
  id: RewriteMode;
  label: string;
  badge: string;
  description: string;
}

export const REWRITE_MODES: RewriteModeMeta[] = [
  {
    id: "basic",
    label: "Basic Rewrite",
    badge: "Clean & Original",
    description:
      "Clean, streamlined rewrite with an original identity, crisp instructions, and clear triggers.",
  },
  {
    id: "professional",
    label: "Professional Rewrite",
    badge: "Balanced Standard",
    description:
      "Structured workflows, explicit edge-case handling, fresh examples, and production checklists.",
  },
  {
    id: "advanced",
    label: "Advanced Rewrite",
    badge: "Deep Architecture",
    description:
      "Comprehensive multi-stage agent playbook with failure recovery, verification gates, and reference specs.",
  },
  {
    id: "custom",
    label: "Custom Rewrite",
    badge: "Tailored Focus",
    description:
      "Directed transformation guided by your custom domain constraints, stack, and agent focus.",
  },
];

export const SKILL_CATEGORIES: string[] = [
  "General",
  "Web & Frontend",
  "API & Backend",
  "DevOps & Cloud",
  "Databases",
  "Security",
  "Testing & QA",
  "Git & Workflow",
  "Documents",
  "Data & Analytics",
  "Design & Creative",
  "Video & Shorts",
  "Writing & Docs",
  "Mobile",
  "Productivity",
];
