import { z } from "zod";
import type {
  StoryboardRecommendation,
  StoryboardRequest,
  StoryboardResponse,
  StoryboardScene,
  VisualAIToolId,
  VisualAspectRatio,
  VisualMoodId,
  VisualStyleId,
  VisualToolMeta,
} from "../../types/storyboard.ts";

export const MAX_STORY_LENGTH = 2000;

export const VISUAL_AI_TOOLS: VisualToolMeta[] = [
  {
    id: "universal",
    label: "Any AI Tool (Works Everywhere)",
    shortLabel: "Any AI Tool",
    kind: "universal",
    hint: "Clean, plain-English prompts you can paste into any image or video AI.",
    bestFor: "Beginners & trying multiple tools",
    url: "",
    formattingRule:
      "Write natural, clear English sentences describing subject, action, setting, lighting, lens, and motion. Avoid tool-specific flags.",
  },
  {
    id: "veo",
    label: "Google Veo 3 (Video + Audio)",
    shortLabel: "Veo 3",
    kind: "video",
    hint: "Great for realistic cinematic videos with built-in sound and dialogue.",
    bestFor: "Realistic video clips with sound",
    url: "https://deepmind.google/models/veo/",
    formattingRule:
      "Describe subject, action, setting, ONE smooth camera move, lighting, and natural ambient audio/dialogue cues in clear film-director prose.",
  },
  {
    id: "sora",
    label: "OpenAI Sora (Video)",
    shortLabel: "Sora",
    kind: "video",
    hint: "Excels at imaginative stories, smooth physics, and wide cinematic worlds.",
    bestFor: "Creative storytelling & rich scenes",
    url: "https://sora.com",
    formattingRule:
      "Lead with shot framing and camera movement, describe continuous natural motion, texture, lighting, and atmosphere without keyword stuffing.",
  },
  {
    id: "runway",
    label: "Runway Gen-4 (Video)",
    shortLabel: "Runway Gen-4",
    kind: "video",
    hint: "Reliable for animating a still image into a controlled, smooth video shot.",
    bestFor: "Image-to-video & character consistency",
    url: "https://runwayml.com",
    formattingRule:
      "Keep motion prompts concise and physically clear: camera movement first, then subject motion, then subtle environmental motion.",
  },
  {
    id: "kling",
    label: "Kling AI (Video)",
    shortLabel: "Kling AI",
    kind: "video",
    hint: "Strong human motion, expressive close-ups, and vertical Shorts/Reels.",
    bestFor: "Human action & vertical Reels",
    url: "https://klingai.com",
    formattingRule:
      "Use vivid action verbs, clear facial expression/gesture details, camera framing, and stable lighting anchors.",
  },
  {
    id: "midjourney",
    label: "Midjourney v7 (Images)",
    shortLabel: "Midjourney",
    kind: "image",
    hint: "Rich artistic style, photography, and cinematic still frames.",
    bestFor: "Artistic stills & concept art",
    url: "https://www.midjourney.com",
    formattingRule:
      "Write dense, evocative visual phrasing (subject, medium, lighting, lens, color mood) and append clean `--ar <ratio> --v 7` flags at the end.",
  },
  {
    id: "flux",
    label: "FLUX / Ideogram (Images)",
    shortLabel: "FLUX / Ideogram",
    kind: "image",
    hint: "Sharp photorealism, clean design layouts, posters, and readable text.",
    bestFor: "Posters, logos & photoreal frames",
    url: "https://ideogram.ai",
    formattingRule:
      "Write descriptive natural language sentences with explicit layout, typography placement (if any), lighting, and surface textures.",
  },
  {
    id: "chatgpt-image",
    label: "ChatGPT Image (GPT Image)",
    shortLabel: "ChatGPT Image",
    kind: "image",
    hint: "Easy to use and great at following detailed everyday instructions.",
    bestFor: "Beginners, edits & product shots",
    url: "https://chatgpt.com",
    formattingRule:
      "Write clear, structured natural language instructions specifying composition, materials, lighting, background, and exact aspect ratio.",
  },
  {
    id: "gemini-imagen",
    label: "Google Gemini Imagen (Images)",
    shortLabel: "Gemini Imagen",
    kind: "image",
    hint: "Clean photorealistic imagery, natural lighting, and balanced scenes.",
    bestFor: "Clean photos & story keyframes",
    url: "https://gemini.google.com",
    formattingRule:
      "Describe the subject, environment, time of day, photographic lens, and calm composition using crisp descriptive English.",
  },
];

export const VISUAL_TOOL_BY_ID: Record<VisualAIToolId, VisualToolMeta> =
  Object.fromEntries(VISUAL_AI_TOOLS.map((t) => [t.id, t])) as Record<
    VisualAIToolId,
    VisualToolMeta
  >;

export const VISUAL_STYLES: Array<{
  id: VisualStyleId;
  label: string;
  descriptor: string;
}> = [
  {
    id: "cinematic",
    label: "Cinematic Movie",
    descriptor: "35mm anamorphic cinema look, natural film grain, grounded color grading",
  },
  {
    id: "photorealistic",
    label: "Real Photo",
    descriptor: "true-to-life documentary photography, natural textures, authentic optics",
  },
  {
    id: "3d-animated",
    label: "3D Animated Film",
    descriptor: "expressive stylized 3D animation look, soft global illumination, tactile shaders",
  },
  {
    id: "anime",
    label: "Anime / Illustrated",
    descriptor: "hand-crafted painterly anime film frames, expressive light shafts, rich linework",
  },
  {
    id: "editorial-studio",
    label: "Clean Product Studio",
    descriptor: "minimalist commercial studio photography, crisp softbox lighting, clean backdrop",
  },
  {
    id: "dark-tech",
    label: "Dark Modern Tech",
    descriptor: "obsidian matte surfaces, subtle rim lighting, sleek glass and brushed aluminum",
  },
];

export const VISUAL_ASPECT_RATIOS: Array<{
  id: VisualAspectRatio;
  label: string;
  useCase: string;
}> = [
  { id: "16:9", label: "16:9 Wide", useCase: "YouTube, websites, film" },
  { id: "9:16", label: "9:16 Vertical", useCase: "Reels, Shorts, TikTok" },
  { id: "1:1", label: "1:1 Square", useCase: "Posts, icons, covers" },
  { id: "4:5", label: "4:5 Portrait", useCase: "Instagram feed, posters" },
];

export const VISUAL_MOODS: Array<{
  id: VisualMoodId;
  label: string;
  descriptor: string;
}> = [
  {
    id: "golden-hour",
    label: "Golden Sunset",
    descriptor: "warm low-angle golden sunlight, long soft shadows, glowing rim light",
  },
  {
    id: "moody-night",
    label: "Moody Night",
    descriptor: "deep charcoal shadows, warm practical lamps, subtle rain reflections",
  },
  {
    id: "soft-studio",
    label: "Soft Daylight Studio",
    descriptor: "clean diffused softbox light, balanced neutral contrast, crisp edges",
  },
  {
    id: "cozy-warm",
    label: "Cozy & Warm",
    descriptor: "gentle amber indoor warmth, soft bokeh highlights, inviting calm mood",
  },
  {
    id: "dramatic",
    label: "Dramatic Contrast",
    descriptor: "strong chiaroscuro side lighting, sculpted highlights, deep atmospheric depth",
  },
  {
    id: "misty-morning",
    label: "Misty Morning",
    descriptor: "cool soft dawn haze, pale pastel sky, quiet ethereal morning stillness",
  },
];

export const STORY_EXAMPLES: Array<{
  label: string;
  story: string;
  outputType: "both" | "video" | "image";
  style: VisualStyleId;
  mood: VisualMoodId;
  aspectRatio: VisualAspectRatio;
}> = [
  {
    label: "Watchmaker at night",
    story:
      "An old watchmaker carefully repairs a glowing golden pocket watch inside his tiny wooden workshop while gentle rain taps against the window.",
    outputType: "both",
    style: "cinematic",
    mood: "moody-night",
    aspectRatio: "16:9",
  },
  {
    label: "Kyoto coffee cart",
    story:
      "A peaceful morning coffee cart opens on a quiet misty Kyoto street. Steam curls out of a ceramic cup as the first sunlight hits wet cobblestones.",
    outputType: "both",
    style: "photorealistic",
    mood: "misty-morning",
    aspectRatio: "9:16",
  },
  {
    label: "Glowing paper boat",
    story:
      "A tiny origami paper boat softly glowing amber floats down a calm futuristic canal surrounded by lanterns and quiet glass bridges.",
    outputType: "video",
    style: "3d-animated",
    mood: "golden-hour",
    aspectRatio: "9:16",
  },
  {
    label: "Headphone launch reveal",
    story:
      "Sleek matte-black wireless headphones slowly emerge from soft shadow onto dark stone with a thin warm amber edge light.",
    outputType: "both",
    style: "editorial-studio",
    mood: "dramatic",
    aspectRatio: "16:9",
  },
];

export const StoryboardRequestSchema = z.object({
  story: z
    .string()
    .trim()
    .min(10, "Please describe your story or idea in at least 10 characters.")
    .max(MAX_STORY_LENGTH, `Please keep your story under ${MAX_STORY_LENGTH} characters.`),
  outputType: z.enum(["both", "video", "image"]).default("both"),
  targetTool: z
    .enum([
      "universal",
      "veo",
      "sora",
      "runway",
      "kling",
      "midjourney",
      "flux",
      "chatgpt-image",
      "gemini-imagen",
    ])
    .default("universal"),
  style: z
    .enum([
      "cinematic",
      "photorealistic",
      "3d-animated",
      "anime",
      "editorial-studio",
      "dark-tech",
    ])
    .default("cinematic"),
  aspectRatio: z.enum(["16:9", "9:16", "1:1", "4:5"]).default("16:9"),
  mood: z
    .enum([
      "golden-hour",
      "moody-night",
      "soft-studio",
      "cozy-warm",
      "dramatic",
      "misty-morning",
    ])
    .default("moody-night"),
  sceneCount: z.number().int().min(1).max(6).default(4),
  characterNotes: z.string().trim().max(400).optional(),
  includeAudio: z.boolean().default(true),
  includeNegative: z.boolean().default(true),
});

export function getRecommendedTools(
  req: Pick<StoryboardRequest, "outputType" | "targetTool" | "includeAudio">
): StoryboardRecommendation[] {
  const recs: StoryboardRecommendation[] = [];

  if (req.outputType === "image" || req.outputType === "both") {
    const imgTool: VisualAIToolId =
      req.targetTool === "midjourney" ||
      req.targetTool === "flux" ||
      req.targetTool === "chatgpt-image" ||
      req.targetTool === "gemini-imagen"
        ? req.targetTool
        : "chatgpt-image";
    const meta = VISUAL_TOOL_BY_ID[imgTool];
    recs.push({
      toolId: imgTool,
      label: meta.shortLabel,
      role: "For Image Prompts",
      reason: meta.bestFor,
      url: meta.url,
    });
    if (imgTool !== "midjourney") {
      recs.push({
        toolId: "midjourney",
        label: VISUAL_TOOL_BY_ID.midjourney.shortLabel,
        role: "Alternative for Images",
        reason: VISUAL_TOOL_BY_ID.midjourney.bestFor,
        url: VISUAL_TOOL_BY_ID.midjourney.url,
      });
    }
  }

  if (req.outputType === "video" || req.outputType === "both") {
    const vidTool: VisualAIToolId =
      req.targetTool === "veo" ||
      req.targetTool === "sora" ||
      req.targetTool === "runway" ||
      req.targetTool === "kling"
        ? req.targetTool
        : req.includeAudio
          ? "veo"
          : "runway";
    const meta = VISUAL_TOOL_BY_ID[vidTool];
    recs.push({
      toolId: vidTool,
      label: meta.shortLabel,
      role: "For Video Prompts",
      reason: meta.bestFor,
      url: meta.url,
    });
    if (vidTool !== "runway") {
      recs.push({
        toolId: "runway",
        label: VISUAL_TOOL_BY_ID.runway.shortLabel,
        role: "Best for Image -> Video",
        reason: "Upload Scene's image first, then paste the video prompt.",
        url: VISUAL_TOOL_BY_ID.runway.url,
      });
    }
  }

  return recs.slice(0, 3);
}

const DEFAULT_NEGATIVE =
  "blurry faces, distorted hands, extra fingers, flickering geometry, morphing objects, harsh artificial glow, watermarks, logos, garbled text";

function formatImageForTool(
  basePrompt: string,
  targetTool: VisualAIToolId,
  aspectRatio: VisualAspectRatio
): string {
  const clean = basePrompt.trim();
  if (targetTool === "midjourney") {
    if (clean.includes("--ar")) return clean;
    return `${clean} --ar ${aspectRatio} --v 7`;
  }
  if (!clean.toLowerCase().includes(aspectRatio)) {
    return `${clean} Aspect ratio ${aspectRatio}.`;
  }
  return clean;
}

export function buildStoryboardAIPrompts(req: StoryboardRequest): {
  systemPrompt: string;
  userPrompt: string;
  maxTokens: number;
} {
  const toolMeta = VISUAL_TOOL_BY_ID[req.targetTool];
  const styleMeta = VISUAL_STYLES.find((s) => s.id === req.style) ?? VISUAL_STYLES[0];
  const moodMeta = VISUAL_MOODS.find((m) => m.id === req.mood) ?? VISUAL_MOODS[0];

  const systemPrompt = [
    "You are an expert film director, storyboard artist, and AI image/video prompt engineer.",
    "Transform the user's story or concept into clean, cohesive, copy-paste-ready visual prompts.",
    "",
    "Strict Output Contract:",
    "- Respond ONLY with valid JSON matching the exact schema below (no Markdown commentary outside JSON).",
    "- Keep visual identity, wardrobe, lighting mood, and palette consistent across EVERY scene via a shared `styleAnchor`.",
    `- Target tool formatting rule (${toolMeta.label}): ${toolMeta.formattingRule}`,
    "- Use clear, natural English that beginners can paste directly without editing jargon.",
    "- Every video prompt must use ONE smooth motivated camera movement per scene (avoid stacking conflicting moves).",
    "",
    "JSON Schema:",
    `{`,
    `  "title": "Short catchy project title (3-6 words)",`,
    `  "styleAnchor": "1-2 reusable sentences locking subject look, clothing, color palette, lens & lighting mood across every scene",`,
    `  "scenes": [`,
    `    {`,
    `      "sceneNumber": 1,`,
    `      "label": "Short scene label (e.g., Opening Establishing Shot)",`,
    `      "duration": "5s",`,
    `      "summary": "1 simple plain-English sentence explaining what happens in this scene",`,
    req.outputType !== "video"
      ? `      "imagePrompt": "Complete ready-to-paste still image prompt",`
      : "",
    req.outputType !== "image"
      ? `      "videoPrompt": "Complete ready-to-paste video generation prompt with camera motion, subject action, lighting, and consistency",`
      : "",
    `      "cameraNote": "Short framing & movement tip (e.g., Slow push-in dolly, 35mm lens)",`,
    req.includeAudio && req.outputType !== "image"
      ? `      "audioCue": "Ambient sound / subtle music suggestion",`
      : "",
    req.includeNegative
      ? `      "negativePrompt": "Short list of visual flaws to avoid"`
      : "",
    `    }`,
    `  ]`,
    `}`,
  ]
    .filter(Boolean)
    .join("\n");

  const userPrompt = [
    `<STORY_OR_CONCEPT>`,
    req.story,
    `</STORY_OR_CONCEPT>`,
    "",
    `Settings:`,
    `- Output needed: ${req.outputType === "both" ? "Both Image Prompts AND Video Prompts" : req.outputType === "video" ? "Video Prompts only" : "Image Prompts only"}`,
    `- Number of scenes: ${req.sceneCount}`,
    `- Target AI tool: ${toolMeta.label}`,
    `- Visual style: ${styleMeta.label} (${styleMeta.descriptor})`,
    `- Lighting & mood: ${moodMeta.label} (${moodMeta.descriptor})`,
    `- Aspect ratio / shape: ${req.aspectRatio}`,
    req.characterNotes ? `- Character / subject consistency notes: ${req.characterNotes}` : null,
    `- Include sound/music cues: ${req.includeAudio ? "Yes" : "No"}`,
    `- Include things to avoid (negative prompt): ${req.includeNegative ? "Yes" : "No"}`,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  return {
    systemPrompt,
    userPrompt,
    maxTokens: Math.min(3600, 1200 + req.sceneCount * 420),
  };
}

export function parseStoryboardAIOutput(
  rawText: string,
  req: StoryboardRequest
): Omit<StoryboardResponse, "sourceMode" | "provider" | "model"> {
  const trimmed = rawText.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : trimmed;
  const firstBrace = candidate.indexOf("{");
  const lastBrace = candidate.lastIndexOf("}");
  const jsonSlice =
    firstBrace !== -1 && lastBrace > firstBrace
      ? candidate.slice(firstBrace, lastBrace + 1)
      : candidate;

  const parsed = JSON.parse(jsonSlice) as {
    title?: unknown;
    styleAnchor?: unknown;
    scenes?: unknown;
  };

  if (!Array.isArray(parsed.scenes) || parsed.scenes.length === 0) {
    throw new Error("AI response did not include any scenes.");
  }

  const scenes: StoryboardScene[] = parsed.scenes
    .slice(0, 6)
    .map((item, idx) => {
      const obj = (item ?? {}) as Record<string, unknown>;
      const rawImage =
        typeof obj.imagePrompt === "string" && obj.imagePrompt.trim()
          ? formatImageForTool(obj.imagePrompt, req.targetTool, req.aspectRatio)
          : undefined;
      const rawVideo =
        typeof obj.videoPrompt === "string" && obj.videoPrompt.trim()
          ? obj.videoPrompt.trim()
          : undefined;

      return {
        sceneNumber: idx + 1,
        label:
          typeof obj.label === "string" && obj.label.trim()
            ? obj.label.trim().slice(0, 64)
            : `Scene ${idx + 1}`,
        duration:
          typeof obj.duration === "string" && obj.duration.trim()
            ? obj.duration.trim().slice(0, 12)
            : "5s",
        summary:
          typeof obj.summary === "string" && obj.summary.trim()
            ? obj.summary.trim().slice(0, 220)
            : "Visual beat from your story.",
        imagePrompt: req.outputType !== "video" ? rawImage : undefined,
        videoPrompt: req.outputType !== "image" ? rawVideo : undefined,
        cameraNote:
          typeof obj.cameraNote === "string" && obj.cameraNote.trim()
            ? obj.cameraNote.trim().slice(0, 140)
            : undefined,
        audioCue:
          req.includeAudio &&
          req.outputType !== "image" &&
          typeof obj.audioCue === "string" &&
          obj.audioCue.trim()
            ? obj.audioCue.trim().slice(0, 180)
            : undefined,
        negativePrompt: req.includeNegative
          ? typeof obj.negativePrompt === "string" && obj.negativePrompt.trim()
            ? obj.negativePrompt.trim().slice(0, 220)
            : DEFAULT_NEGATIVE
          : undefined,
      };
    });

  return {
    title:
      typeof parsed.title === "string" && parsed.title.trim()
        ? parsed.title.trim().slice(0, 72)
        : "Visual Storyboard",
    styleAnchor:
      typeof parsed.styleAnchor === "string" && parsed.styleAnchor.trim()
        ? parsed.styleAnchor.trim().slice(0, 320)
        : "Maintain consistent subject appearance, wardrobe, color mood, and lens style across all scenes.",
    recommendations: getRecommendedTools(req),
    scenes,
  };
}

const BEAT_TEMPLATES = [
  {
    label: "Opening Establishing Shot",
    duration: "5s",
    framing: "Wide establishing shot showing the full setting and atmosphere",
    camera: "Slow stabilized push-in dolly shot, 28mm wide lens",
    audio: "Soft room ambiance and gentle rising atmospheric tone",
  },
  {
    label: "Main Action Shot",
    duration: "5s",
    framing: "Medium tracking shot focused clearly on the main subject in action",
    camera: "Smooth lateral tracking shot, 50mm lens, shallow depth of field",
    audio: "Subtle realistic foley matching the movement",
  },
  {
    label: "Close-Up Detail Shot",
    duration: "4s",
    framing: "Intimate macro close-up highlighting texture, hands, or key object",
    camera: "Locked gentle drift with subtle focus rack, 85mm macro lens",
    audio: "Crisp foreground detail sound with soft warm undertone",
  },
  {
    label: "Emotional Reveal",
    duration: "5s",
    framing: "Atmospheric medium close-up capturing emotion and light shift",
    camera: "Gentle crane-up or slow orbit reveal, 35mm lens",
    audio: "Warm musical swell resolving softly into stillness",
  },
  {
    label: "Final Hero Shot",
    duration: "6s",
    framing: "Balanced wide closing composition with clean negative space",
    camera: "Slow pull-back retreat holding steady on the final frame",
    audio: "Quiet lingering ambient tail fading smoothly",
  },
  {
    label: "Bonus Transition Cut",
    duration: "4s",
    framing: "Poetic cut-away connecting the setting and final moment",
    camera: "Smooth handheld float, subtle natural parallax",
    audio: "Soft transitional breeze or subtle shimmer cue",
  },
];

/**
 * Deterministic structured blueprint (clearly labeled as "Instant Template" in UI —
 * never disguised as AI output) so users can still build clean prompts immediately
 * even before configuring a live AI API key.
 */
export function buildTemplateStoryboard(req: StoryboardRequest): StoryboardResponse {
  const styleMeta = VISUAL_STYLES.find((s) => s.id === req.style) ?? VISUAL_STYLES[0];
  const moodMeta = VISUAL_MOODS.find((m) => m.id === req.mood) ?? VISUAL_MOODS[0];
  const cleanStory = req.story.replace(/\s+/g, " ").trim();
  const shortTitle =
    cleanStory.split(/\s+/).slice(0, 5).join(" ").replace(/[.,!?;:]+$/, "") ||
    "Visual Story Concept";

  const characterBit = req.characterNotes?.trim()
    ? ` Subject consistency: ${req.characterNotes.trim()}.`
    : "";

  const styleAnchor = `${styleMeta.descriptor}, ${moodMeta.descriptor}.${characterBit} Keep consistent subject identity, clothing, textures, and color grading across every shot.`;

  const scenes: StoryboardScene[] = Array.from({ length: req.sceneCount }, (_, idx) => {
    const beat = BEAT_TEMPLATES[idx % BEAT_TEMPLATES.length];
    const imageBody = `${beat.framing} depicting: ${cleanStory}. Style: ${styleAnchor}`;
    const videoBody = [
      `${beat.duration} single-take shot (4K, 24fps).`,
      `${beat.framing} bringing this moment to life: ${cleanStory}.`,
      `Camera: ${beat.camera}.`,
      `Look & Lighting: ${styleAnchor}`,
      `Keep motion physically natural and consistent across every frame.`,
      req.includeAudio ? `Audio: ${beat.audio}.` : "",
    ]
      .filter(Boolean)
      .join(" ");

    return {
      sceneNumber: idx + 1,
      label: beat.label,
      duration: beat.duration,
      summary: `${beat.framing} for your story.`,
      imagePrompt:
        req.outputType !== "video"
          ? formatImageForTool(imageBody, req.targetTool, req.aspectRatio)
          : undefined,
      videoPrompt: req.outputType !== "image" ? videoBody : undefined,
      cameraNote: beat.camera,
      audioCue: req.includeAudio && req.outputType !== "image" ? beat.audio : undefined,
      negativePrompt: req.includeNegative ? DEFAULT_NEGATIVE : undefined,
    };
  });

  return {
    title: shortTitle,
    styleAnchor,
    recommendations: getRecommendedTools(req),
    scenes,
    sourceMode: "template",
  };
}
