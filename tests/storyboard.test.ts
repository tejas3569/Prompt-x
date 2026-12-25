import assert from "node:assert/strict";
import test from "node:test";
import {
  buildStoryboardAIPrompts,
  buildTemplateStoryboard,
  getRecommendedTools,
  IMAGE_AI_TOOLS,
  parseStoryboardAIOutput,
  StoryboardRequestSchema,
  VIDEO_AI_TOOLS,
} from "../src/lib/prompts/storyboard.ts";

test("StoryboardRequestSchema only allows dedicated image or video mode", () => {
  const okVideo = StoryboardRequestSchema.safeParse({
    story: "A tiny glowing paper boat drifts through a quiet lantern canal at dusk.",
    outputType: "video",
    targetTool: "veo",
  });
  assert.equal(okVideo.success, true);

  const okImage = StoryboardRequestSchema.safeParse({
    story: "A matte-black ceramic kettle on warm stone in morning sunlight.",
    outputType: "image",
    targetTool: "midjourney",
  });
  assert.equal(okImage.success, true);

  const rejectedBoth = StoryboardRequestSchema.safeParse({
    story: "A matte-black ceramic kettle on warm stone in morning sunlight.",
    outputType: "both",
  });
  assert.equal(rejectedBoth.success, false);
});

test("buildTemplateStoryboard applies separate image and video options with paste guides", () => {
  const imgSb = buildTemplateStoryboard(
    StoryboardRequestSchema.parse({
      story: "An old watchmaker inspects a golden pocket watch in the rain.",
      outputType: "image",
      targetTool: "midjourney",
      style: "cinematic",
      aspectRatio: "4:5",
      mood: "moody-night",
      sceneCount: 2,
      imageFraming: "portrait-85mm",
      includeAudio: false,
      includeNegative: true,
    })
  );

  assert.equal(imgSb.outputType, "image");
  assert.equal(imgSb.scenes.length, 2);
  assert.ok(imgSb.scenes[0].prompt.includes("--ar 4:5 --v 7"));
  assert.equal(imgSb.scenes[0].audioCue, undefined);
  assert.equal(imgSb.scenes[0].pasteIntoLabel, "Midjourney v7");
  assert.ok(imgSb.scenes[0].pasteStep.length > 10);

  const vidSb = buildTemplateStoryboard(
    StoryboardRequestSchema.parse({
      story: "A tiny glowing paper boat drifts down a futuristic canal at sunset.",
      outputType: "video",
      targetTool: "veo",
      style: "3d-animated",
      aspectRatio: "9:16",
      mood: "golden-hour",
      sceneCount: 3,
      cameraMotion: "push-in",
      clipDuration: "8s",
      includeAudio: true,
      includeNegative: true,
    })
  );

  assert.equal(vidSb.outputType, "video");
  assert.equal(vidSb.scenes.length, 3);
  assert.equal(vidSb.scenes[0].duration, "8s");
  assert.ok(vidSb.scenes[0].prompt.includes("push-in"));
  assert.ok(vidSb.scenes[0].audioCue);
  assert.equal(vidSb.scenes[0].pasteIntoLabel, "Veo 3");
});

test("buildStoryboardAIPrompts and parseStoryboardAIOutput parse fenced JSON cleanly", () => {
  const req = StoryboardRequestSchema.parse({
    story: "A peaceful Kyoto coffee cart opens in soft morning mist.",
    outputType: "video",
    targetTool: "runway",
    sceneCount: 2,
    clipDuration: "5s",
  });

  const built = buildStoryboardAIPrompts(req);
  assert.ok(built.systemPrompt.includes("Runway Gen-4"));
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
          "prompt": "Slow dolly-in toward the wooden coffee cart as warm steam rises.",
          "audioCue": "Gentle kettle hiss and quiet morning birds."
        }
      ]
    }
    \`\`\``,
    req
  );

  assert.equal(parsed.title, "Morning Coffee in Kyoto");
  assert.equal(parsed.scenes.length, 1);
  assert.equal(parsed.scenes[0].pasteIntoLabel, "Runway Gen-4");
  assert.ok(parsed.scenes[0].prompt.includes("dolly-in"));
  assert.ok(parsed.scenes[0].audioCue?.includes("kettle"));
});

test("dedicated image and video app lists are separate and recommendations stay scoped", () => {
  assert.ok(IMAGE_AI_TOOLS.every((t) => t.kind === "image"));
  assert.ok(VIDEO_AI_TOOLS.every((t) => t.kind === "video"));

  const imgRecs = getRecommendedTools({
    outputType: "image",
    targetTool: "midjourney",
  });
  assert.equal(imgRecs[0].toolId, "midjourney");
  assert.ok(imgRecs.every((r) => IMAGE_AI_TOOLS.some((t) => t.id === r.toolId)));

  const vidRecs = getRecommendedTools({
    outputType: "video",
    targetTool: "veo",
  });
  assert.equal(vidRecs[0].toolId, "veo");
  assert.ok(vidRecs.every((r) => VIDEO_AI_TOOLS.some((t) => t.id === r.toolId)));
});
