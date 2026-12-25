import assert from "node:assert/strict";
import test from "node:test";
import {
  buildSceneTimeRanges,
  buildStoryboardAIPrompts,
  buildTemplateStoryboard,
  IMAGE_AI_TOOLS,
  IMAGE_STYLES,
  parseStoryboardAIOutput,
  StoryboardRequestSchema,
  VIDEO_AI_TOOLS,
  VIDEO_STYLES,
} from "../src/lib/prompts/storyboard.ts";

test("image and video styles and AI apps are cleanly separated (ChatGPT, Gemini, Claude, AGY)", () => {
  const imageIds = new Set(IMAGE_STYLES.map((s) => s.id));
  const videoIds = new Set(VIDEO_STYLES.map((s) => s.id));
  for (const id of imageIds) {
    assert.ok(!videoIds.has(id as never), `Style ${id} should not be duplicated`);
  }

  const imgApps = IMAGE_AI_TOOLS.map((t) => t.shortLabel);
  const vidApps = VIDEO_AI_TOOLS.map((t) => t.shortLabel);
  for (const expected of ["ChatGPT", "Gemini", "Claude", "AGY"]) {
    assert.ok(imgApps.includes(expected), `Missing ${expected} in Image AI apps`);
    assert.ok(vidApps.includes(expected), `Missing ${expected} in Video AI apps`);
  }
});

test("buildSceneTimeRanges splits minute-based videos evenly", () => {
  assert.deepEqual(buildSceneTimeRanges("2min", 4), [
    "0:00–0:30",
    "0:30–1:00",
    "1:00–1:30",
    "1:30–2:00",
  ]);
  assert.deepEqual(buildSceneTimeRanges("5min", 5), [
    "0:00–1:00",
    "1:00–2:00",
    "2:00–3:00",
    "3:00–4:00",
    "4:00–5:00",
  ]);
});

test("buildTemplateStoryboard formats Claude SVG, ChatGPT Image, Gemini Video & AGY cleanly", () => {
  const claudeImg = buildTemplateStoryboard(
    StoryboardRequestSchema.parse({
      story: "A clean geometric obsidian prism glowing softly with amber light.",
      outputType: "image",
      targetTool: "claude-image",
      style: "minimalist-brand",
      aspectRatio: "1:1",
      mood: "dramatic",
      sceneCount: 2,
      includeAudio: false,
      includeNegative: true,
    })
  );
  assert.ok(claudeImg.scenes[0].prompt.includes("SVG/HTML"));
  assert.equal(claudeImg.scenes[0].pasteIntoLabel, "Claude");
  assert.equal(claudeImg.scenes[0].audioCue, undefined);

  const agyVid = buildTemplateStoryboard(
    StoryboardRequestSchema.parse({
      story: "An explainer video on how AI prompt structure improves results.",
      outputType: "video",
      targetTool: "agy-video",
      style: "motion-graphics",
      aspectRatio: "16:9",
      mood: "soft-studio",
      videoDuration: "3min",
      sceneCount: 3,
      includeAudio: true,
      includeNegative: true,
    })
  );
  assert.equal(agyVid.totalDuration, "3 minutes (Short Film)");
  assert.equal(agyVid.scenes[0].duration, "0:00–1:00");
  assert.equal(agyVid.scenes[2].duration, "2:00–3:00");
  assert.equal(agyVid.scenes[0].pasteIntoLabel, "AGY");
});

test("buildStoryboardAIPrompts and parseStoryboardAIOutput preserve video timecodes", () => {
  const req = StoryboardRequestSchema.parse({
    story: "A peaceful morning walk through misty pine mountains.",
    outputType: "video",
    targetTool: "gemini-video",
    style: "documentary",
    videoDuration: "2min",
    sceneCount: 2,
  });

  const built = buildStoryboardAIPrompts(req);
  assert.ok(built.systemPrompt.includes("0:00–1:00, 1:00–2:00"));

  const parsed = parseStoryboardAIOutput(
    `\`\`\`json
    {
      "title": "Misty Pine Walk",
      "styleAnchor": "Cool dawn mist, handheld 35mm documentary feel.",
      "scenes": [
        { "sceneNumber": 1, "label": "Trailhead", "summary": "Walk begins.", "prompt": "Slow tracking shot along wet pine trail.", "audioCue": "Soft wind." },
        { "sceneNumber": 2, "label": "Summit", "summary": "View opens.", "prompt": "Gentle pull-back revealing valley.", "audioCue": "Quiet birds." }
      ]
    }
    \`\`\``,
    req
  );
  assert.equal(parsed.scenes[0].duration, "0:00–1:00");
  assert.equal(parsed.scenes[1].duration, "1:00–2:00");
  assert.equal(parsed.scenes[0].pasteIntoLabel, "Gemini");
});
