import type { SkillQualityReport, SkillTargetAgent } from "../../types/skill.ts";
import { parseSkillMarkdown } from "./parser.ts";

function clampScore(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function evaluateSkillQualityDeterministic(
  name: string,
  skillMd: string,
  targetAgent: SkillTargetAgent
): SkillQualityReport {
  const parsed = parseSkillMarkdown(skillMd, { name });
  const trimmed = skillMd.trim();
  const wordCount = trimmed.split(/\s+/).filter(Boolean).length;
  const headingCount = (trimmed.match(/^#{1,3}\s+/gm) ?? []).length;
  const codeBlockCount = Math.floor((trimmed.match(/```/g) ?? []).length / 2);
  const hasFrontmatter = Object.keys(parsed.frontmatter).length > 0;

  const strengths: string[] = [];
  const gaps: string[] = [];
  const recommendations: string[] = [];

  // 1. Clarity (frontmatter, name/description, purpose, output format, structure)
  let clarity = 25;
  if (hasFrontmatter) {
    clarity += 22;
    strengths.push("Includes YAML frontmatter metadata for reliable agent discovery.");
  } else {
    gaps.push("Missing YAML frontmatter block (--- name, description, platforms ---).");
    recommendations.push("Add YAML frontmatter with name, description, category, and platforms.");
  }
  if (parsed.description && parsed.description.length >= 25) clarity += 15;
  else gaps.push("Description is very brief or absent.");
  if (parsed.sections.purpose.length >= 25) clarity += 15;
  else gaps.push("Missing a clear Purpose / Scope section.");
  if (parsed.sections.outputFormat.length >= 15) {
    clarity += 15;
    strengths.push("Defines explicit output format expectations.");
  } else {
    gaps.push("No explicit Output Requirements section found.");
    recommendations.push("Add an Output Requirements section specifying deliverable format.");
  }
  if (headingCount >= 3 && wordCount >= 80) clarity += 8;

  // 2. Trigger Precision
  const triggerCount = parsed.sections.triggers.length;
  let triggerPrecision = 20;
  if (triggerCount >= 4) {
    triggerPrecision = 100;
    strengths.push(`Specifies ${triggerCount} clear trigger conditions for activation.`);
  } else if (triggerCount >= 3) {
    triggerPrecision = 96;
    strengths.push(`Specifies ${triggerCount} clear trigger conditions for activation.`);
  } else if (triggerCount >= 1) {
    triggerPrecision = 70;
    recommendations.push("Expand Trigger Conditions to 3+ concrete user scenarios.");
  } else {
    gaps.push("Missing Trigger Conditions / When-to-Use section.");
    recommendations.push("Add a ## Trigger Conditions section explaining exactly when agents should load this skill.");
  }

  // 3. Workflow Depth (instructions + workflows + guidelines)
  const instCount = parsed.sections.instructions.length;
  const flowCount = parsed.sections.workflows.length;
  const guideCount = parsed.sections.guidelines.length;
  let workflowDepth = 20;
  workflowDepth += Math.min(35, instCount * 9);
  workflowDepth += Math.min(30, flowCount * 10);
  workflowDepth += Math.min(15, guideCount * 5);

  if (flowCount >= 3 && instCount >= 3) {
    strengths.push("Provides step-by-step execution workflow alongside actionable rules.");
  } else {
    if (flowCount === 0) {
      gaps.push("No numbered step-by-step Execution Workflow section found.");
      recommendations.push("Add numbered phases under ## Execution Workflow.");
    }
    if (instCount < 2) {
      gaps.push("Core Instructions section has fewer than 2 actionable rules.");
    }
  }

  // 4. Examples Coverage
  const exCount = parsed.sections.examples.length;
  let examplesCoverage = 18 + Math.min(72, exCount * 24) + Math.min(28, codeBlockCount * 14);
  if (exCount >= 3) examplesCoverage = Math.max(examplesCoverage, 96);
  if (exCount > 0 || codeBlockCount > 0) {
    strengths.push("Includes concrete examples or code patterns for agent grounding.");
  } else {
    examplesCoverage = 22;
    gaps.push("No concrete examples or sample snippets provided.");
    recommendations.push("Include 1-2 input -> expected agent output examples under ## Concrete Examples.");
  }

  // 5. Safety Hygiene
  const safetyCount = parsed.safetyWarnings.length;
  const safetyHygiene = clampScore(100 - safetyCount * 28);
  if (safetyCount === 0) {
    strengths.push("No hazardous shell commands, credential dumps, or script injections detected.");
  } else {
    for (const w of parsed.safetyWarnings) {
      gaps.push(`Safety risk: ${w}`);
    }
    recommendations.push("Replace destructive or piped shell commands with safe explicit verification checks.");
  }

  // Short-content sanity cap so tiny stubs cannot score unrealistically high
  if (wordCount < 35) {
    clarity = Math.min(clarity, 52);
    workflowDepth = Math.min(workflowDepth, 35);
    gaps.push(`Very brief specification (${wordCount} words); agents may lack enough context.`);
  }

  if (
    targetAgent !== "Universal" &&
    !skillMd.toLowerCase().includes(targetAgent.toLowerCase()) &&
    !parsed.supportedAgents.some((a) =>
      a.toLowerCase().includes(targetAgent.toLowerCase())
    )
  ) {
    recommendations.push(
      `Consider mentioning ${targetAgent} conventions or adding "${targetAgent}" to platforms frontmatter.`
    );
  }

  const cClarity = clampScore(clarity);
  const cTrigger = clampScore(triggerPrecision);
  const cWorkflow = clampScore(workflowDepth);
  const cExamples = clampScore(examplesCoverage);
  const cSafety = clampScore(safetyHygiene);

  const overallScore = clampScore(
    cClarity * 0.24 +
      cTrigger * 0.2 +
      cWorkflow * 0.26 +
      cExamples * 0.15 +
      cSafety * 0.15
  );

  return {
    overallScore,
    dimensions: {
      clarity: cClarity,
      triggerPrecision: cTrigger,
      workflowDepth: cWorkflow,
      examplesCoverage: cExamples,
      safetyHygiene: cSafety,
    },
    strengths: strengths.slice(0, 6),
    gaps: gaps.slice(0, 6),
    recommendations:
      recommendations.length > 0
        ? recommendations.slice(0, 6)
        : ["Add target-specific validation examples to sharpen agent accuracy further."],
  };
}
