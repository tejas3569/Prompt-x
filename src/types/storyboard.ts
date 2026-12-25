import type { AIProviderName } from "./prompt.ts";

export type StoryboardOutputType = "image" | "video";

export type ImageAIToolId =
  | "universal-image"
  | "midjourney"
  | "flux"
  | "chatgpt-image"
  | "gemini-imagen";

export type VideoAIToolId =
  | "universal-video"
  | "veo"
  | "sora"
  | "runway"
  | "kling"
  | "pika";

export type VisualAIToolId = ImageAIToolId | VideoAIToolId;

export type VisualStyleId =
  | "cinematic"
  | "photorealistic"
  | "3d-animated"
  | "anime"
  | "editorial-studio"
  | "dark-tech";

export type VisualAspectRatio = "16:9" | "9:16" | "1:1" | "4:5";

export type VisualMoodId =
  | "golden-hour"
  | "moody-night"
  | "soft-studio"
  | "cozy-warm"
  | "dramatic"
  | "misty-morning";

export type ImageFramingId =
  | "auto"
  | "portrait-85mm"
  | "wide-24mm"
  | "macro"
  | "flat-lay"
  | "medium-editorial";

export type VideoCameraMotionId =
  | "auto"
  | "push-in"
  | "tracking"
  | "orbit"
  | "static"
  | "drone-pullback";

export type VideoClipDurationId = "4s" | "5s" | "8s" | "10s";

export interface VisualToolMeta {
  id: VisualAIToolId;
  label: string;
  shortLabel: string;
  kind: "image" | "video";
  hint: string;
  bestFor: string;
  pasteStep: string;
  url: string;
  formattingRule: string;
}

export interface StoryboardRequest {
  story: string;
  outputType: StoryboardOutputType;
  targetTool: VisualAIToolId;
  style: VisualStyleId;
  aspectRatio: VisualAspectRatio;
  mood: VisualMoodId;
  sceneCount: number;
  // Image-only option
  imageFraming?: ImageFramingId;
  // Video-only options
  cameraMotion?: VideoCameraMotionId;
  clipDuration?: VideoClipDurationId;
  includeAudio: boolean;
  // Shared optional controls
  characterNotes?: string;
  includeNegative: boolean;
}

export interface StoryboardRecommendation {
  toolId: VisualAIToolId;
  label: string;
  role: string;
  reason: string;
  pasteStep: string;
  url: string;
}

export interface StoryboardScene {
  sceneNumber: number;
  label: string;
  duration: string;
  summary: string;
  prompt: string;
  pasteIntoLabel: string;
  pasteStep: string;
  cameraNote?: string;
  audioCue?: string;
  negativePrompt?: string;
}

export interface StoryboardResponse {
  title: string;
  outputType: StoryboardOutputType;
  targetTool: VisualAIToolId;
  styleAnchor: string;
  recommendations: StoryboardRecommendation[];
  scenes: StoryboardScene[];
  sourceMode: "ai" | "template";
  provider?: AIProviderName;
  model?: string;
}
