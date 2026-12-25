import assert from "node:assert/strict";
import test from "node:test";
import {
  ALL_LIBRARY_PROMPTS,
  estimatePromptTokens,
  getFeaturedPrompts,
  getLibraryPromptBySlugOrId,
  getRelatedPrompts,
  interpolatePromptVariables,
  queryPromptCatalog,
  TOTAL_LIBRARY_PROMPTS_COUNT,
} from "../src/lib/prompts/catalog.ts";
import {
  adaptPromptForLLM,
  PROMPT_LIBRARY_CATEGORIES,
  PROMPT_LIBRARY_COUNT,
  PROMPT_LIBRARY_LLMS,
  PROMPT_LIBRARY_TOOLS,
} from "../src/lib/prompts/config.ts";
import { FLAGSHIP_PROMPTS } from "../src/lib/prompts/flagship-prompts.ts";
import { COMMUNITY_PROMPTS } from "../src/lib/prompts/community-prompts.ts";

test("prompt catalog count matches UI constant and has no duplicate ids or slugs", () => {
  assert.equal(TOTAL_LIBRARY_PROMPTS_COUNT, ALL_LIBRARY_PROMPTS.length);
  assert.equal(TOTAL_LIBRARY_PROMPTS_COUNT, PROMPT_LIBRARY_COUNT);
  assert.equal(FLAGSHIP_PROMPTS.length, 36);
  assert.ok(COMMUNITY_PROMPTS.length >= 180);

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

test("every category has at least 3 flagship prompts and lookup works", () => {
  for (const cat of PROMPT_LIBRARY_CATEGORIES) {
    const flagshipInCat = FLAGSHIP_PROMPTS.filter((p) => p.category === cat.id);
    assert.equal(
      flagshipInCat.length,
      3,
      `Expected 3 flagship prompts for ${cat.id}, found ${flagshipInCat.length}`
    );
  }

  const pr = getLibraryPromptBySlugOrId("senior-pr-reviewer");
  assert.ok(pr);
  assert.equal(pr.category, "coding");
  const related = getRelatedPrompts(pr, 3);
  assert.equal(related.length, 3);
  assert.ok(related.every((r) => r.id !== pr.id));

  const featured = getFeaturedPrompts(6);
  assert.equal(featured.length, 6);
  assert.ok(featured.every((f) => f.isFeatured));
});

test("interpolatePromptVariables replaces user values and falls back cleanly", () => {
  const template = "Review {{stack}} for {{goal}} targeting {{audience}}.";
  const filled = interpolatePromptVariables(
    template,
    { stack: "Next.js 16", goal: "   " },
    { goal: "security" }
  );
  assert.equal(filled, "Review Next.js 16 for security targeting {{audience}}.");
  assert.ok(estimatePromptTokens(filled) > 5);
});

test("adaptPromptForLLM formats across every supported LLM target", () => {
  const base = "Audit this API endpoint for race conditions.";
  assert.equal(adaptPromptForLLM(base, "original"), base);

  for (const llm of PROMPT_LIBRARY_LLMS) {
    const adapted = adaptPromptForLLM(base, llm.id, {
      title: "API Audit",
      category: "coding",
    });
    assert.ok(adapted.includes(base), `Missing base text for ${llm.id}`);
    assert.ok(adapted.length > base.length, `Adapter ${llm.id} did not enrich prompt`);
  }

  assert.ok(adaptPromptForLLM(base, "claude", { title: "API Audit", category: "coding" }).includes("<instructions>"));
  assert.ok(adaptPromptForLLM(base, "deepseek", { title: "API Audit", category: "coding" }).includes("VERIFICATION"));
});

test("queryPromptCatalog filters by category, LLM, tool, source, saved, and search", () => {
  const all = queryPromptCatalog({ pageSize: 18 });
  assert.equal(all.totalCatalog, TOTAL_LIBRARY_PROMPTS_COUNT);
  assert.equal(all.items.length, 18);

  const claudeCoding = queryPromptCatalog({
    category: "coding",
    llm: "claude",
    source: "skillwick",
  });
  assert.equal(claudeCoding.totalMatched, 3);
  assert.ok(claudeCoding.items.every((p) => p.category === "coding" && p.llms.includes("claude")));

  const searched = queryPromptCatalog({ q: "postgres" });
  assert.ok(searched.totalMatched >= 1);

  const savedOnly = queryPromptCatalog({
    onlySaved: true,
    savedIds: ["sw-senior-pr-reviewer"],
  });
  assert.equal(savedOnly.totalMatched, 1);
  assert.equal(savedOnly.items[0].id, "sw-senior-pr-reviewer");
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
