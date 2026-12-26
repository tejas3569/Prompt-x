import assert from "node:assert/strict";
import test from "node:test";
import {
  buildFinderGenerateAIPrompts,
  buildInstantGeneratedPack,
  matchSkillsAndPrompts,
  parseFinderGeneratedAIOutput,
} from "../src/lib/finder/matcher.ts";
import {
  detectFinderDomain,
  getQuestionsForDomain,
} from "../src/lib/finder/questions.ts";

test("detectFinderDomain identifies website, story-visual, backend, mobile, and niche ideas", () => {
  assert.equal(detectFinderDomain("I want to build a modern website"), "website");
  assert.equal(detectFinderDomain("Create an e-commerce storefront with Next.js"), "website");
  assert.equal(detectFinderDomain("Turn my story into animated video scenes"), "story-visual");
  assert.equal(detectFinderDomain("Generate photorealistic product photos"), "story-visual");
  assert.equal(detectFinderDomain("Build a mobile app using SwiftUI"), "mobile");
  assert.equal(detectFinderDomain("Design a secure REST API with Supabase RLS"), "backend-api");
  assert.equal(detectFinderDomain("Create an AI agent workflow with MCP server"), "ai-agent");
  assert.equal(detectFinderDomain("Plan a launch campaign and cold email sequence"), "marketing");
  assert.equal(detectFinderDomain("Create a UI design system with typography tokens"), "design");
  assert.equal(detectFinderDomain("Compare 5 competitors in a research report"), "research-data");
  assert.equal(detectFinderDomain("organize my weekend woodworking hobby notes"), "general");
});

test("getQuestionsForDomain asks website type for websites and output type for story-visual", () => {
  const webQuestions = getQuestionsForDomain("website", "build a website");
  assert.ok(webQuestions.some((q) => q.id === "siteType"));
  assert.ok(webQuestions.some((q) => q.id === "techStack"));
  assert.ok(webQuestions.some((q) => q.id === "targetTool"));

  const storyQuestions = getQuestionsForDomain("story-visual", "turn my story into a video");
  assert.ok(storyQuestions.some((q) => q.id === "visualOutput"));
  assert.ok(storyQuestions.some((q) => q.id === "visualStyle"));
  assert.ok(storyQuestions.some((q) => q.id === "visualMood"));
});

test("matchSkillsAndPrompts finds strong Skill + Prompt matches for website & story-visual", () => {
  const webMatch = matchSkillsAndPrompts({
    idea: "I want to build a SaaS landing page website with Tailwind CSS",
    domain: "website",
    answers: { siteType: "saas", techStack: "nextjs", visualStyle: "dark-modern" },
    limit: 5,
  });

  assert.equal(webMatch.detectedDomain.id, "website");
  assert.equal(webMatch.coverage, "strong");
  assert.ok(webMatch.skills.length >= 2);
  assert.ok(webMatch.prompts.length >= 2);
  assert.ok(webMatch.topSkillScore >= 46);
  assert.ok(webMatch.topPromptScore >= 46);
  assert.ok(webMatch.catalogStats.totalSkillsScanned > 1000);
  assert.ok(webMatch.catalogStats.totalPromptsScanned >= 400);

  const storyMatch = matchSkillsAndPrompts({
    idea: "Create a faceless YouTube Short video from a science story",
    domain: "story-visual",
    outputType: "video",
    answers: { visualOutput: "video", visualStyle: "explainer-motion" },
    limit: 5,
  });

  assert.equal(storyMatch.detectedDomain.id, "story-visual");
  assert.equal(storyMatch.coverage, "strong");
  assert.ok(storyMatch.skills.length >= 1);
  assert.ok(storyMatch.prompts.length >= 1);
});

test("matchSkillsAndPrompts flags gap honestly when no catalog item matches an obscure idea", () => {
  const obscure = matchSkillsAndPrompts({
    idea: "xylophone underwater basket weaving tournament bracket scoring rules",
    limit: 5,
  });

  assert.equal(obscure.coverage, "none");
  assert.equal(obscure.missing, "both");
  assert.equal(obscure.recommendGenerate, true);
});

test("buildInstantGeneratedPack builds a high-scoring SKILL.md and tailored prompt", () => {
  const pack = buildInstantGeneratedPack({
    idea: "Build a portfolio website for an architectural photographer",
    domain: "website",
    answers: {
      siteType: "portfolio",
      visualStyle: "minimal-clean",
      techStack: "nextjs",
      targetTool: "Claude Code",
      extraDetails: "Full-bleed masonry gallery with keyboard navigation",
    },
  });

  assert.equal(pack.sourceMode, "instant-blueprint");
  assert.ok(pack.skill.skillMd.startsWith("---\n"));
  assert.ok(pack.skill.quality.overallScore >= 70);
  assert.equal(pack.skill.safetyWarnings.length, 0);
  assert.match(pack.prompt.prompt, /Portfolio \/ Personal website/i);
  assert.match(pack.prompt.prompt, /masonry gallery/i);
});

test("AI prompt builder and JSON parser round-trip cleanly", () => {
  const req = {
    idea: "Create a cozy bakery brand story video",
    domain: "story-visual" as const,
    answers: { visualOutput: "video", visualMood: "warm-hopeful" },
  };
  const { systemPrompt, userPrompt } = buildFinderGenerateAIPrompts(req);
  assert.match(systemPrompt, /JSON schema/i);
  assert.match(userPrompt, /cozy bakery/i);

  const validRaw = `\`\`\`json
  {
    "rationale": "Tailored for warm brand storytelling videos.",
    "skill": {
      "name": "Artisan Story Director",
      "description": "Directs warm, sensory food brand video prompts.",
      "tags": ["video", "bakery", "storytelling"],
      "purpose": "Turn brand stories into consistent sensory video scenes.",
      "triggers": ["When creating short food brand videos"],
      "instructions": ["Maintain warm golden light and shallow depth of field."],
      "workflows": ["Draft consistency guide", "Write scene prompts"],
      "examples": ["Morning oven steam reveal"],
      "guidelines": ["Keep camera movement smooth"],
      "outputFormat": "Consistency guide plus numbered scene prompts."
    },
    "prompt": {
      "title": "Bakery Brand Video Prompt",
      "summary": "Sensory 30s bakery film prompt.",
      "prompt": "Direct a 30-second cozy bakery brand story video with warm morning light, flour drifting in slow motion, crisp crust close-ups, and gentle acoustic guitar.",
      "usageTip": "Paste into Gemini Veo scene by scene.",
      "variables": []
    }
  }
  \`\`\``;

  const parsed = parseFinderGeneratedAIOutput(validRaw, req);
  assert.ok(parsed);
  assert.equal(parsed.sourceMode, "ai");
  assert.equal(parsed.skill.name, "Artisan Story Director");
  assert.ok(parsed.skill.skillMd.includes("Artisan Story Director"));
  assert.equal(parseFinderGeneratedAIOutput("not json", req), null);
});
