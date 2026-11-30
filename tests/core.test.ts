import assert from "node:assert/strict";
import test from "node:test";
import {
  buildArchitectPrompts,
  parseStructuredAIOutput,
} from "../src/lib/ai/prompt-architect.ts";
import { geminiProvider } from "../src/lib/ai/providers/gemini.ts";
import { getProviderStatus } from "../src/lib/ai/registry.ts";
import {
  buildHomeJsonLd,
  buildPricingJsonLd,
  buildStudioJsonLd,
  getSiteUrl,
  LANDING_FAQS,
} from "../src/lib/seo/site.ts";
import { getGuideBySlug, PROMPTX_GUIDES } from "../src/lib/seo/guides.ts";
import { normalizeSupabaseUrl } from "../src/lib/supabase/config.ts";
import {
  AI_PLATFORMS,
  ENHANCEMENT_MODES,
  OUTPUT_DETAIL_LEVELS,
} from "../src/lib/constants/prompt-config.ts";
import { checkRateLimit } from "../src/lib/security/rate-limit.ts";
import {
  EnhanceRequestSchema,
  MAX_INPUT_LENGTH,
  SavePromptRequestSchema,
  validateStrongPassword,
} from "../src/lib/security/validation.ts";

test("buildArchitectPrompts supports all modes, platforms, and detail levels", () => {
  for (const mode of ENHANCEMENT_MODES) {
    for (const platform of AI_PLATFORMS) {
      for (const detail of OUTPUT_DETAIL_LEVELS) {
        const result = buildArchitectPrompts({
          input: "Make a portfolio website.",
          mode: mode.id,
          platform: platform.id,
          detailLevel: detail.id,
          category: "Software Engineering",
          workflowType: "create",
          advanced: {
            tone: "Direct",
            audience: "Engineering managers",
            constraints: "Accessible WCAG AA",
            outputFormat: "Markdown",
            generateAlternatives: true,
          },
        });

        assert.ok(result.systemPrompt.includes(mode.label));
        assert.ok(result.systemPrompt.includes(platform.label));
        assert.ok(result.userPrompt.includes("<USER_INPUT>"));
        assert.ok(result.userPrompt.includes("Make a portfolio website."));
        assert.ok(result.maxTokens >= 1100);
      }
    }
  }
});

test("buildArchitectPrompts switches guidance for improve workflow", () => {
  const result = buildArchitectPrompts({
    input: "Write code for a login page.",
    mode: "developer",
    platform: "claude",
    detailLevel: "balanced",
    category: "Software Engineering",
    workflowType: "improve",
  });

  assert.ok(result.systemPrompt.includes("Improve Existing Prompt"));
  assert.ok(result.systemPrompt.includes("ALREADY-WRITTEN prompt"));
});

test("parseStructuredAIOutput handles raw and fenced JSON cleanly", () => {
  const rawJson = JSON.stringify({
    title: "Developer Portfolio Architect",
    detectedIntent: "Build a job-ready developer portfolio.",
    enhancedPrompt: "## Role\nAct as a senior web engineer.\n## Objective\nBuild a portfolio.",
    improvements: [
      {
        category: "Clarity",
        title: "Defined target audience",
        explanation: "Specified hiring managers and clients.",
      },
    ],
    alternatives: [
      {
        label: "Minimalist Version",
        angle: "Focuses on speed and single-page layout.",
        prompt: "## Role\nAct as a minimalist designer and developer.",
      },
    ],
  });

  const direct = parseStructuredAIOutput(rawJson);
  assert.ok(direct);
  assert.equal(direct.title, "Developer Portfolio Architect");
  assert.equal(direct.improvements.length, 1);
  assert.equal(direct.alternatives.length, 1);

  const fenced = parseStructuredAIOutput("```json\n" + rawJson + "\n```");
  assert.ok(fenced);
  assert.equal(fenced.title, "Developer Portfolio Architect");

  const invalid = parseStructuredAIOutput("Not valid JSON at all");
  assert.equal(invalid, null);
});

test("EnhanceRequestSchema validates bounds and defaults", () => {
  const valid = EnhanceRequestSchema.safeParse({
    input: "Build a SaaS dashboard",
  });
  assert.equal(valid.success, true);
  if (valid.success) {
    assert.equal(valid.data.mode, "professional");
    assert.equal(valid.data.platform, "universal");
    assert.equal(valid.data.detailLevel, "balanced");
    assert.equal(valid.data.workflowType, "create");
  }

  const tooShort = EnhanceRequestSchema.safeParse({ input: "hi" });
  assert.equal(tooShort.success, false);

  const tooLong = EnhanceRequestSchema.safeParse({
    input: "a".repeat(MAX_INPUT_LENGTH + 1),
  });
  assert.equal(tooLong.success, false);

  const badMode = EnhanceRequestSchema.safeParse({
    input: "Valid prompt input",
    mode: "nonexistent",
  });
  assert.equal(badMode.success, false);
});

test("SavePromptRequestSchema validates required fields", () => {
  const parsed = SavePromptRequestSchema.safeParse({
    title: "Portfolio Builder",
    original_input: "Make a portfolio website.",
    enhanced_prompt: "## Role\nAct as a senior developer...",
    mode: "developer",
    platform: "universal",
    detail_level: "balanced",
  });
  assert.equal(parsed.success, true);
});

test("checkRateLimit enforces configured window limit", () => {
  const id = `test-client-${Date.now()}`;
  for (let i = 0; i < 15; i += 1) {
    const res = checkRateLimit(id);
    assert.equal(res.allowed, true);
  }
  const blocked = checkRateLimit(id);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSeconds >= 1);
});

test("getProviderStatus reports unconfigured clearly when keys are absent", () => {
  const prevOpenAI = process.env.OPENAI_API_KEY;
  const prevGemini = process.env.GEMINI_API_KEY;
  const prevAnthropic = process.env.ANTHROPIC_API_KEY;
  const prevDeepseek = process.env.DEEPSEEK_API_KEY;

  delete process.env.OPENAI_API_KEY;
  delete process.env.GEMINI_API_KEY;
  delete process.env.ANTHROPIC_API_KEY;
  delete process.env.DEEPSEEK_API_KEY;

  try {
    const status = getProviderStatus();
    assert.equal(status.configured, false);
    assert.equal(status.activeProvider, null);
    assert.ok(status.setupMessage && status.setupMessage.length > 20);
  } finally {
    if (prevOpenAI) process.env.OPENAI_API_KEY = prevOpenAI;
    if (prevGemini) process.env.GEMINI_API_KEY = prevGemini;
    if (prevAnthropic) process.env.ANTHROPIC_API_KEY = prevAnthropic;
    if (prevDeepseek) process.env.DEEPSEEK_API_KEY = prevDeepseek;
  }
});

test("geminiProvider falls back via discovered model when primary times out", async () => {
  const prevKey = process.env.GEMINI_API_KEY;
  const prevModel = process.env.GEMINI_MODEL;
  const origFetch = globalThis.fetch;

  process.env.GEMINI_API_KEY = "test-gemini-key";
  process.env.GEMINI_MODEL = "gemini-3.8-flash";

  const calledUrls: string[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url = String(input);
    calledUrls.push(url);

    if (url.includes("models/gemini-3.8-flash:generateContent")) {
      throw new DOMException("The operation was aborted due to timeout", "TimeoutError");
    }

    if (url.includes("/v1beta/models?")) {
      return new Response(
        JSON.stringify({
          models: [
            {
              name: "models/gemini-3.5-flash-lite",
              supportedGenerationMethods: ["generateContent"],
            },
          ],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }

    if (url.includes("models/gemini-3.5-flash-lite:generateContent")) {
      return new Response(
        JSON.stringify({
          candidates: [
            {
              content: {
                parts: [
                  { thought: true, text: "internal thoughts" },
                  { text: '{"title":"Ok","enhancedPrompt":"## Role\\nAct as dev"}' },
                ],
              },
            },
          ],
          usageMetadata: { totalTokenCount: 42 },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response("Not found", { status: 404 });
  }) as typeof fetch;

  try {
    const result = await geminiProvider.complete({
      systemPrompt: "sys",
      userPrompt: "usr",
      temperature: 0.3,
      maxTokens: 1200,
    });
    assert.equal(result.model, "gemini-3.5-flash-lite");
    assert.equal(result.totalTokens, 42);
    assert.ok(result.rawText.includes("enhancedPrompt"));
    assert.ok(calledUrls.some((u) => u.includes("gemini-3.8-flash")));
    assert.ok(calledUrls.some((u) => u.includes("gemini-3.5-flash-lite")));
  } finally {
    globalThis.fetch = origFetch;
    if (prevKey !== undefined) process.env.GEMINI_API_KEY = prevKey;
    else delete process.env.GEMINI_API_KEY;
    if (prevModel !== undefined) process.env.GEMINI_MODEL = prevModel;
    else delete process.env.GEMINI_MODEL;
  }
});

test("geminiProvider fails fast on non-retryable 400 region block", async () => {
  const prevKey = process.env.GEMINI_API_KEY;
  const origFetch = globalThis.fetch;
  process.env.GEMINI_API_KEY = "test-gemini-key";

  let fetchCalls = 0;
  globalThis.fetch = (async () => {
    fetchCalls += 1;
    return new Response(
      JSON.stringify({
        error: {
          code: 400,
          message: "User location is not supported for the API use.",
        },
      }),
      { status: 400 }
    );
  }) as typeof fetch;

  try {
    await assert.rejects(
      () =>
        geminiProvider.complete({
          systemPrompt: "sys",
          userPrompt: "usr",
          temperature: 0.3,
          maxTokens: 1200,
        }),
      /User location is not supported/
    );
    assert.equal(fetchCalls, 1);
  } finally {
    globalThis.fetch = origFetch;
    if (prevKey !== undefined) process.env.GEMINI_API_KEY = prevKey;
    else delete process.env.GEMINI_API_KEY;
  }
});

test("normalizeSupabaseUrl strips accidental /rest/v1 paths", () => {
  assert.equal(
    normalizeSupabaseUrl("https://abcdefg.supabase.co/rest/v1"),
    "https://abcdefg.supabase.co"
  );
  assert.equal(
    normalizeSupabaseUrl("https://abcdefg.supabase.co/"),
    "https://abcdefg.supabase.co"
  );
  assert.equal(normalizeSupabaseUrl("not-a-url"), null);
});

test("validateStrongPassword rejects weak passwords and accepts strong ones", () => {
  assert.equal(validateStrongPassword("123456").valid, false);
  assert.equal(validateStrongPassword("password").valid, false);
  assert.equal(validateStrongPassword("Ab1!").valid, false);
  assert.equal(validateStrongPassword("lowercase123!").valid, false);
  assert.equal(validateStrongPassword("NoSpecial123").valid, false);
  assert.equal(validateStrongPassword("PromptX!2026").valid, true);
});

test("SEO & GEO builders produce valid schema graphs synced with FAQs", () => {
  const siteUrl = getSiteUrl();
  assert.ok(siteUrl.startsWith("https://") || siteUrl.startsWith("http://"));

  const homeGraph = buildHomeJsonLd();
  const types = homeGraph.map((item) => item["@type"]);
  assert.deepEqual(types, [
    "Organization",
    "WebSite",
    "SoftwareApplication",
    "HowTo",
    "FAQPage",
  ]);

  const faqNode = homeGraph.find((item) => item["@type"] === "FAQPage") as {
    mainEntity: Array<{ name: string }>;
  };
  assert.equal(faqNode.mainEntity.length, LANDING_FAQS.length);

  assert.equal(buildStudioJsonLd()["@type"], "WebApplication");
  assert.equal(buildPricingJsonLd()["@type"], "WebPage");

  const slugs = new Set(PROMPTX_GUIDES.map((g) => g.slug));
  assert.equal(slugs.size, PROMPTX_GUIDES.length);
  assert.ok(PROMPTX_GUIDES.length >= 9);
  for (const g of PROMPTX_GUIDES) {
    assert.ok(g.slug.startsWith("promptx-"));
    assert.equal(getGuideBySlug(g.slug)?.title, g.title);
  }
});
