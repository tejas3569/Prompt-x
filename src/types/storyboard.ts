import type { AIProviderName } from "./prompt.ts";

export type StoryboardOutputType = "both" | "video" | "image";

export type VisualAIToolId =
  | "universal"
  | "veo"
  | "sora"
  | "runway"
  | "kling"
  | "midjourney"
  | "flux"
  | "chatgpt-image"
  | "gemini-imagen";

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

export interface VisualToolMeta {
  id: VisualAIToolId;
  label: string;
  shortLabel: string;
  kind: "video" | "image" | "universal";
  hint: string;
  bestFor: string;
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
  characterNotes?: string;
  includeAudio: boolean;
  includeNegative: boolean;
}

export interface StoryboardRecommendation {
  toolId: VisualAIToolId;
  label: string;
  role: string;
  reason: string;
  url: string;
}

export interface StoryboardScene {
  sceneNumber: number;
  label: string;
  duration: string;
  summary: string;
  imagePrompt?: string;
  videoPrompt?: string;
  cameraNote?: string;
  audioCue?: string;
  negativePrompt?: string;
}

export interface StoryboardResponse {
  title: string;
  styleAnchor: string;
  recommendations: StoryboardRecommendation[];
  scenes: StoryboardScene[];
  sourceMode: "ai" | "template";
  provider?: AIProviderName;
  model?: string;
}
