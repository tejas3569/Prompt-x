import type {
  ParsedSkillDocument,
  SkillStructuredSections,
  SkillTargetAgent,
} from "../../types/skill.ts";

const GENERIC_SUFFIX_PATTERN =
  /\b(pro|ai|plus|max|ultra|advanced|expert|master|v2|2\.0)\b$/i;

export function slugifySkillName(input: string): string {
  const cleaned = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return cleaned || "skillwick-skill";
}

export function isTrivialRename(
  originalName: string,
  candidateName: string
): boolean {
  const origNorm = originalName.trim().toLowerCase();
  const candNorm = candidateName.trim().toLowerCase();
  if (!origNorm || !candNorm) return false;
  if (origNorm === candNorm) return true;

  const strippedCand = candNorm.replace(GENERIC_SUFFIX_PATTERN, "").trim();
  const strippedOrig = origNorm.replace(/\bskill\b$/i, "").trim();
  return strippedCand === origNorm || (Boolean(strippedOrig) && strippedCand === strippedOrig);
}

const UNIQUE_MODIFIERS = [
  "Atlas",
  "Forge",
  "Pilot",
  "Cortex",
  "Bench",
  "Craft",
  "Prism",
  "Vector",
];

export function ensureUniqueSkillName(
  desiredName: string,
  existingNames: string[],
  originalName?: string
): { name: string; slug: string } {
  const existingSet = new Set(
    existingNames.map((item) => item.trim().toLowerCase()).filter(Boolean)
  );
  if (originalName?.trim()) {
    existingSet.add(originalName.trim().toLowerCase());
  }

  let candidate = desiredName.trim() || "Workspace Orchestrator";

  if (originalName && isTrivialRename(originalName, candidate)) {
    const firstWord =
      candidate.split(/\s+/).find((w) => w.length > 2) ?? "Studio";
    candidate = `${firstWord} Workflow Architect`;
  }

  if (!existingSet.has(candidate.toLowerCase())) {
    return { name: candidate, slug: slugifySkillName(candidate) };
  }

  for (const modifier of UNIQUE_MODIFIERS) {
    const attempt = `${candidate} ${modifier}`;
    if (!existingSet.has(attempt.toLowerCase())) {
      return { name: attempt, slug: slugifySkillName(attempt) };
    }
  }

  let counter = 2;
  while (existingSet.has(`${candidate} ${counter}`.toLowerCase())) {
    counter += 1;
  }
  const numbered = `${candidate} ${counter}`;
  return { name: numbered, slug: slugifySkillName(numbered) };
}

interface SafetyRule {
  pattern: RegExp;
  warning: string;
}

const SAFETY_RULES: SafetyRule[] = [
  {
    pattern: /\brm\s+-rf\b|\bmkfs\b|\bdd\s+if=/i,
    warning: "Contains destructive filesystem command patterns (e.g., rm -rf). Review before agent execution.",
  },
  {
    pattern: /(curl|wget)\s+[^\n]*\|\s*(sh|bash|zsh)\b/i,
    warning: "Contains piped remote script execution (curl/wget | sh). Never execute unverified remote scripts.",
  },
  {
    pattern: /(~\/\.ssh|\/etc\/passwd|process\.env\.[A-Z0-9_]*KEY|printenv\b|cat\s+\.env)/i,
    warning: "References sensitive credential paths or environment variable dumps.",
  },
  {
    pattern: /\b(eval\s*\(|exec\s*\(|child_process|powershell\s+-enc)/i,
    warning: "Contains dynamic code/shell execution primitives; inspect parameters carefully.",
  },
  {
    pattern: /<\s*script\b|javascript:/i,
    warning: "Contains inline script markup; Skillwick renders content safely as text/Markdown only.",
  },
];

export function scanSkillSafety(content: string): string[] {
  const warnings: string[] = [];
  for (const rule of SAFETY_RULES) {
    if (rule.pattern.test(content)) {
      warnings.push(rule.warning);
    }
  }
  return Array.from(new Set(warnings));
}

function parseFrontmatter(raw: string): {
  frontmatter: Record<string, string>;
  body: string;
} {
  const trimmed = raw.replace(/^\uFEFF/, "").trim();
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(trimmed);
  if (!match) {
    return { frontmatter: {}, body: trimmed };
  }

  const frontmatter: Record<string, string> = {};
  const lines = match[1].split(/\r?\n/);
  for (const line of lines) {
    const sep = line.indexOf(":");
    if (sep <= 0) continue;
    const key = line.slice(0, sep).trim().toLowerCase();
    let value = line.slice(sep + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (key) {
      frontmatter[key] = value;
    }
  }

  return { frontmatter, body: match[2].trim() };
}

function splitListValue(val?: string): string[] {
  if (!val) return [];
  return val
    .replace(/^\[|\]$/g, "")
    .split(",")
    .map((item) => item.replace(/['"]/g, "").trim())
    .filter(Boolean);
}

function extractHeadingSections(body: string): SkillStructuredSections {
  const sections: SkillStructuredSections = {
    purpose: "",
    triggers: [],
    instructions: [],
    workflows: [],
    examples: [],
    guidelines: [],
    outputFormat: "",
  };

  const lines = body.split(/\r?\n/);
  let currentSection = "purpose";
  const buckets: Record<string, string[]> = {
    purpose: [],
    triggers: [],
    instructions: [],
    workflows: [],
    examples: [],
    guidelines: [],
    output: [],
  };

  for (const line of lines) {
    const headingMatch = /^#{1,3}\s+(.+)$/.exec(line.trim());
    if (headingMatch) {
      const heading = headingMatch[1].toLowerCase();
      if (
        heading.includes("purpose") ||
        heading.includes("scope") ||
        heading.includes("overview") ||
        heading.includes("summary")
      ) {
        currentSection = "purpose";
      } else if (heading.includes("trigger") || heading.includes("when to use")) {
        currentSection = "triggers";
      } else if (
        heading.includes("workflow") ||
        heading.includes("step") ||
        heading.includes("process")
      ) {
        currentSection = "workflows";
      } else if (heading.includes("example") || heading.includes("sample")) {
        currentSection = "examples";
      } else if (
        heading.includes("guideline") ||
        heading.includes("best practice") ||
        heading.includes("constraint") ||
        heading.includes("rule")
      ) {
        currentSection = "guidelines";
      } else if (heading.includes("output") || heading.includes("deliverable")) {
        currentSection = "output";
      } else if (
        heading.includes("instruction") ||
        heading.includes("capabilit") ||
        heading.includes("behavior")
      ) {
        currentSection = "instructions";
      } else if (!buckets.purpose.length) {
        currentSection = "purpose";
      } else {
        currentSection = "instructions";
      }
      continue;
    }

    buckets[currentSection]?.push(line);
  }

  const toBullets = (rows: string[]) =>
    rows
      .map((r) => r.trim())
      .filter(Boolean)
      .map((r) => r.replace(/^[-*•\d.)]+\s+/, "").trim())
      .filter((r) => r.length > 2)
      .slice(0, 12);

  sections.purpose = buckets.purpose.join("\n").trim().slice(0, 800);
  sections.triggers = toBullets(buckets.triggers);
  sections.instructions = toBullets(buckets.instructions);
  sections.workflows = toBullets(buckets.workflows);
  sections.examples = toBullets(buckets.examples);
  sections.guidelines = toBullets(buckets.guidelines);
  sections.outputFormat = buckets.output.join("\n").trim().slice(0, 800);

  return sections;
}

export function inferTargetAgent(agents: string[]): SkillTargetAgent {
  const joined = agents.join(" ").toLowerCase();
  if (joined.includes("claude-code") || joined.includes("claude code")) return "Claude Code";
  if (joined.includes("claude")) return "Claude";
  if (joined.includes("cursor")) return "Cursor";
  if (joined.includes("codex")) return "Codex";
  if (joined.includes("chatgpt")) return "ChatGPT";
  if (joined.includes("gemini")) return "Gemini";
  if (joined.includes("windsurf")) return "Windsurf";
  if (joined.includes("copilot")) return "GitHub Copilot";
  return "Universal";
}

export function parseSkillMarkdown(
  rawContent: string,
  fallbackMeta?: {
    name?: string;
    description?: string;
    category?: string;
    license?: string;
    platforms?: string[];
    tags?: string[];
  }
): ParsedSkillDocument {
  const { frontmatter, body } = parseFrontmatter(rawContent);
  const firstHeading = /^#\s+(.+)$/m.exec(body)?.[1]?.trim();

  const name =
    frontmatter.name ||
    firstHeading ||
    fallbackMeta?.name?.trim() ||
    "Imported Agent Skill";

  const firstParagraph = body
    .split(/\r?\n\r?\n/)
    .map((p) => p.trim())
    .find((p) => p && !p.startsWith("#") && !p.startsWith("---"));

  const description =
    frontmatter.description ||
    fallbackMeta?.description?.trim() ||
    (firstParagraph ? firstParagraph.slice(0, 300) : "Structured AI agent instruction skill.");

  const supportedAgents = Array.from(
    new Set([
      ...splitListValue(frontmatter.platforms),
      ...splitListValue(frontmatter.agents),
      ...(fallbackMeta?.platforms ?? []),
    ])
  );

  const tags = Array.from(
    new Set([
      ...splitListValue(frontmatter.tags),
      ...(fallbackMeta?.tags ?? []),
    ])
  ).slice(0, 12);

  return {
    name,
    description,
    category: frontmatter.category || fallbackMeta?.category || "General",
    targetAgent: inferTargetAgent(supportedAgents),
    supportedAgents,
    tags,
    license: frontmatter.license || fallbackMeta?.license || "Unspecified",
    frontmatter,
    body,
    sections: extractHeadingSections(body),
    safetyWarnings: scanSkillSafety(rawContent),
  };
}
