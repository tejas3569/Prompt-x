import assert from "node:assert/strict";
import test from "node:test";
import {
  buildStoryboardAIPrompts,
  buildTemplateStoryboard,
  getRecommendedTools,
  parseStoryboardAIOutput,
  StoryboardRequestSchema,
  VISUAL_AI_TOOLS,
} from "../src/lib/prompts/storyboard.ts";

test("StoryboardRequestSchema validates bounds and defaults cleanly", () => {
  const ok = StoryboardRequestSchema.safeParse({
    story: "A tiny glowing paper boat drifts through a quiet lantern canal at dusk.",
  });
  assert.equal(ok.success, true);
  if (ok.success) {
    assert.equal(ok.data.outputType, "both");
    assert.equal(ok.data.sceneCount, 4);
    assert.equal(ok.data.includeAudio, true);
  }

  const tooShort = StoryboardRequestSchema.safeParse({ story: "hi" });
  assert.equal(tooShort.success, false);
});

test("buildTemplateStoryboard generates image and video prompts with Midjourney flags", () => {
  const req = StoryboardRequestSchema.parse({
    story: "An old watchmaker carefully repairs a golden pocket watch in the rain.",
    outputType: "both",
    targetTool: "midjourney",
    style: "cinematic",
    aspectRatio: "16:9",
    mood: "moody-night",
    sceneCount: 3,
    characterNotes: "Silver beard, wool vest, brass spectacles",
    includeAudio: true,
    includeNegative: true,
  });

  const sb = buildTemplateStoryboard(req);
  assert.equal(sb.sourceMode, "template");
  assert.equal(sb.scenes.length, 3);
  assert.ok(sb.styleAnchor.includes("Silver beard"));
  assert.ok(sb.recommendations.length >= 2);
  assert.ok(sb.scenes[0].imagePrompt?.includes("--ar 16:9 --v 7"));
  assert.ok(sb.scenes[0].videoPrompt?.includes("Audio:"));
  assert.ok(sb.scenes[0].negativePrompt);
});

test("buildStoryboardAIPrompts and parseStoryboardAIOutput handle fenced JSON cleanly", () => {
  const req = StoryboardRequestSchema.parse({
    story: "A peaceful Kyoto coffee cart opens in soft morning mist.",
    outputType: "video",
    targetTool: "veo",
    sceneCount: 2,
  });

  const built = buildStoryboardAIPrompts(req);
  assert.ok(built.systemPrompt.includes("Google Veo 3"));
  assert.ok(built.userPrompt.includes("<STORY_OR_CONCEPT>"));

  const parsed = parseStoryboardAIOutput(
    `\`\`\`json
    {
      "title": "Morning Coffee in Kyoto",
      "styleAnchor": "Soft misty dawn, warm ceramic tones, 35mm lens.",
      "scenes": [
        {
          "sceneNumber": 1,
          "label": "Mist Rising",
          "duration": "5s",
          "summary": "Steam lifts as the cart opens.",
          "videoPrompt": "Slow dolly-in toward the wooden coffee cart as warm steam rises.",
          "audioCue": "Gentle kettle hiss and quiet morning birds."
        }
      ]
    }
    \`\`\``,
    req
  );

  assert.equal(parsed.title, "Morning Coffee in Kyoto");
  assert.equal(parsed.scenes.length, 1);
  assert.equal(parsed.scenes[0].imagePrompt, undefined);
  assert.ok(parsed.scenes[0].videoPrompt?.includes("dolly-in"));
  assert.ok(parsed.scenes[0].audioCue?.includes("kettle"));
});

test("getRecommendedTools suggests matching apps for image, video, and both", () => {
  assert.ok(VISUAL_AI_TOOLS.length >= 9);
  const imgOnly = getRecommendedTools({
    outputType: "image",
    targetTool: "midjourney",
    includeAudio: true,
  });
  assert.equal(imgOnly[0].toolId, "midjourney");

  const vidOnly = getRecommendedTools({
    outputType: "video",
    targetTool: "universal",
    includeAudio: true,
  });
  assert.equal(vidOnly[0].toolId, "veo");
});
