import { z } from "zod";
import type {
  ImageFramingId,
  ImageStyleId,
  StoryboardRecommendation,
  StoryboardRequest,
  StoryboardResponse,
  StoryboardScene,
  VideoCameraMotionId,
  VideoDurationId,
  VideoStyleId,
  VisualAIToolId,
  VisualAspectRatio,
  VisualMoodId,
  VisualStyleId,
  VisualToolMeta,
} from "../../types/storyboard.ts";

export const MAX_STORY_LENGTH = 2000;

export const IMAGE_AI_TOOLS: VisualToolMeta[] = [
  {
    id: "chatgpt-image",
    label: "ChatGPT (GPT Image)",
    shortLabel: "ChatGPT",
    kind: "image",
    hint: "Generate photoreal images, product shots, posters & edits easily.",
    bestFor: "All-round image generation & editing",
    pasteStep: "Open ChatGPT → start a new chat → paste this prompt directly and send.",
    url: "https://chatgpt.com",
    formattingRule:
      "Write clear, natural English specifying subject, materials, framing, lighting, background, mood, and exact aspect ratio.",
  },
  {
    id: "gemini-image",
    label: "Gemini (Imagen)",
    shortLabel: "Gemini",
    kind: "image",
    hint: "Clean photorealistic imagery, natural lighting & balanced scenes.",
    bestFor: "Clean photos & story keyframes",
    pasteStep: "Open Gemini → ask it to generate an image → paste this prompt directly.",
    url: "https://gemini.google.com",
    formattingRule:
      "Describe the scene, lighting, time of day, lens perspective, and clean composition in crisp descriptive English.",
  },
  {
    id: "claude-image",
    label: "Claude (SVG / Visual Spec)",
    shortLabel: "Claude",
    kind: "image",
    hint: "Builds crisp SVG artwork, HTML/Canvas visuals, diagrams & art briefs.",
    bestFor: "Vector graphics, diagrams & UI visuals",
    pasteStep: "Open Claude → paste this prompt → Claude renders an interactive SVG/HTML visual artifact.",
    url: "https://claude.ai",
    formattingRule:
      "Frame the prompt as a clean creative/SVG artifact brief specifying geometry, layered depth, color palette, composition, and exact aspect ratio.",
  },
  {
    id: "agy-image",
    label: "AGY (Antigravity)",
    shortLabel: "AGY",
    kind: "image",
    hint: "Generates image assets directly inside your project workspace.",
    bestFor: "Project assets, hero art & mockups",
    pasteStep: "Open AGY (Antigravity) → paste this prompt and ask it to generate & save the image asset.",
    url: "",
    formattingRule:
      "Write a crisp, complete image-generation brief specifying subject, style, framing, exact palette, lighting, and clean negative constraints.",
  },
  {
    id: "universal-image",
    label: "Any AI Tool",
    shortLabel: "Any AI",
    kind: "image",
    hint: "Plain-English prompt that works in ChatGPT, Gemini, Claude, or AGY.",
    bestFor: "Trying the same prompt across apps",
    pasteStep: "Paste directly into ChatGPT, Gemini, Claude, AGY, or any other image AI.",
    url: "",
    formattingRule:
      "Write clear, tool-agnostic natural English describing subject, setting, framing, lighting, texture, and mood.",
  },
];

export const VIDEO_AI_TOOLS: VisualToolMeta[] = [
  {
    id: "gemini-video",
    label: "Gemini (Veo)",
    shortLabel: "Gemini",
    kind: "video",
    hint: "Realistic video scenes with lighting, motion & built-in audio cues.",
    bestFor: "Realistic video clips with sound",
    pasteStep: "Open Gemini (Veo) → paste each scene prompt in order to build your full video.",
    url: "https://gemini.google.com",
    formattingRule:
      "Write clear film-director prose per scene: framing, subject action, ONE smooth camera move, lighting, continuity, and ambient sound/voiceover cues.",
  },
  {
    id: "chatgpt-video",
    label: "ChatGPT (Sora)",
    shortLabel: "ChatGPT",
    kind: "video",
    hint: "Creative storytelling scenes, smooth physics & rich environments.",
    bestFor: "Creative video storytelling & scenes",
    pasteStep: "Open ChatGPT / Sora → choose matching aspect ratio → paste each scene prompt.",
    url: "https://chatgpt.com",
    formattingRule:
      "Lead with shot framing and continuous natural motion, describing atmosphere, textures, and lighting smoothly without keyword stuffing.",
  },
  {
    id: "claude-video",
    label: "Claude (Video Script / Motion)",
    shortLabel: "Claude",
    kind: "video",
    hint: "Produces complete scripts, shotlists, voiceover & coded animation scenes.",
    bestFor: "Full video scripts, storyboards & coded motion",
    pasteStep: "Open Claude → paste this prompt to generate the full scene breakdown, script, or motion code.",
    url: "https://claude.ai",
    formattingRule:
      "Include exact timecode range, spoken narration/dialogue, visual action, camera move, on-screen text, and pacing notes clearly.",
  },
  {
    id: "agy-video",
    label: "AGY (Antigravity)",
    shortLabel: "AGY",
    kind: "video",
    hint: "Builds full narrated Shorts, 3D explainer scenes & motion videos in code.",
    bestFor: "Automated videos, Shorts & coded explainers",
    pasteStep: "Open AGY (Antigravity) → paste this prompt so it builds and renders your video scenes.",
    url: "",
    formattingRule:
      "Structure with exact scene timecodes, visual staging, camera trajectory, lighting, captions/narration cues, and smooth transitions.",
  },
  {
    id: "universal-video",
    label: "Any AI Tool",
    shortLabel: "Any AI",
    kind: "video",
    hint: "Clean plain-English video prompts for Gemini, ChatGPT, Claude, or AGY.",
    bestFor: "Using across multiple AI apps",
    pasteStep: "Paste directly into Gemini, ChatGPT, Claude, AGY, or any video AI.",
    url: "",
    formattingRule:
      "Write clear natural English covering scene timecode, framing, smooth camera motion, subject action, lighting, and consistency.",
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

// Dedicated IMAGE styles (photography, art & design — NO movie/animation video styles!)
export const IMAGE_STYLES: Array<{
  id: ImageStyleId;
  label: string;
  descriptor: string;
}> = [
  {
    id: "realistic-photo",
    label: "Realistic Photo",
    descriptor: "true-to-life high-resolution photography, natural textures, authentic camera optics",
  },
  {
    id: "product-studio",
    label: "Product / Studio Shot",
    descriptor: "clean commercial studio photography, crisp softbox lighting, minimal uncluttered backdrop",
  },
  {
    id: "3d-render",
    label: "3D Render / Isometric",
    descriptor: "polished 3D matte clay and frosted glass render, soft global illumination, subtle ambient occlusion",
  },
  {
    id: "digital-illustration",
    label: "Digital Illustration",
    descriptor: "refined editorial digital illustration, crisp shapes, cohesive harmonious color palette",
  },
  {
    id: "minimalist-brand",
    label: "Minimalist / Brand Design",
    descriptor: "clean graphic art direction, balanced negative space, disciplined modern palette",
  },
  {
    id: "dark-modern-tech",
    label: "Dark Modern Tech",
    descriptor: "deep obsidian surfaces, subtle warm rim highlights, brushed aluminum and glass textures",
  },
  {
    id: "film-photo-35mm",
    label: "35mm Film Photography",
    descriptor: "analog 35mm film photograph look, soft organic grain, natural rich dynamic range",
  },
  {
    id: "painting-art",
    label: "Painting / Fine Art",
    descriptor: "expressive painterly fine art illustration, visible soft brushwork, gallery-grade lighting",
  },
];

// Dedicated VIDEO styles (filmmaking, animation & motion!)
export const VIDEO_STYLES: Array<{
  id: VideoStyleId;
  label: string;
  descriptor: string;
}> = [
  {
    id: "cinematic-live",
    label: "Cinematic Live-Action",
    descriptor: "anamorphic cinema filmmaking look, natural film grain, grounded color grading, realistic motion",
  },
  {
    id: "documentary",
    label: "Realistic Documentary",
    descriptor: "authentic handheld documentary cinematography, natural available light, real-world pacing",
  },
  {
    id: "3d-animation",
    label: "3D Animation",
    descriptor: "smooth stylized 3D animated film look, expressive lighting, fluid character motion",
  },
  {
    id: "2d-anime",
    label: "2D Anime / Illustrated",
    descriptor: "hand-crafted painterly anime filmmaking, expressive light shafts, crisp dynamic cuts",
  },
  {
    id: "motion-graphics",
    label: "Motion Graphics / Explainer",
    descriptor: "clean modern kinetic typography, crisp UI transitions, smooth 60fps explanatory visuals",
  },
  {
    id: "commercial-ad",
    label: "Commercial / Product Ad",
    descriptor: "sleek high-polish product launch film, slow hero reveals, crisp studio rim lighting",
  },
];

export const VISUAL_ASPECT_RATIOS: Array<{
  id: VisualAspectRatio;
  label: string;
  useCase: string;
}> = [
  { id: "16:9", label: "16:9 Wide", useCase: "YouTube, websites, film" },
  { id: "9:16", label: "9:16 Vertical", useCase: "Reels, Shorts, TikTok" },
  { id: "1:1", label: "1:1 Square", useCase: "Posts, covers, icons" },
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
    descriptor: "deep charcoal shadows, warm practical lamps, subtle night reflections",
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
    descriptor: "strong directional side lighting, sculpted highlights, deep atmospheric depth",
  },
  {
    id: "misty-morning",
    label: "Misty Morning",
    descriptor: "cool soft dawn haze, pale sky glow, quiet morning stillness",
  },
];

export const IMAGE_FRAMING_OPTIONS: Array<{
  id: ImageFramingId;
  label: string;
  descriptor: string;
}> = [
  { id: "auto", label: "Auto (Best per image)", descriptor: "balanced varied framing" },
  { id: "portrait-85mm", label: "Close-Up Portrait (85mm)", descriptor: "85mm portrait lens, shallow depth of field" },
  { id: "wide-24mm", label: "Wide Scene (24mm)", descriptor: "24mm wide establishing frame with rich environment" },
  { id: "macro", label: "Macro Detail", descriptor: "ultra-sharp macro close-up showing surface textures" },
  { id: "flat-lay", label: "Top-Down Flat Lay", descriptor: "clean overhead 90-degree flat-lay composition" },
  { id: "medium-editorial", label: "Editorial Medium Shot", descriptor: "50mm balanced medium shot with clean negative space" },
];

export const VIDEO_CAMERA_MOTIONS: Array<{
  id: VideoCameraMotionId;
  label: string;
  descriptor: string;
}> = [
  { id: "auto", label: "Auto (Best per scene)", descriptor: "smooth motivated single camera move per shot" },
  { id: "push-in", label: "Slow Push-In", descriptor: "slow stabilized push-in dolly toward the subject" },
  { id: "tracking", label: "Smooth Tracking / Pan", descriptor: "smooth lateral tracking gimbal shot following the action" },
  { id: "orbit", label: "Orbit Around Subject", descriptor: "gentle slow orbit camera circling the subject" },
  { id: "static", label: "Locked Tripod (Static)", descriptor: "steady locked-off frame with natural subject movement" },
  { id: "drone-pullback", label: "Drone Pull-Back Reveal", descriptor: "smooth aerial pull-back revealing the wider scene" },
];

// Full video durations in minutes (and 30s Reel/Short)
export const VIDEO_DURATIONS: Array<{
  id: VideoDurationId;
  label: string;
  totalSeconds: number;
}> = [
  { id: "30s", label: "30 sec (Reel / Short)", totalSeconds: 30 },
  { id: "1min", label: "1 minute (Short / Ad)", totalSeconds: 60 },
  { id: "2min", label: "2 minutes (Explainer / Story)", totalSeconds: 120 },
  { id: "3min", label: "3 minutes (Short Film)", totalSeconds: 180 },
  { id: "5min", label: "5 minutes (Full Video)", totalSeconds: 300 },
  { id: "10min", label: "10 minutes (YouTube Deep Dive)", totalSeconds: 600 },
];

export function formatSecondsAsTimestamp(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

export function buildSceneTimeRanges(
  durationId: VideoDurationId,
  sceneCount: number
): string[] {
  const meta =
    VIDEO_DURATIONS.find((d) => d.id === durationId) ?? VIDEO_DURATIONS[2];
  const total = meta.totalSeconds;
  const count = Math.max(1, sceneCount);
  const step = total / count;
  return Array.from({ length: count }, (_, idx) => {
    const start = Math.round(idx * step);
    const end = idx === count - 1 ? total : Math.round((idx + 1) * step);
    return `${formatSecondsAsTimestamp(start)}–${formatSecondsAsTimestamp(end)}`;
  });
}

export const IMAGE_STORY_EXAMPLES: Array<{
  label: string;
  story: string;
  style: ImageStyleId;
  mood: VisualMoodId;
  aspectRatio: VisualAspectRatio;
}> = [
  {
    label: "Watchmaker portrait",
    story:
      "An elderly watchmaker inspecting a glowing golden mechanical watch inside a quiet wooden workshop as soft rain beads on the window.",
    style: "film-photo-35mm",
    mood: "moody-night",
    aspectRatio: "4:5",
  },
  {
    label: "Headphone product shot",
    story:
      "Sleek matte-black wireless headphones resting on dark honed basalt stone with a crisp warm amber rim light.",
    style: "product-studio",
    mood: "dramatic",
    aspectRatio: "16:9",
  },
  {
    label: "Cozy Kyoto cafe",
    story:
      "A tiny minimalist wooden coffee shop glowing softly on a misty Kyoto street at sunrise, ceramic mug steaming on the counter.",
    style: "realistic-photo",
    mood: "misty-morning",
    aspectRatio: "1:1",
  },
];

export const VIDEO_STORY_EXAMPLES: Array<{
  label: string;
  story: string;
  style: VideoStyleId;
  mood: VisualMoodId;
  aspectRatio: VisualAspectRatio;
  videoDuration: VideoDurationId;
}> = [
  {
    label: "Paper boat story",
    story:
      "A tiny origami paper boat softly glowing amber drifts along a calm futuristic canal lined with warm lanterns and glass bridges.",
    style: "3d-animation",
    mood: "golden-hour",
    aspectRatio: "9:16",
    videoDuration: "1min",
  },
  {
    label: "How AI works explainer",
    story:
      "A clear visual explainer video showing how a simple rough question becomes a structured AI prompt that gives far better answers.",
    style: "motion-graphics",
    mood: "soft-studio",
    aspectRatio: "16:9",
    videoDuration: "2min",
  },
  {
    label: "Product launch film",
    story:
      "A sleek matte-black laptop opens slowly in a dark studio as soft amber light sweeps across the brushed aluminum edge.",
    style: "commercial-ad",
    mood: "dramatic",
    aspectRatio: "16:9",
    videoDuration: "1min",
  },
];

const ALL_STYLE_IDS = [
  "realistic-photo",
  "product-studio",
  "3d-render",
  "digital-illustration",
  "minimalist-brand",
  "dark-modern-tech",
  "film-photo-35mm",
  "painting-art",
  "cinematic-live",
  "documentary",
  "3d-animation",
  "2d-anime",
  "motion-graphics",
  "commercial-ad",
] as const;

export const StoryboardRequestSchema = z.object({
  story: z
    .string()
    .trim()
    .min(10, "Please describe your story or idea in at least 10 characters.")
    .max(MAX_STORY_LENGTH, `Please keep your story under ${MAX_STORY_LENGTH} characters.`),
  outputType: z.enum(["image", "video"]).default("video"),
  targetTool: z
    .enum([
      "chatgpt-image",
      "gemini-image",
      "claude-image",
      "agy-image",
      "universal-image",
      "gemini-video",
      "chatgpt-video",
      "claude-video",
      "agy-video",
      "universal-video",
    ])
    .default("gemini-video"),
  style: z.enum(ALL_STYLE_IDS).default("cinematic-live"),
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
  imageFraming: z
    .enum(["auto", "portrait-85mm", "wide-24mm", "macro", "flat-lay", "medium-editorial"])
    .optional(),
  cameraMotion: z
    .enum(["auto", "push-in", "tracking", "orbit", "static", "drone-pullback"])
    .optional(),
  videoDuration: z.enum(["30s", "1min", "2min", "3min", "5min", "10min"]).optional(),
  characterNotes: z.string().trim().max(400).optional(),
  includeAudio: z.boolean().default(true),
  includeNegative: z.boolean().default(true),
});

function lookupStyle(styleId: VisualStyleId, outputType: "image" | "video") {
  if (outputType === "image") {
    return (
      IMAGE_STYLES.find((s) => s.id === styleId) ?? IMAGE_STYLES[0]
    );
  }
  return (
    VIDEO_STYLES.find((s) => s.id === styleId) ?? VIDEO_STYLES[0]
  );
}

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
    if (ordered.length >= 4) break;
  }

  return ordered.map((meta, idx) => ({
    toolId: meta.id,
    label: meta.shortLabel,
    role: idx === 0 ? "Selected app" : "Also works",
    reason: meta.bestFor,
    pasteStep: meta.pasteStep,
    url: meta.url,
  }));
}

const DEFAULT_IMAGE_NEGATIVE =
  "blurry subject, distorted hands, extra fingers, plastic over-processed textures, harsh neon glow, watermarks, logos, garbled text";
const DEFAULT_VIDEO_NEGATIVE =
  "flickering geometry, morphing faces, unnatural motion jumps, extra limbs, camera jitter, watermarks, logos, garbled on-screen text";

function ensureAspectRatio(prompt: string, aspectRatio: VisualAspectRatio): string {
  const clean = prompt.trim();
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
  const styleMeta = lookupStyle(req.style, req.outputType);
  const moodMeta = VISUAL_MOODS.find((m) => m.id === req.mood) ?? VISUAL_MOODS[0];
  const framingMeta = IMAGE_FRAMING_OPTIONS.find(
    (f) => f.id === (req.imageFraming ?? "auto")
  );
  const motionMeta = VIDEO_CAMERA_MOTIONS.find(
    (m) => m.id === (req.cameraMotion ?? "auto")
  );
  const isImage = req.outputType === "image";
  const durId = req.videoDuration ?? "2min";
  const durMeta = VIDEO_DURATIONS.find((d) => d.id === durId) ?? VIDEO_DURATIONS[2];
  const timeRanges = !isImage ? buildSceneTimeRanges(durId, req.sceneCount) : [];

  const systemPrompt = [
    isImage
      ? "You are a principal art director, cinematographer, and precision AI image prompt engineer."
      : "You are an acclaimed film director, cinematographer, and precision AI video prompt engineer.",
    `Transform the user's story or concept into ${req.sceneCount} cohesive, gallery-grade, ready-to-paste ${isImage ? "IMAGE" : "VIDEO"} prompts specifically engineered for ${toolMeta.label}.`,
    "",
    "Strict Frontier Quality Contract:",
    "- Respond ONLY with valid JSON matching the exact schema below (no Markdown outside JSON).",
    "- ZERO BUZZWORD SOUP: NEVER write empty filler like '8k, masterpiece, ultra-detailed, trending on ArtStation, award-winning'. Instead describe CONCRETE physical light sources, shadow falloff, lens focal length / depth of field, surface textures, material grain, color palette temperatures, and spatial composition.",
    "- CONTINUITY LOCK: Define a crisp `styleAnchor` locking subject identity/age/wardrobe, key material palette, lens family, color grading, and lighting ratio so EVERY prompt belongs to the exact same visual world.",
    `- Formatting rule for ${toolMeta.label}: ${toolMeta.formattingRule}`,
    isImage
      ? "- Still-image precision ONLY: specify foreground/midground/background layering, framing rule (rule of thirds / center symmetry / leading lines), exact subject pose & micro-expression, lighting direction, and color separation. NO video motion or audio cues."
      : `- Full video length is ${durMeta.label}. Use these exact scene timecodes in order: ${timeRanges.join(", ")}. Inside each video prompt, choreograph explicit temporal beats (Opening frame -> Primary subject action & smooth camera movement -> Settling end frame) with grounded physics and natural motion pacing.`,
    "",
    "JSON Schema:",
    `{`,
    `  "title": "Short project title (3-6 words)",`,
    `  "styleAnchor": "1-2 reusable sentences locking look, clothing, color palette, and lighting across every prompt",`,
    `  "scenes": [`,
    `    {`,
    `      "sceneNumber": 1,`,
    `      "label": "Short label (e.g., Opening Hook / Hero Frame)",`,
    `      "duration": "${isImage ? req.aspectRatio : timeRanges[0] ?? "0:00–0:30"}",`,
    `      "summary": "1 simple plain-English sentence explaining what this frame/scene shows",`,
    `      "prompt": "Complete ready-to-paste ${isImage ? "image" : "video"} prompt formatted for ${toolMeta.shortLabel}",`,
    `      "cameraNote": "Short framing or movement tip",`,
    !isImage && req.includeAudio
      ? `      "audioCue": "Voiceover / music / ambient sound idea",`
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
    `- Mode: ${isImage ? "Still Image Prompts ONLY" : "Video Prompts ONLY"}`,
    `- Count: ${req.sceneCount} ${isImage ? "images" : "video scenes"}`,
    `- Target AI App: ${toolMeta.label}`,
    `- Visual Style: ${styleMeta.label} (${styleMeta.descriptor})`,
    `- Lighting & Mood: ${moodMeta.label} (${moodMeta.descriptor})`,
    `- Aspect Ratio: ${req.aspectRatio}`,
    isImage && framingMeta
      ? `- Framing / Lens: ${framingMeta.label} (${framingMeta.descriptor})`
      : null,
    !isImage ? `- Total Video Length: ${durMeta.label}` : null,
    !isImage && timeRanges.length > 0
      ? `- Scene Timecodes: ${timeRanges.join(", ")}`
      : null,
    !isImage && motionMeta
      ? `- Camera Movement: ${motionMeta.label} (${motionMeta.descriptor})`
      : null,
    req.characterNotes ? `- Subject Consistency Notes: ${req.characterNotes}` : null,
    !isImage ? `- Include Sound / Voiceover Cues: ${req.includeAudio ? "Yes" : "No"}` : null,
    `- Include Avoid / Negative List: ${req.includeNegative ? "Yes" : "No"}`,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  return {
    systemPrompt,
    userPrompt,
    maxTokens: Math.min(4096, 1200 + req.sceneCount * 460),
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
  const durId = req.videoDuration ?? "2min";
  const durMeta = VIDEO_DURATIONS.find((d) => d.id === durId) ?? VIDEO_DURATIONS[2];
  const timeRanges = !isImage
    ? buildSceneTimeRanges(durId, Math.min(parsed.scenes.length, 6))
    : [];

  const scenes: StoryboardScene[] = parsed.scenes.slice(0, 6).map((item, idx) => {
    const obj = (item ?? {}) as Record<string, unknown>;
    const rawPrompt =
      typeof obj.prompt === "string" && obj.prompt.trim()
        ? obj.prompt.trim()
        : "";

    return {
      sceneNumber: idx + 1,
      label:
        typeof obj.label === "string" && obj.label.trim()
          ? obj.label.trim().slice(0, 64)
          : `${isImage ? "Image" : "Scene"} ${idx + 1}`,
      duration: isImage ? req.aspectRatio : timeRanges[idx] ?? "0:00–0:30",
      summary:
        typeof obj.summary === "string" && obj.summary.trim()
          ? obj.summary.trim().slice(0, 220)
          : "Visual moment from your concept.",
      prompt: isImage
        ? ensureAspectRatio(rawPrompt, req.aspectRatio)
        : rawPrompt,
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
    totalDuration: !isImage ? durMeta.label : undefined,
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
    label: "Hero Composition",
    framing: "Balanced hero frame highlighting the main subject clearly",
    summary: "Main standout image capturing your core idea.",
  },
  {
    label: "Wide Environment",
    framing: "Wide establishing shot showing the full setting and atmosphere",
    summary: "Pulls back to show the full world around your subject.",
  },
  {
    label: "Close-Up Detail",
    framing: "Crisp macro close-up focusing on texture, materials, and fine detail",
    summary: "Highlights the richest surfaces and close details.",
  },
  {
    label: "Alternate Editorial Angle",
    framing: "Three-quarter editorial angle with strong depth and clean negative space",
    summary: "Fresh layout with space for headlines or branding.",
  },
];

const VIDEO_SHOT_BEATS = [
  {
    label: "Opening Hook",
    framing: "Attention-grabbing opening wide shot introducing the story world",
    camera: "Slow stabilized push-in dolly, 28mm wide lens",
    audio: "Opening hook narration with rising ambient tone",
  },
  {
    label: "Build & Story Development",
    framing: "Medium sequence showing the main subject and core action unfolding",
    camera: "Smooth lateral gimbal tracking shot, 50mm lens",
    audio: "Clear narration paced evenly with soft background bed",
  },
  {
    label: "Key Moment / Close-Up",
    framing: "Intimate close-up highlighting the turning point or key detail",
    camera: "Subtle locked drift with gentle focus rack, 85mm lens",
    audio: "Focused foreground sound effect and warm underscore",
  },
  {
    label: "Climax / Payoff",
    framing: "Dynamic reveal bringing the core message or visual payoff together",
    camera: "Gentle slow orbit arc around the subject, 35mm lens",
    audio: "Confident musical lift underscoring the main takeaway",
  },
  {
    label: "Closing / Call to Action",
    framing: "Clean wide ending shot holding calm visual breathing room",
    camera: "Smooth aerial/crane pull-back settling smoothly on the final frame",
    audio: "Warm resolving music fade-out",
  },
  {
    label: "Bonus B-Roll Beat",
    framing: "Atmospheric cut-away shot connecting transitions smoothly",
    camera: "Gentle floating pan across supporting visual details",
    audio: "Subtle transitional ambience",
  },
];

/**
 * Deterministic instant template blueprint (transparently labeled "Instant Template"
 * in the UI — never disguised as AI output).
 */
export function buildTemplateStoryboard(req: StoryboardRequest): StoryboardResponse {
  const toolMeta = VISUAL_TOOL_BY_ID[req.targetTool];
  const styleMeta = lookupStyle(req.style, req.outputType);
  const moodMeta = VISUAL_MOODS.find((m) => m.id === req.mood) ?? VISUAL_MOODS[0];
  const framingMeta = IMAGE_FRAMING_OPTIONS.find(
    (f) => f.id === (req.imageFraming ?? "auto")
  );
  const motionMeta = VIDEO_CAMERA_MOTIONS.find(
    (m) => m.id === (req.cameraMotion ?? "auto")
  );
  const isImage = req.outputType === "image";
  const durId = req.videoDuration ?? "2min";
  const durMeta = VIDEO_DURATIONS.find((d) => d.id === durId) ?? VIDEO_DURATIONS[2];
  const timeRanges = !isImage ? buildSceneTimeRanges(durId, req.sceneCount) : [];

  const cleanStory = req.story.replace(/\s+/g, " ").trim();
  const shortTitle =
    cleanStory.split(/\s+/).slice(0, 5).join(" ").replace(/[.,!?;:]+$/, "") ||
    (isImage ? "Image Prompt Set" : "Video Storyboard");

  const characterBit = req.characterNotes?.trim()
    ? ` Subject consistency: ${req.characterNotes.trim()}.`
    : "";

  const styleAnchor = `${styleMeta.descriptor}, ${moodMeta.descriptor}.${characterBit} Keep consistent subject appearance, materials, and color palette across every shot.`;

  const scenes: StoryboardScene[] = Array.from({ length: req.sceneCount }, (_, idx) => {
    if (isImage) {
      const beat = IMAGE_SHOT_BEATS[idx % IMAGE_SHOT_BEATS.length];
      const framingClause =
        req.imageFraming && req.imageFraming !== "auto" && framingMeta
          ? framingMeta.descriptor
          : beat.framing;

      const body =
        req.targetTool === "claude-image"
          ? `Create a polished, crisp SVG/HTML visual artwork (${req.aspectRatio}) of: ${cleanStory}. Composition: ${framingClause}. Art direction: ${styleAnchor}`
          : ensureAspectRatio(
              `${framingClause} depicting: ${cleanStory}. Style: ${styleAnchor}`,
              req.aspectRatio
            );

      return {
        sceneNumber: idx + 1,
        label: beat.label,
        duration: req.aspectRatio,
        summary: beat.summary,
        prompt: body,
        pasteIntoLabel: toolMeta.shortLabel,
        pasteStep: toolMeta.pasteStep,
        cameraNote:
          framingMeta && req.imageFraming !== "auto" ? framingMeta.label : beat.label,
        negativePrompt: req.includeNegative ? DEFAULT_IMAGE_NEGATIVE : undefined,
      };
    }

    const beat = VIDEO_SHOT_BEATS[idx % VIDEO_SHOT_BEATS.length];
    const timecode = timeRanges[idx] ?? "0:00–0:30";
    const cameraClause =
      req.cameraMotion && req.cameraMotion !== "auto" && motionMeta
        ? motionMeta.descriptor
        : beat.camera;

    const body = [
      `[${timecode} of ${durMeta.label} video, ${req.aspectRatio}]`,
      `${beat.framing} depicting: ${cleanStory}.`,
      `Camera: ${cameraClause}.`,
      `Look & Lighting: ${styleAnchor}`,
      `Keep pacing smooth and subject look consistent with the previous scene.`,
      req.includeAudio ? `Audio / Voiceover: ${beat.audio}.` : "",
    ]
      .filter(Boolean)
      .join(" ");

    return {
      sceneNumber: idx + 1,
      label: beat.label,
      duration: timecode,
      summary: `${beat.framing} (${timecode}).`,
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
    totalDuration: !isImage ? durMeta.label : undefined,
    styleAnchor,
    recommendations: getRecommendedTools(req),
    scenes,
    sourceMode: "template",
  };
}
