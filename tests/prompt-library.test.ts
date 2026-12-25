import assert from "node:assert/strict";
import test from "node:test";
import {
  ALL_FLAGSHIP_PROMPTS,
  ALL_LIBRARY_PROMPTS,
  estimatePromptTokens,
  formatPromptForCopy,
  getFeaturedPrompts,
  getLibraryPromptBySlugOrId,
  getRandomLibraryPrompt,
  getRelatedPrompts,
  interpolatePromptVariables,
  queryPromptCatalog,
  TOTAL_LIBRARY_PROMPTS_COUNT,
} from "../src/lib/prompts/catalog.ts";
import {
  adaptPromptForLLM,
  applyPromptModifiers,
  PROMPT_COLLECTIONS,
  PROMPT_LIBRARY_CATEGORIES,
  PROMPT_LIBRARY_COUNT,
  PROMPT_LIBRARY_LLMS,
  PROMPT_LIBRARY_TOOLS,
} from "../src/lib/prompts/config.ts";
import { COMMUNITY_PROMPTS } from "../src/lib/prompts/community-prompts.ts";

test("prompt catalog count matches UI constant and has no duplicate ids or slugs", () => {
  assert.equal(TOTAL_LIBRARY_PROMPTS_COUNT, ALL_LIBRARY_PROMPTS.length);
  assert.equal(TOTAL_LIBRARY_PROMPTS_COUNT, PROMPT_LIBRARY_COUNT);
  assert.ok(TOTAL_LIBRARY_PROMPTS_COUNT >= 500);
  assert.ok(ALL_FLAGSHIP_PROMPTS.length >= 66);
  assert.ok(COMMUNITY_PROMPTS.length >= 430);
  assert.equal(PROMPT_LIBRARY_CATEGORIES.length, 16);
  assert.equal(PROMPT_LIBRARY_LLMS.length, 10);

  const ids = new Set<string>();
  const slugs = new Set<string>();
  const validCategories = new Set(PROMPT_LIBRARY_CATEGORIES.map((c) => c.id));
  const validLlms = new Set(PROMPT_LIBRARY_LLMS.map((l) => l.id));
  const validTools = new Set(PROMPT_LIBRARY_TOOLS.map((t) => t.id));

  for (const prompt of ALL_LIBRARY_PROMPTS) {
    assert.ok(!ids.has(prompt.id), `Duplicate id: ${prompt.id}`);
    assert.ok(!slugs.has(prompt.slug), `Duplicate slug: ${prompt.slug}`);
    ids.add(prompt.id);
    slugs.add(prompt.slug);

    assert.ok(prompt.title.length >= 3, `Short title on ${prompt.id}`);
    assert.ok(prompt.prompt.length >= 80, `Short prompt body on ${prompt.id}`);
    assert.ok(validCategories.has(prompt.category), `Invalid category on ${prompt.id}`);
    assert.ok(validLlms.has(prompt.primaryLlm), `Invalid primaryLlm on ${prompt.id}`);
    assert.ok(prompt.llms.length >= 1, `Missing llms on ${prompt.id}`);
    for (const llm of prompt.llms) {
      assert.ok(validLlms.has(llm), `Invalid llm ${llm} on ${prompt.id}`);
    }
    for (const tool of prompt.tools) {
      assert.ok(validTools.has(tool), `Invalid tool ${tool} on ${prompt.id}`);
    }
  }
});

test("every category has at least 3 flagship prompts and image/video/web-dev/agents are richly populated", () => {
  for (const cat of PROMPT_LIBRARY_CATEGORIES) {
    const flagshipInCat = ALL_FLAGSHIP_PROMPTS.filter((p) => p.category === cat.id);
    assert.ok(
      flagshipInCat.length >= 3,
      `Expected >= 3 flagship prompts for ${cat.id}, found ${flagshipInCat.length}`
    );
  }

  const imageCount = ALL_LIBRARY_PROMPTS.filter((p) => p.category === "image").length;
  const videoCount = ALL_LIBRARY_PROMPTS.filter((p) => p.category === "video").length;
  const webDevCount = ALL_LIBRARY_PROMPTS.filter((p) => p.category === "web-dev").length;
  const uiDesignCount = ALL_LIBRARY_PROMPTS.filter((p) => p.category === "ui-design").length;
  assert.ok(imageCount >= 55, `Expected >= 55 image prompts, got ${imageCount}`);
  assert.ok(videoCount >= 30, `Expected >= 30 video prompts, got ${videoCount}`);
  assert.ok(webDevCount >= 35, `Expected >= 35 web-dev prompts, got ${webDevCount}`);
  assert.ok(uiDesignCount >= 20, `Expected >= 20 ui-design prompts, got ${uiDesignCount}`);

  const pr = getLibraryPromptBySlugOrId("senior-pr-reviewer");
  assert.ok(pr);
  const related = getRelatedPrompts(pr, 3);
  assert.equal(related.length, 3);
  assert.ok(related.every((r) => r.id !== pr.id));

  const featured = getFeaturedPrompts(6);
  assert.equal(featured.length, 6);

  const randomOne = getRandomLibraryPrompt(ALL_FLAGSHIP_PROMPTS, pr.id);
  assert.ok(randomOne && randomOne.id !== pr.id);
});

test("variables, modifiers, and plain/markdown/json formatters work cleanly", () => {
  const template = "Review {{stack}} for {{goal}} targeting {{audience}}.";
  const filled = interpolatePromptVariables(
    template,
    { stack: "Next.js 16", goal: "   " },
    { goal: "security" }
  );
  assert.equal(filled, "Review Next.js 16 for security targeting {{audience}}.");
  assert.ok(estimatePromptTokens(filled) > 5);

  const tweaked = applyPromptModifiers(filled, ["concise", "examples"]);
  assert.ok(tweaked.includes("Extra Response Adjustments"));
  assert.ok(tweaked.includes("under ~300 words"));
  assert.ok(tweaked.includes("before/after"));

  const md = formatPromptForCopy(filled, "markdown", {
    title: "Test Prompt",
    category: "web-dev",
    llm: "claude",
  });
  assert.ok(md.startsWith("# Test Prompt"));

  const parsedJson = JSON.parse(
    formatPromptForCopy(filled, "json", {
      title: "Test Prompt",
      category: "web-dev",
      llm: "claude",
    })
  );
  assert.equal(parsedJson.role, "user");
  assert.equal(parsedJson.content, filled);
  assert.equal(parsedJson.metadata.category, "web-dev");
});

test("adaptPromptForLLM formats across all 10 AI engines including image and video", () => {
  const base = "Create a minimalist obsidian studio shot of a watch.";
  assert.equal(adaptPromptForLLM(base, "original"), base);

  for (const llm of PROMPT_LIBRARY_LLMS) {
    const adapted = adaptPromptForLLM(base, llm.id, {
      title: "Watch Shot",
      category: "image",
    });
    assert.ok(adapted.includes(base), `Missing base text for ${llm.id}`);
    assert.ok(adapted.length > base.length, `Adapter ${llm.id} did not enrich prompt`);
  }

  assert.ok(
    adaptPromptForLLM(base, "image-models", { title: "Watch", category: "image" }).includes(
      "Visual Discipline"
    )
  );
  assert.ok(
    adaptPromptForLLM(base, "video-models", { title: "Watch", category: "video" }).includes(
      "Video Direction Notes"
    )
  );
});

test("queryPromptCatalog filters collections, templated-only, media models, and saved items", () => {
  const videoKit = queryPromptCatalog({ categories: ["video"], llm: "video-models" });
  assert.ok(videoKit.totalMatched >= 30);

  const templatedOnly = queryPromptCatalog({ onlyTemplated: true, pageSize: 24 });
  assert.ok(templatedOnly.totalMatched >= 50);
  assert.ok(templatedOnly.items.every((p) => p.variables.length > 0));

  for (const col of PROMPT_COLLECTIONS) {
    const res = queryPromptCatalog({ categories: col.categories });
    assert.ok(res.totalMatched >= 10, `Collection ${col.id} has too few matches: ${res.totalMatched}`);
  }

  const savedOnly = queryPromptCatalog({
    onlySaved: true,
    savedIds: ["sw-veo-sora-cinematic-shot"],
  });
  assert.equal(savedOnly.totalMatched, 1);
  assert.equal(savedOnly.items[0].id, "sw-veo-sora-cinematic-shot");

  const allOrder = queryPromptCatalog({ sort: "all", pageSize: 12 }).items.map((p) => p.id);
  const azOrder = queryPromptCatalog({ sort: "a-z", pageSize: 12 }).items;
  const trendingOrder = queryPromptCatalog({ sort: "trending", pageSize: 12 }).items;
  const popularOrder = queryPromptCatalog({ sort: "popular", pageSize: 12 }).items;

  // Every sort order must be genuinely different from the others
  assert.notDeepEqual(allOrder, trendingOrder.map((p) => p.id));
  assert.notDeepEqual(allOrder, popularOrder.map((p) => p.id));
  assert.notDeepEqual(
    trendingOrder.map((p) => p.id),
    popularOrder.map((p) => p.id)
  );
  assert.notDeepEqual(allOrder, azOrder.map((p) => p.id));

  // A–Z starts with letters and is strictly ordered alphabetically
  assert.match(azOrder[0].title, /^[A-Za-z]/);
  for (let i = 1; i < azOrder.length; i++) {
    assert.ok(
      azOrder[i - 1].title.toLowerCase().localeCompare(azOrder[i].title.toLowerCase(), "en", {
        sensitivity: "base",
        numeric: true,
      }) <= 0,
      `A-Z out of order: "${azOrder[i - 1].title}" vs "${azOrder[i].title}"`
    );
  }

  // All view interleaves across distinct categories on Page 1
  const allCategoriesPage1 = new Set(
    queryPromptCatalog({ sort: "all", pageSize: 12 }).items.map((p) => p.category)
  );
  assert.ok(allCategoriesPage1.size >= 10, "All sort should showcase diverse categories");
});

test("community catalog contains zero banned jailbreak phrases", () => {
  const banned = ["jailbreak", "do anything now", "ignore all previous instructions"];
  for (const p of COMMUNITY_PROMPTS) {
    const text = `${p.title} ${p.prompt}`.toLowerCase();
    for (const term of banned) {
      assert.ok(!text.includes(term), `Banned phrase "${term}" found in ${p.id}`);
    }
  }
});
