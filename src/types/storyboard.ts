import type { AIProviderName } from "./prompt.ts";

export type StoryboardOutputType = "image" | "video";

export type ImageAIToolId =
  | "chatgpt-image"
  | "gemini-image"
  | "claude-image"
  | "agy-image"
  | "universal-image";

export type VideoAIToolId =
  | "gemini-video"
  | "chatgpt-video"
  | "claude-video"
  | "agy-video"
  | "universal-video";

export type VisualAIToolId = ImageAIToolId | VideoAIToolId;

export type ImageStyleId =
  | "realistic-photo"
  | "product-studio"
  | "3d-render"
  | "digital-illustration"
  | "minimalist-brand"
  | "dark-modern-tech"
  | "film-photo-35mm"
  | "painting-art";

export type VideoStyleId =
  | "cinematic-live"
  | "documentary"
  | "3d-animation"
  | "2d-anime"
  | "motion-graphics"
  | "commercial-ad";

export type VisualStyleId = ImageStyleId | VideoStyleId;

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

export type VideoDurationId =
  | "30s"
  | "1min"
  | "2min"
  | "3min"
  | "5min"
  | "10min";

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
  // Image-only
  imageFraming?: ImageFramingId;
  // Video-only
  cameraMotion?: VideoCameraMotionId;
  videoDuration?: VideoDurationId;
  includeAudio: boolean;
  // Shared optional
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
  totalDuration?: string;
  styleAnchor: string;
  recommendations: StoryboardRecommendation[];
  scenes: StoryboardScene[];
  sourceMode: "ai" | "template";
  provider?: AIProviderName;
  model?: string;
}
