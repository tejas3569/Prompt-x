import { z } from "zod";
import type {
  ImageFramingId,
  StoryboardRecommendation,
  StoryboardRequest,
  StoryboardResponse,
  StoryboardScene,
  VideoCameraMotionId,
  VideoClipDurationId,
  VisualAIToolId,
  VisualAspectRatio,
  VisualMoodId,
  VisualStyleId,
  VisualToolMeta,
} from "../../types/storyboard.ts";

export const MAX_STORY_LENGTH = 2000;

export const IMAGE_AI_TOOLS: VisualToolMeta[] = [
  {
    id: "midjourney",
    label: "Midjourney v7",
    shortLabel: "Midjourney v7",
    kind: "image",
    hint: "Rich cinematic art, photography, and stylized frames.",
    bestFor: "Artistic stills & film-grade frames",
    pasteStep: "Open Midjourney → paste directly into the prompt bar (size & version flags are already attached).",
    url: "https://www.midjourney.com",
    formattingRule:
      "Write vivid visual phrasing (subject, medium, lighting, lens, palette) and append `--ar <ratio> --v 7` at the end.",
  },
  {
    id: "chatgpt-image",
    label: "ChatGPT Image (GPT Image)",
    shortLabel: "ChatGPT Image",
    kind: "image",
    hint: "Best for beginners, clean everyday edits, and product shots.",
    bestFor: "Simple instructions & product photos",
    pasteStep: "Open ChatGPT → start a new chat → paste this prompt directly and press send.",
    url: "https://chatgpt.com",
    formattingRule:
      "Write clear natural English instructions specifying subject, materials, lighting, background, composition, and exact aspect ratio.",
  },
  {
    id: "flux",
    label: "FLUX / Ideogram",
    shortLabel: "FLUX / Ideogram",
    kind: "image",
    hint: "Sharp photorealism, clean posters, logos, and readable text.",
    bestFor: "Posters, logos & photoreal renders",
    pasteStep: "Open Ideogram or a FLUX app → select the matching aspect ratio → paste the prompt.",
    url: "https://ideogram.ai",
    formattingRule:
      "Use clean descriptive sentences detailing layout, textures, lighting, and negative space with zero flag syntax.",
  },
  {
    id: "gemini-imagen",
    label: "Google Gemini Imagen",
    shortLabel: "Gemini Imagen",
    kind: "image",
    hint: "Clean photorealistic imagery with natural lighting and balance.",
    bestFor: "Natural photos & story keyframes",
    pasteStep: "Open Gemini → ask it to create an image → paste this prompt directly.",
    url: "https://gemini.google.com",
    formattingRule:
      "Describe the scene, lighting, time of day, lens perspective, and calm composition in crisp natural English.",
  },
  {
    id: "universal-image",
    label: "Any Image AI (Works Everywhere)",
    shortLabel: "Any Image AI",
    kind: "image",
    hint: "Clean plain-English prompts compatible with every image generator.",
    bestFor: "Trying across multiple image apps",
    pasteStep: "Paste directly into any image generator (Midjourney, ChatGPT, Gemini, FLUX, Leonardo).",
    url: "",
    formattingRule:
      "Write clear, tool-agnostic natural English describing subject, setting, framing, lighting, texture, and mood.",
  },
];

export const VIDEO_AI_TOOLS: VisualToolMeta[] = [
  {
    id: "veo",
    label: "Google Veo 3 (Video + Audio)",
    shortLabel: "Veo 3",
    kind: "video",
    hint: "Realistic cinematic video clips with built-in ambient sound & dialogue.",
    bestFor: "Realistic clips with audio",
    pasteStep: "Open Google Flow / Gemini (Veo 3) → paste this prompt directly (sound cues are included).",
    url: "https://deepmind.google/models/veo/",
    formattingRule:
      "Write film-director prose covering framing, subject motion, setting, ONE smooth camera move, lighting, and ambient sound/dialogue cues.",
  },
  {
    id: "sora",
    label: "OpenAI Sora",
    shortLabel: "Sora",
    kind: "video",
    hint: "Imaginative storytelling, rich environments, and natural motion physics.",
    bestFor: "Rich storytelling & wide scenes",
    pasteStep: "Open Sora → pick the matching aspect ratio & duration → paste the prompt.",
    url: "https://sora.com",
    formattingRule:
      "Lead with camera framing and continuous motion, describing atmosphere, textures, and lighting smoothly without keyword stuffing.",
  },
  {
    id: "runway",
    label: "Runway Gen-4",
    shortLabel: "Runway Gen-4",
    kind: "video",
    hint: "Smooth, predictable camera control and image-to-video animation.",
    bestFor: "Controlled motion & image-to-video",
    pasteStep: "Open Runway → choose Text-to-Video (or upload a still frame first) → paste the motion prompt.",
    url: "https://runwayml.com",
    formattingRule:
      "Keep motion physically clear and concise: camera move first, main subject action second, subtle background motion third.",
  },
  {
    id: "kling",
    label: "Kling AI",
    shortLabel: "Kling AI",
    kind: "video",
    hint: "Strong human movement, expressive faces, and vertical Reels/Shorts.",
    bestFor: "Human motion & vertical Shorts",
    pasteStep: "Open Kling AI → select matching aspect ratio & length → paste the prompt.",
    url: "https://klingai.com",
    formattingRule:
      "Use vivid action verbs, clear facial expression/gesture cues, camera framing, and stable lighting anchors.",
  },
  {
    id: "pika",
    label: "Pika / Luma Dream Machine",
    shortLabel: "Pika / Luma",
    kind: "video",
    hint: "Fast creative shots, atmospheric loops, and social media clips.",
    bestFor: "Fast creative & stylized clips",
    pasteStep: "Open Pika or Luma → pick aspect ratio → paste the prompt.",
    url: "https://pika.art",
    formattingRule:
      "Focus tightly on one clear visual beat, smooth motion, atmospheric lighting, and crisp subject clarity.",
  },
  {
    id: "universal-video",
    label: "Any Video AI (Works Everywhere)",
    shortLabel: "Any Video AI",
    kind: "video",
    hint: "Plain-English video direction that works across every video generator.",
    bestFor: "Testing across multiple video apps",
    pasteStep: "Paste directly into Veo, Sora, Runway, Kling, Pika, or Luma.",
    url: "",
    formattingRule:
      "Write clear natural English covering shot type, single smooth camera movement, subject action, lighting, and consistency.",
  },
];

export const VISUAL_AI_TOOLS: VisualToolMeta[] = [
  ...IMAGE_AI_TOOLS,
  ...VIDEO_AI_TOOLS,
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

export const IMAGE_FRAMING_OPTIONS: Array<{
  id: ImageFramingId;
  label: string;
  descriptor: string;
}> = [
  { id: "auto", label: "Auto (Best per scene)", descriptor: "varied balanced framing" },
  { id: "portrait-85mm", label: "Close-Up Portrait (85mm)", descriptor: "85mm prime portrait framing, creamy shallow depth of field" },
  { id: "wide-24mm", label: "Wide Scene (24mm)", descriptor: "24mm wide establishing composition with rich environment context" },
  { id: "macro", label: "Macro Detail", descriptor: "ultra-sharp macro close-up highlighting material micro-textures" },
  { id: "flat-lay", label: "Top-Down Flat Lay", descriptor: "clean overhead 90-degree flat-lay composition" },
  { id: "medium-editorial", label: "Editorial Medium Shot", descriptor: "50mm balanced editorial medium framing with clean negative space" },
];

export const VIDEO_CAMERA_MOTIONS: Array<{
  id: VideoCameraMotionId;
  label: string;
  descriptor: string;
}> = [
  { id: "auto", label: "Auto (Best per scene)", descriptor: "smooth motivated single camera move per shot" },
  { id: "push-in", label: "Slow Push-In", descriptor: "slow stabilized push-in dolly shot toward the subject" },
  { id: "tracking", label: "Smooth Tracking / Pan", descriptor: "smooth lateral tracking gimbal shot following the action" },
  { id: "orbit", label: "Orbit Around Subject", descriptor: "gentle slow arc orbit camera circling the focal subject" },
  { id: "static", label: "Locked Tripod (Static)", descriptor: "steady locked-off tripod frame letting subject and light move naturally" },
  { id: "drone-pullback", label: "Drone Pull-Back Reveal", descriptor: "smooth elevated aerial pull-back revealing the wider scene" },
];

export const VIDEO_CLIP_DURATIONS: Array<{
  id: VideoClipDurationId;
  label: string;
}> = [
  { id: "4s", label: "4s (Snappy)" },
  { id: "5s", label: "5s (Standard)" },
  { id: "8s", label: "8s (Cinematic)" },
  { id: "10s", label: "10s (Extended)" },
];

export const IMAGE_STORY_EXAMPLES: Array<{
  label: string;
  story: string;
  style: VisualStyleId;
  mood: VisualMoodId;
  aspectRatio: VisualAspectRatio;
}> = [
  {
    label: "Watchmaker portrait",
    story:
      "An elderly watchmaker inspecting a glowing golden mechanical watch inside a quiet wooden workshop as soft rain beads on the window.",
    style: "cinematic",
    mood: "moody-night",
    aspectRatio: "4:5",
  },
  {
    label: "Headphone product shot",
    story:
      "Sleek matte-black wireless headphones resting on dark honed basalt stone with a crisp warm amber rim light.",
    style: "editorial-studio",
    mood: "dramatic",
    aspectRatio: "16:9",
  },
  {
    label: "Cozy Kyoto cafe",
    story:
      "A tiny minimalist wooden coffee shop glowing softly on a misty Kyoto street at sunrise, ceramic mug steaming on the counter.",
    style: "photorealistic",
    mood: "misty-morning",
    aspectRatio: "1:1",
  },
];

export const VIDEO_STORY_EXAMPLES: Array<{
  label: string;
  story: string;
  style: VisualStyleId;
  mood: VisualMoodId;
  aspectRatio: VisualAspectRatio;
}> = [
  {
    label: "Paper boat journey",
    story:
      "A tiny origami paper boat softly glowing amber drifts along a calm futuristic canal lined with warm lanterns and glass bridges.",
    style: "3d-animated",
    mood: "golden-hour",
    aspectRatio: "9:16",
  },
  {
    label: "Morning espresso pour",
    story:
      "Rich golden espresso pours slowly into a clear glass mug on a warm oak counter while morning dust motes drift through a sunlit window.",
    style: "photorealistic",
    mood: "cozy-warm",
    aspectRatio: "9:16",
  },
  {
    label: "Product launch reveal",
    story:
      "A sleek matte-black laptop opens slowly in a dark studio as soft amber light sweeps across the brushed aluminum edge.",
    style: "dark-tech",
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
  outputType: z.enum(["image", "video"]).default("video"),
  targetTool: z
    .enum([
      "universal-image",
      "midjourney",
      "flux",
      "chatgpt-image",
      "gemini-imagen",
      "universal-video",
      "veo",
      "sora",
      "runway",
      "kling",
      "pika",
    ])
    .default("veo"),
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
  sceneCount: z.number().int().min(1).max(6).default(3),
  imageFraming: z
    .enum(["auto", "portrait-85mm", "wide-24mm", "macro", "flat-lay", "medium-editorial"])
    .optional(),
  cameraMotion: z
    .enum(["auto", "push-in", "tracking", "orbit", "static", "drone-pullback"])
    .optional(),
  clipDuration: z.enum(["4s", "5s", "8s", "10s"]).optional(),
  characterNotes: z.string().trim().max(400).optional(),
  includeAudio: z.boolean().default(true),
  includeNegative: z.boolean().default(true),
});

export function getRecommendedTools(
  req: Pick<StoryboardRequest, "outputType" | "targetTool">
): StoryboardRecommendation[] {
  const pool = req.outputType === "image" ? IMAGE_AI_TOOLS : VIDEO_AI_TOOLS;
  const primary = VISUAL_TOOL_BY_ID[req.targetTool];
  const ordered: VisualToolMeta[] = [];

  if (primary && primary.kind === req.outputType) {
    ordered.push(primary);
  }
  for (const candidate of pool) {
    if (
      !ordered.some((t) => t.id === candidate.id) &&
      !candidate.id.startsWith("universal-")
    ) {
      ordered.push(candidate);
    }
    if (ordered.length >= 3) break;
  }

  return ordered.map((meta, idx) => ({
    toolId: meta.id,
    label: meta.shortLabel,
    role: idx === 0 ? "Primary pick" : "Also works great",
    reason: meta.bestFor,
    pasteStep: meta.pasteStep,
    url: meta.url,
  }));
}

const DEFAULT_IMAGE_NEGATIVE =
  "blurry subject, distorted hands, extra fingers, plastic over-processed skin, harsh neon glow, watermarks, logos, garbled text";
const DEFAULT_VIDEO_NEGATIVE =
  "flickering geometry, morphing faces, unnatural motion jumps, extra limbs, camera jitter, watermarks, logos, garbled on-screen text";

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
  const framingMeta = IMAGE_FRAMING_OPTIONS.find(
    (f) => f.id === (req.imageFraming ?? "auto")
  );
  const motionMeta = VIDEO_CAMERA_MOTIONS.find(
    (m) => m.id === (req.cameraMotion ?? "auto")
  );
  const isImage = req.outputType === "image";

  const systemPrompt = [
    isImage
      ? "You are a senior creative director and AI image prompt engineer."
      : "You are an expert film director, storyboard artist, and AI video prompt engineer.",
    `Transform the user's story or concept into ${req.sceneCount} cohesive, ready-to-paste ${isImage ? "IMAGE" : "VIDEO"} prompts specifically formatted for ${toolMeta.label}.`,
    "",
    "Strict Output Contract:",
    "- Respond ONLY with valid JSON matching the exact schema below (zero Markdown outside JSON).",
    "- Keep subject identity, wardrobe, lighting mood, and color palette consistent across EVERY prompt via a shared `styleAnchor`.",
    `- Formatting rule for ${toolMeta.label}: ${toolMeta.formattingRule}`,
    isImage
      ? "- Focus strictly on crisp still-image photography/illustration details (no camera motion or audio cues)."
      : "- Every video prompt must use ONE smooth motivated camera movement per scene (avoid stacking conflicting moves).",
    "",
    "JSON Schema:",
    `{`,
    `  "title": "Short project title (3-6 words)",`,
    `  "styleAnchor": "1-2 reusable sentences locking subject look, clothing, color palette, and lighting across every shot",`,
    `  "scenes": [`,
    `    {`,
    `      "sceneNumber": 1,`,
    `      "label": "Short label (e.g., Opening Shot)",`,
    `      "duration": "${isImage ? "Still" : req.clipDuration ?? "5s"}",`,
    `      "summary": "1 simple plain-English sentence explaining what this frame/clip shows",`,
    `      "prompt": "Complete ready-to-paste ${isImage ? "image" : "video"} prompt formatted for ${toolMeta.shortLabel}",`,
    `      "cameraNote": "Short framing or lens tip",`,
    !isImage && req.includeAudio
      ? `      "audioCue": "Ambient sound / subtle music cue",`
      : "",
    req.includeNegative
      ? `      "negativePrompt": "Short list of flaws to avoid"`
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
    `- Mode: ${isImage ? "Still Image Prompts ONLY" : "Video Generation Prompts ONLY"}`,
    `- Count: ${req.sceneCount} ${isImage ? "images" : "video scenes"}`,
    `- Target AI App: ${toolMeta.label}`,
    `- Visual Style: ${styleMeta.label} (${styleMeta.descriptor})`,
    `- Lighting & Mood: ${moodMeta.label} (${moodMeta.descriptor})`,
    `- Aspect Ratio: ${req.aspectRatio}`,
    isImage && framingMeta
      ? `- Framing / Lens Preference: ${framingMeta.label} (${framingMeta.descriptor})`
      : null,
    !isImage && motionMeta
      ? `- Camera Movement Preference: ${motionMeta.label} (${motionMeta.descriptor})`
      : null,
    !isImage ? `- Clip Length: ${req.clipDuration ?? "5s"}` : null,
    req.characterNotes ? `- Subject Consistency Notes: ${req.characterNotes}` : null,
    !isImage ? `- Include Sound / Audio Cues: ${req.includeAudio ? "Yes" : "No"}` : null,
    `- Include Avoid / Negative Prompt: ${req.includeNegative ? "Yes" : "No"}`,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  return {
    systemPrompt,
    userPrompt,
    maxTokens: Math.min(3400, 1000 + req.sceneCount * 380),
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

  const toolMeta = VISUAL_TOOL_BY_ID[req.targetTool];
  const isImage = req.outputType === "image";
  const defaultNeg = isImage ? DEFAULT_IMAGE_NEGATIVE : DEFAULT_VIDEO_NEGATIVE;

  const scenes: StoryboardScene[] = parsed.scenes.slice(0, 6).map((item, idx) => {
    const obj = (item ?? {}) as Record<string, unknown>;
    const rawPrompt =
      typeof obj.prompt === "string" && obj.prompt.trim()
        ? obj.prompt.trim()
        : typeof obj.imagePrompt === "string" && obj.imagePrompt.trim()
          ? obj.imagePrompt.trim()
          : typeof obj.videoPrompt === "string" && obj.videoPrompt.trim()
            ? obj.videoPrompt.trim()
            : "";

    const finalPrompt = isImage
      ? formatImageForTool(rawPrompt, req.targetTool, req.aspectRatio)
      : rawPrompt;

    return {
      sceneNumber: idx + 1,
      label:
        typeof obj.label === "string" && obj.label.trim()
          ? obj.label.trim().slice(0, 64)
          : `${isImage ? "Image" : "Scene"} ${idx + 1}`,
      duration: isImage
        ? req.aspectRatio
        : typeof obj.duration === "string" && obj.duration.trim()
          ? obj.duration.trim().slice(0, 12)
          : req.clipDuration ?? "5s",
      summary:
        typeof obj.summary === "string" && obj.summary.trim()
          ? obj.summary.trim().slice(0, 220)
          : "Visual moment from your concept.",
      prompt: finalPrompt,
      pasteIntoLabel: toolMeta.shortLabel,
      pasteStep: toolMeta.pasteStep,
      cameraNote:
        typeof obj.cameraNote === "string" && obj.cameraNote.trim()
          ? obj.cameraNote.trim().slice(0, 140)
          : undefined,
      audioCue:
        !isImage &&
        req.includeAudio &&
        typeof obj.audioCue === "string" &&
        obj.audioCue.trim()
          ? obj.audioCue.trim().slice(0, 180)
          : undefined,
      negativePrompt: req.includeNegative
        ? typeof obj.negativePrompt === "string" && obj.negativePrompt.trim()
          ? obj.negativePrompt.trim().slice(0, 220)
          : defaultNeg
        : undefined,
    };
  });

  return {
    title:
      typeof parsed.title === "string" && parsed.title.trim()
        ? parsed.title.trim().slice(0, 72)
        : isImage
          ? "Image Prompt Set"
          : "Video Storyboard",
    outputType: req.outputType,
    targetTool: req.targetTool,
    styleAnchor:
      typeof parsed.styleAnchor === "string" && parsed.styleAnchor.trim()
        ? parsed.styleAnchor.trim().slice(0, 320)
        : "Maintain consistent subject look, wardrobe, color palette, and lighting mood across every shot.",
    recommendations: getRecommendedTools(req),
    scenes,
  };
}

const IMAGE_SHOT_BEATS = [
  {
    label: "Hero Frame",
    framing: "Balanced hero composition highlighting the main subject clearly",
    summary: "Main standout image capturing your core concept.",
  },
  {
    label: "Wide Environment",
    framing: "Wide establishing shot showing the full setting and atmosphere",
    summary: "Pulls back to reveal the world and mood around your subject.",
  },
  {
    label: "Close-Up Detail",
    framing: "Intimate macro close-up focusing on texture, materials, and fine detail",
    summary: "Focuses tightly on the richest details and textures.",
  },
  {
    label: "Alternate Angle",
    framing: "Low editorial three-quarter angle with strong depth and clean negative space",
    summary: "Fresh dramatic angle with space for headlines or overlays.",
  },
];

const VIDEO_SHOT_BEATS = [
  {
    label: "Opening Shot",
    framing: "Wide establishing shot introducing the world and atmosphere",
    camera: "Slow stabilized push-in dolly shot, 28mm wide lens",
    audio: "Gentle room ambiance and soft atmospheric rise",
  },
  {
    label: "Main Action",
    framing: "Medium shot centered on the primary subject in smooth motion",
    camera: "Smooth lateral gimbal tracking shot, 50mm lens",
    audio: "Natural realistic foley matching the movement",
  },
  {
    label: "Detail Close-Up",
    framing: "Macro close-up capturing subtle texture, hands, or key focal detail",
    camera: "Subtle locked drift with gentle focus rack, 85mm lens",
    audio: "Crisp foreground detail sound with quiet undertone",
  },
  {
    label: "Emotional Reveal",
    framing: "Atmospheric medium close-up showing a light shift or expression",
    camera: "Gentle slow orbit arc around the subject, 35mm lens",
    audio: "Warm subtle musical swell resolving calmly",
  },
  {
    label: "Closing Hero Shot",
    framing: "Balanced closing wide frame leaving clean breathing room",
    camera: "Smooth aerial/crane pull-back holding steady on the final frame",
    audio: "Quiet ambient fade-out",
  },
];

/**
 * Deterministic instant template blueprint (transparently labeled "Instant Template"
 * in the UI — never disguised as AI output).
 */
export function buildTemplateStoryboard(req: StoryboardRequest): StoryboardResponse {
  const toolMeta = VISUAL_TOOL_BY_ID[req.targetTool];
  const styleMeta = VISUAL_STYLES.find((s) => s.id === req.style) ?? VISUAL_STYLES[0];
  const moodMeta = VISUAL_MOODS.find((m) => m.id === req.mood) ?? VISUAL_MOODS[0];
  const framingMeta = IMAGE_FRAMING_OPTIONS.find(
    (f) => f.id === (req.imageFraming ?? "auto")
  );
  const motionMeta = VIDEO_CAMERA_MOTIONS.find(
    (m) => m.id === (req.cameraMotion ?? "auto")
  );
  const isImage = req.outputType === "image";

  const cleanStory = req.story.replace(/\s+/g, " ").trim();
  const shortTitle =
    cleanStory.split(/\s+/).slice(0, 5).join(" ").replace(/[.,!?;:]+$/, "") ||
    (isImage ? "Image Prompt Set" : "Video Storyboard");

  const characterBit = req.characterNotes?.trim()
    ? ` Subject consistency: ${req.characterNotes.trim()}.`
    : "";

  const styleAnchor = `${styleMeta.descriptor}, ${moodMeta.descriptor}.${characterBit} Keep consistent subject identity, materials, and color grading across every shot.`;

  const scenes: StoryboardScene[] = Array.from({ length: req.sceneCount }, (_, idx) => {
    if (isImage) {
      const beat = IMAGE_SHOT_BEATS[idx % IMAGE_SHOT_BEATS.length];
      const framingClause =
        req.imageFraming && req.imageFraming !== "auto" && framingMeta
          ? framingMeta.descriptor
          : beat.framing;
      const body = `${framingClause} depicting: ${cleanStory}. ${styleAnchor}`;

      return {
        sceneNumber: idx + 1,
        label: beat.label,
        duration: req.aspectRatio,
        summary: beat.summary,
        prompt: formatImageForTool(body, req.targetTool, req.aspectRatio),
        pasteIntoLabel: toolMeta.shortLabel,
        pasteStep: toolMeta.pasteStep,
        cameraNote: framingMeta && req.imageFraming !== "auto" ? framingMeta.label : beat.label,
        negativePrompt: req.includeNegative ? DEFAULT_IMAGE_NEGATIVE : undefined,
      };
    }

    const beat = VIDEO_SHOT_BEATS[idx % VIDEO_SHOT_BEATS.length];
    const clipLen = req.clipDuration ?? "5s";
    const cameraClause =
      req.cameraMotion && req.cameraMotion !== "auto" && motionMeta
        ? motionMeta.descriptor
        : beat.camera;

    const body = [
      `${clipLen} single-take shot (4K, 24fps, ${req.aspectRatio}).`,
      `${beat.framing} showing: ${cleanStory}.`,
      `Camera: ${cameraClause}.`,
      `Look & Lighting: ${styleAnchor}`,
      `Smooth realistic motion physics with zero sudden jumps.`,
      req.includeAudio ? `Audio: ${beat.audio}.` : "",
    ]
      .filter(Boolean)
      .join(" ");

    return {
      sceneNumber: idx + 1,
      label: beat.label,
      duration: clipLen,
      summary: `${beat.framing} for your video.`,
      prompt: body,
      pasteIntoLabel: toolMeta.shortLabel,
      pasteStep: toolMeta.pasteStep,
      cameraNote: cameraClause,
      audioCue: req.includeAudio ? beat.audio : undefined,
      negativePrompt: req.includeNegative ? DEFAULT_VIDEO_NEGATIVE : undefined,
    };
  });

  return {
    title: shortTitle,
    outputType: req.outputType,
    targetTool: req.targetTool,
    styleAnchor,
    recommendations: getRecommendedTools(req),
    scenes,
    sourceMode: "template",
  };
}
