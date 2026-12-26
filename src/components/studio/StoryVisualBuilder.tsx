"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  FileCode2,
  FileText,
  Film,
  Image as ImageIcon,
  Sparkles,
  Volume2,
  Wand2,
} from "lucide-react";
import { InlineStoryMatcher } from "@/components/finder/InlineStoryMatcher";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GooeyPills } from "@/components/motion/GooeyPills";
import { LiquidMetalButton } from "@/components/motion/LiquidMetalCta";
import { SkillwickBotAvatar } from "@/components/motion/SkillwickBotAvatar";
import { SkillwickOrb } from "@/components/motion/SkillwickOrbs";
import {
  buildTemplateStoryboard,
  IMAGE_AI_TOOLS,
  IMAGE_FRAMING_OPTIONS,
  IMAGE_STORY_EXAMPLES,
  IMAGE_STYLES,
  MAX_STORY_LENGTH,
  VIDEO_AI_TOOLS,
  VIDEO_CAMERA_MOTIONS,
  VIDEO_DURATIONS,
  VIDEO_STORY_EXAMPLES,
  VIDEO_STYLES,
  VISUAL_ASPECT_RATIOS,
  VISUAL_MOODS,
  VISUAL_TOOL_BY_ID,
} from "@/lib/prompts/storyboard";
import { cn } from "@/lib/utils/cn";
import { copyTextToClipboard, downloadPromptFile } from "@/lib/utils/export";
import { parseSafeJsonResponse } from "@/lib/utils/safe-fetch";
import type {
  ImageFramingId,
  ImageStyleId,
  StoryboardOutputType,
  StoryboardResponse,
  VideoCameraMotionId,
  VideoDurationId,
  VideoStyleId,
  VisualAIToolId,
  VisualAspectRatio,
  VisualMoodId,
} from "@/types/storyboard";

interface StoryVisualBuilderProps {
  onSendToImprover: (promptText: string, label: string) => void;
  onToast: (message: string, type?: "success" | "error" | "info") => void;
}

function formatStoryboardAsText(data: StoryboardResponse): string {
  const isImage = data.outputType === "image";
  const toolMeta = VISUAL_TOOL_BY_ID[data.targetTool];
  const lines: string[] = [
    data.title,
    "=".repeat(Math.min(data.title.length, 60)),
    `Type: ${isImage ? "Image Prompts" : `Video Prompts (${data.totalDuration ?? ""})`}`,
    `Paste into: ${toolMeta.label}`,
    `How to paste: ${toolMeta.pasteStep}`,
    "",
    "Consistency Guide:",
    data.styleAnchor,
    "",
  ];

  for (const scene of data.scenes) {
    lines.push(
      `--- ${isImage ? "Image" : "Scene"} ${scene.sceneNumber}: ${scene.label} (${scene.duration}) ---`
    );
    lines.push(scene.summary);
    lines.push(`PASTE INTO: ${scene.pasteIntoLabel}`);
    lines.push("", scene.prompt);
    if (scene.audioCue) lines.push("", `AUDIO: ${scene.audioCue}`);
    if (scene.negativePrompt) lines.push("", `AVOID: ${scene.negativePrompt}`);
    lines.push("");
  }

  return lines.join("\n").trim();
}

const STORYBOARD_STORAGE_KEY = "skillwick:storyboard-state:v1";

interface SavedStoryboardState {
  outputType?: StoryboardOutputType;
  story?: string;
  imageTool?: VisualAIToolId;
  imageStyle?: ImageStyleId;
  imageFraming?: ImageFramingId;
  imageCount?: number;
  videoTool?: VisualAIToolId;
  videoStyle?: VideoStyleId;
  videoDuration?: VideoDurationId;
  cameraMotion?: VideoCameraMotionId;
  videoCount?: number;
  includeAudio?: boolean;
  aspectRatio?: VisualAspectRatio;
  mood?: VisualMoodId;
  characterNotes?: string;
  includeNegative?: boolean;
  result?: StoryboardResponse | null;
}

function readSavedStoryboardState(): SavedStoryboardState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(STORYBOARD_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SavedStoryboardState;
  } catch {
    return null;
  }
}

export function StoryVisualBuilder({
  onSendToImprover,
  onToast,
}: StoryVisualBuilderProps) {
  const [saved] = useState<SavedStoryboardState | null>(() => readSavedStoryboardState());
  const [outputType, setOutputType] = useState<StoryboardOutputType>(
    saved?.outputType ?? "image"
  );
  const [story, setStory] = useState(saved?.story ?? "");
  const [aspectRatio, setAspectRatio] = useState<VisualAspectRatio>(
    saved?.aspectRatio ?? "16:9"
  );
  const [mood, setMood] = useState<VisualMoodId>(saved?.mood ?? "moody-night");

  // Image-only state (strictly photography, design & art!)
  const [imageTool, setImageTool] = useState<VisualAIToolId>(
    saved?.imageTool ?? "chatgpt-image"
  );
  const [imageStyle, setImageStyle] = useState<ImageStyleId>(
    saved?.imageStyle ?? "realistic-photo"
  );
  const [imageFraming, setImageFraming] = useState<ImageFramingId>(
    saved?.imageFraming ?? "auto"
  );
  const [imageCount, setImageCount] = useState(saved?.imageCount ?? 3);

  // Video-only state (strictly filmmaking, animation & minute-length durations!)
  const [videoTool, setVideoTool] = useState<VisualAIToolId>(
    saved?.videoTool ?? "gemini-video"
  );
  const [videoStyle, setVideoStyle] = useState<VideoStyleId>(
    saved?.videoStyle ?? "cinematic-live"
  );
  const [videoDuration, setVideoDuration] = useState<VideoDurationId>(
    saved?.videoDuration ?? "2min"
  );
  const [cameraMotion, setCameraMotion] = useState<VideoCameraMotionId>(
    saved?.cameraMotion ?? "auto"
  );
  const [videoCount, setVideoCount] = useState(saved?.videoCount ?? 4);
  const [includeAudio, setIncludeAudio] = useState(saved?.includeAudio ?? true);

  // Shared optional controls
  const [showMore, setShowMore] = useState(false);
  const [characterNotes, setCharacterNotes] = useState(saved?.characterNotes ?? "");
  const [includeNegative, setIncludeNegative] = useState(saved?.includeNegative ?? true);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<StoryboardResponse | null>(
    saved?.result ?? null
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Automatically save story & generated scenes across tab switches and refreshes
  useEffect(() => {
    try {
      const payload: SavedStoryboardState = {
        outputType,
        story,
        imageTool,
        imageStyle,
        imageFraming,
        imageCount,
        videoTool,
        videoStyle,
        videoDuration,
        cameraMotion,
        videoCount,
        includeAudio,
        aspectRatio,
        mood,
        characterNotes,
        includeNegative,
        result,
      };
      window.sessionStorage.setItem(STORYBOARD_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    outputType,
    story,
    imageTool,
    imageStyle,
    imageFraming,
    imageCount,
    videoTool,
    videoStyle,
    videoDuration,
    cameraMotion,
    videoCount,
    includeAudio,
    aspectRatio,
    mood,
    characterNotes,
    includeNegative,
    result,
  ]);

  const handleStartOver = () => {
    setStory("");
    setCharacterNotes("");
    setResult(null);
    setErrorMsg(null);
    try {
      window.sessionStorage.removeItem(STORYBOARD_STORAGE_KEY);
    } catch {
      // Ignore
    }
    onToast("Cleared. Ready for a new story.", "info");
  };

  const isImage = outputType === "image";
  const activeToolId = isImage ? imageTool : videoTool;
  const activeToolMeta = VISUAL_TOOL_BY_ID[activeToolId];
  const toolOptions = isImage ? IMAGE_AI_TOOLS : VIDEO_AI_TOOLS;
  const activeStyleLabel = isImage
    ? IMAGE_STYLES.find((s) => s.id === imageStyle)?.label ?? imageStyle
    : VIDEO_STYLES.find((s) => s.id === videoStyle)?.label ?? videoStyle;
  const activeMoodLabel =
    VISUAL_MOODS.find((m) => m.id === mood)?.label ?? mood;
  const activeDurationLabel =
    VIDEO_DURATIONS.find((d) => d.id === videoDuration)?.label ?? videoDuration;
  const activeAspectMeta =
    VISUAL_ASPECT_RATIOS.find((a) => a.id === aspectRatio) ?? VISUAL_ASPECT_RATIOS[0];
  const previewCount = isImage ? imageCount : videoCount;
  const framePreviewClass =
    aspectRatio === "9:16"
      ? "w-28 h-44 lg:h-48"
      : aspectRatio === "4:5"
        ? "w-32 h-40 lg:w-36 lg:h-44"
        : aspectRatio === "1:1"
          ? "w-36 h-36 lg:w-44 lg:h-44"
          : "w-full max-w-[270px] h-36 lg:max-w-[300px] lg:h-40";

  const switchMode = (next: StoryboardOutputType) => {
    setOutputType(next);
    setErrorMsg(null);
    setResult(null);
  };

  const handleCopy = async (key: string, text: string, label: string) => {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedKey(key);
      onToast(`${label} copied!`, "success");
      window.setTimeout(() => {
        setCopiedKey((curr) => (curr === key ? null : curr));
      }, 1600);
    } else {
      onToast("Could not copy automatically.", "error");
    }
  };

  const buildPayload = () => ({
    story: story.trim(),
    outputType,
    targetTool: activeToolId,
    style: isImage ? imageStyle : videoStyle,
    aspectRatio,
    mood,
    sceneCount: isImage ? imageCount : videoCount,
    imageFraming: isImage ? imageFraming : undefined,
    cameraMotion: !isImage ? cameraMotion : undefined,
    videoDuration: !isImage ? videoDuration : undefined,
    characterNotes: characterNotes.trim() || undefined,
    includeAudio: !isImage ? includeAudio : false,
    includeNegative,
  });

  const handleUseTemplate = () => {
    if (story.trim().length < 10) {
      onToast("Please describe your idea in at least a short sentence.", "error");
      return;
    }
    setErrorMsg(null);
    setResult(buildTemplateStoryboard(buildPayload()));
    onToast(`Ready! Paste these into ${activeToolMeta.shortLabel}.`, "success");
  };

  const handleGenerate = async () => {
    if (story.trim().length < 10) {
      onToast("Please describe your idea in at least 10 characters.", "error");
      return;
    }

    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/storyboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildPayload()),
      });

      const parsed = await parseSafeJsonResponse<StoryboardResponse>(res);
      if (!parsed.ok || !parsed.data) {
        setErrorMsg(
          parsed.error ??
            "Live AI is unavailable right now. You can use the Instant Template button below."
        );
        return;
      }

      setResult(parsed.data);
      onToast(`Prompts ready for ${activeToolMeta.shortLabel}!`, "success");
    } catch {
      setErrorMsg(
        "Could not connect right now. Try again or use Instant Template below."
      );
    } finally {
      setLoading(false);
    }
  };

  const allText = useMemo(() => (result ? formatStoryboardAsText(result) : ""), [result]);

  return (
    <div className="space-y-6">
      {/* Dedicated Image vs Video Mode Switcher with Liquid Bubble Animation (Unified mobile & laptop) */}
      <section className="rounded-2xl border border-border-subtle bg-[linear-gradient(120deg,rgba(234,88,12,0.07)_0%,rgba(14,18,22,1)_40%,rgba(14,18,22,1)_100%)] p-4 sm:p-5 lg:px-6 lg:py-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
          <div className="flex items-center gap-3 max-w-xl">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-[#07090B]">
              <SkillwickBotAvatar
                type={isImage ? "star" : "droid"}
                color={isImage ? "#F97316" : "#F43F5E"}
                size={32}
                state={loading ? "working" : "default"}
                headphones={!isImage}
                glasses={isImage ? "round" : "none"}
                label={isImage ? "Image AI agent" : "Video AI agent"}
              />
            </div>
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg sm:text-xl lg:text-lg font-bold tracking-tight text-ink">
                  {isImage ? "Story to Image Prompts" : "Story to Video Prompts"}
                </h2>
                <span className="inline-flex items-center rounded-full border border-[#EA580C]/30 bg-[#EA580C]/10 px-2 py-0.5 font-mono text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-[#FB923C]">
                  {isImage ? "Image Studio" : "Storyboard Studio"}
                </span>
              </div>
              <p className="text-xs sm:text-sm lg:text-[13px] text-ink-secondary leading-relaxed">
                {isImage
                  ? "Describe your concept and get tailored image prompts for ChatGPT, Gemini, Claude, or AGY."
                  : "Describe your story and get full timed video scenes tailored for Gemini, ChatGPT, Claude, or AGY."}
              </p>
            </div>
          </div>

          <div className="w-full sm:w-[290px] shrink-0">
            <GooeyPills<StoryboardOutputType>
              items={[
                {
                  id: "image",
                  label: (
                    <span className="inline-flex items-center justify-center gap-2 whitespace-nowrap">
                      <ImageIcon className="h-4 w-4" />
                      Images
                    </span>
                  ),
                },
                {
                  id: "video",
                  label: (
                    <span className="inline-flex items-center justify-center gap-2 whitespace-nowrap">
                      <Film className="h-4 w-4" />
                      Video
                    </span>
                  ),
                },
              ]}
              activeId={outputType}
              onSelect={switchMode}
              fill="#EA580C"
              radius={11}
              className="rounded-2xl border border-border-subtle bg-[#07090B] p-1.5 w-full"
              itemsClassName="grid grid-cols-2 gap-1.5"
              buttonClassName="w-full rounded-xl py-2.5 px-4 text-sm font-semibold"
            />
          </div>
        </div>
      </section>

      {/* Built-in Skill + Prompt Matcher for Story -> Visuals */}
      <InlineStoryMatcher
        story={story}
        outputType={outputType}
        styleLabel={activeStyleLabel}
        moodLabel={activeMoodLabel}
        targetToolLabel={activeToolMeta.shortLabel}
        aspectRatio={aspectRatio}
        onUsePrompt={onSendToImprover}
        onToast={onToast}
      />

      {/* Main Split Builder */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* LEFT PANEL */}
        <section
          aria-label={isImage ? "Image settings" : "Video settings"}
          className="lg:col-span-5 rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6 lg:p-5 space-y-6 lg:space-y-5"
        >
          {/* Step 1: Story / Idea */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2.5 text-sm font-semibold text-ink">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#EA580C] text-xs font-bold text-white">
                  1
                </span>
                {isImage ? "Describe your image idea" : "Tell your video story"}
              </h3>
              <div className="flex items-center gap-2.5">
                {(story.trim() || result) && (
                  <button
                    type="button"
                    onClick={handleStartOver}
                    className="rounded-md border border-border-subtle px-2 py-0.5 text-[11px] font-medium text-ink-muted hover:border-border-strong hover:text-ink transition-colors cursor-pointer"
                  >
                    Clear
                  </button>
                )}
                <span className="text-[11px] font-mono text-ink-muted">
                  {story.length}/{MAX_STORY_LENGTH}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {isImage
                ? IMAGE_STORY_EXAMPLES.map((ex) => (
                    <button
                      key={ex.label}
                      type="button"
                      onClick={() => {
                        setStory(ex.story);
                        setImageStyle(ex.style);
                        setMood(ex.mood);
                        setAspectRatio(ex.aspectRatio);
                      }}
                      className="min-h-[34px] rounded-lg border border-border-subtle bg-[#07090B] px-3 py-1.5 text-xs text-ink-secondary hover:border-border-strong hover:text-ink transition-colors cursor-pointer"
                    >
                      {ex.label}
                    </button>
                  ))
                : VIDEO_STORY_EXAMPLES.map((ex) => (
                    <button
                      key={ex.label}
                      type="button"
                      onClick={() => {
                        setStory(ex.story);
                        setVideoStyle(ex.style);
                        setMood(ex.mood);
                        setAspectRatio(ex.aspectRatio);
                        setVideoDuration(ex.videoDuration);
                      }}
                      className="min-h-[34px] rounded-lg border border-border-subtle bg-[#07090B] px-3 py-1.5 text-xs text-ink-secondary hover:border-border-strong hover:text-ink transition-colors cursor-pointer"
                    >
                      {ex.label}
                    </button>
                  ))}
            </div>

            <textarea
              rows={4}
              maxLength={MAX_STORY_LENGTH}
              value={story}
              onChange={(e) => setStory(e.target.value)}
              placeholder={
                isImage
                  ? "Example: Minimalist matte-black headphones resting on dark stone with soft amber rim light..."
                  : "Example: A glowing paper boat floating gently down a quiet futuristic canal at dusk..."
              }
              className="w-full rounded-xl border border-border-subtle bg-[#07090B] p-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-[#EA580C]/70 focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20 leading-relaxed resize-y"
            />
          </div>

          {/* Step 2: Clean AI App Pills */}
          <div className="space-y-2">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#EA580C] text-[11px] font-bold text-white">
                2
              </span>
              Paste into
            </h3>

            <div className="flex flex-wrap gap-1.5">
              {toolOptions.map((tool) => {
                const active = activeToolId === tool.id;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() =>
                      isImage ? setImageTool(tool.id) : setVideoTool(tool.id)
                    }
                    className={cn(
                      "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                      active
                        ? "border-[#EA580C] bg-[#EA580C] text-white"
                        : "border-border-subtle bg-[#07090B] text-ink-secondary hover:border-border-strong hover:text-ink"
                    )}
                  >
                    {tool.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Core Settings Only (Clean & Uncluttered) */}
          <div className="space-y-2.5">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#EA580C] text-[11px] font-bold text-white">
                3
              </span>
              {isImage ? "Style & Size" : "Style, Size & Length"}
            </h3>

            <div className="grid grid-cols-2 gap-2.5">
              {isImage ? (
                <label className="space-y-1 text-xs">
                  <span className="block font-medium text-ink-secondary">Style</span>
                  <select
                    value={imageStyle}
                    onChange={(e) => setImageStyle(e.target.value as ImageStyleId)}
                    className="h-9 w-full rounded-lg border border-border-subtle bg-[#07090B] px-2.5 text-xs sm:text-sm text-ink focus:outline-none cursor-pointer"
                  >
                    {IMAGE_STYLES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </label>
              ) : (
                <label className="space-y-1 text-xs">
                  <span className="block font-medium text-ink-secondary">Style</span>
                  <select
                    value={videoStyle}
                    onChange={(e) => setVideoStyle(e.target.value as VideoStyleId)}
                    className="h-9 w-full rounded-lg border border-border-subtle bg-[#07090B] px-2.5 text-xs sm:text-sm text-ink focus:outline-none cursor-pointer"
                  >
                    {VIDEO_STYLES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <label className="space-y-1 text-xs">
                <span className="block font-medium text-ink-secondary">Mood</span>
                <select
                  value={mood}
                  onChange={(e) => setMood(e.target.value as VisualMoodId)}
                  className="h-9 w-full rounded-lg border border-border-subtle bg-[#07090B] px-2.5 text-xs sm:text-sm text-ink focus:outline-none cursor-pointer"
                >
                  {VISUAL_MOODS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1 text-xs">
                <span className="block font-medium text-ink-secondary">Size</span>
                <select
                  value={aspectRatio}
                  onChange={(e) => setAspectRatio(e.target.value as VisualAspectRatio)}
                  className="h-9 w-full rounded-lg border border-border-subtle bg-[#07090B] px-2.5 text-xs sm:text-sm text-ink focus:outline-none cursor-pointer"
                >
                  {VISUAL_ASPECT_RATIOS.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.label} · {a.useCase}
                    </option>
                  ))}
                </select>
              </label>

              {isImage ? (
                <label className="space-y-1 text-xs">
                  <span className="block font-medium text-ink-secondary">Count</span>
                  <select
                    value={imageCount}
                    onChange={(e) => setImageCount(Number(e.target.value))}
                    className="h-9 w-full rounded-lg border border-border-subtle bg-[#07090B] px-2.5 text-xs sm:text-sm text-ink focus:outline-none cursor-pointer"
                  >
                    <option value={1}>1 image</option>
                    <option value={2}>2 images</option>
                    <option value={3}>3 images</option>
                    <option value={4}>4 images</option>
                  </select>
                </label>
              ) : (
                <label className="space-y-1 text-xs">
                  <span className="block font-medium text-ink-secondary">Length</span>
                  <select
                    value={videoDuration}
                    onChange={(e) =>
                      setVideoDuration(e.target.value as VideoDurationId)
                    }
                    className="h-9 w-full rounded-lg border border-border-subtle bg-[#07090B] px-2.5 text-xs sm:text-sm text-ink focus:outline-none cursor-pointer"
                  >
                    {VIDEO_DURATIONS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.label}
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>
          </div>

          {/* Optional Extra Details (Secondary controls tucked cleanly away) */}
          <div className="rounded-xl border border-border-subtle bg-[#07090B]/60 overflow-hidden">
            <button
              type="button"
              onClick={() => setShowMore((prev) => !prev)}
              className="flex w-full items-center justify-between px-3.5 py-2.5 text-xs font-medium text-ink-secondary hover:text-ink cursor-pointer"
            >
              <span>More options</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-150",
                  showMore && "rotate-180"
                )}
              />
            </button>

            {showMore && (
              <div className="border-t border-border-subtle p-3.5 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {isImage ? (
                    <label className="space-y-1 text-xs sm:col-span-2">
                      <span className="block font-medium text-ink-secondary">
                        Camera framing
                      </span>
                      <select
                        value={imageFraming}
                        onChange={(e) => setImageFraming(e.target.value as ImageFramingId)}
                        className="h-9 w-full rounded-lg border border-border-subtle bg-surface px-2.5 text-xs text-ink focus:outline-none cursor-pointer"
                      >
                        {IMAGE_FRAMING_OPTIONS.map((f) => (
                          <option key={f.id} value={f.id}>
                            {f.label}
                          </option>
                        ))}
                      </select>
                    </label>
                  ) : (
                    <>
                      <label className="space-y-1 text-xs">
                        <span className="block font-medium text-ink-secondary">
                          Camera motion
                        </span>
                        <select
                          value={cameraMotion}
                          onChange={(e) =>
                            setCameraMotion(e.target.value as VideoCameraMotionId)
                          }
                          className="h-9 w-full rounded-lg border border-border-subtle bg-surface px-2.5 text-xs text-ink focus:outline-none cursor-pointer"
                        >
                          {VIDEO_CAMERA_MOTIONS.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.label}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="space-y-1 text-xs">
                        <span className="block font-medium text-ink-secondary">
                          Scenes
                        </span>
                        <select
                          value={videoCount}
                          onChange={(e) => setVideoCount(Number(e.target.value))}
                          className="h-9 w-full rounded-lg border border-border-subtle bg-surface px-2.5 text-xs text-ink focus:outline-none cursor-pointer"
                        >
                          <option value={3}>3 scenes</option>
                          <option value={4}>4 scenes</option>
                          <option value={5}>5 scenes</option>
                          <option value={6}>6 scenes</option>
                        </select>
                      </label>
                    </>
                  )}
                </div>

                <label className="block space-y-1 text-xs">
                  <span className="font-medium text-ink-secondary">
                    Keep character / product consistent
                  </span>
                  <input
                    type="text"
                    maxLength={400}
                    value={characterNotes}
                    onChange={(e) => setCharacterNotes(e.target.value)}
                    placeholder="e.g., Dark jacket, round glasses"
                    className="h-9 w-full rounded-lg border border-border-subtle bg-surface px-3 text-xs text-ink placeholder:text-ink-muted focus:outline-none"
                  />
                </label>

                {!isImage && (
                  <label className="flex items-center gap-2 text-xs text-ink-secondary cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={includeAudio}
                      onChange={(e) => setIncludeAudio(e.target.checked)}
                      className="h-4 w-4 rounded accent-[#EA580C]"
                    />
                    Include voiceover &amp; sound cues
                  </label>
                )}

                <label className="flex items-center gap-2 text-xs text-ink-secondary cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={includeNegative}
                    onChange={(e) => setIncludeNegative(e.target.checked)}
                    className="h-4 w-4 rounded accent-[#EA580C]"
                  />
                  Include &ldquo;avoid&rdquo; list
                </label>
              </div>
            )}
          </div>

          {/* Primary Actions */}
          <div className="space-y-2">
            <LiquidMetalButton fullWidth borderRadius={12}>
              <Button
                size="lg"
                className="w-full"
                disabled={loading}
                onClick={() => void handleGenerate()}
              >
                {loading ? (
                  <SkillwickOrb state="working" size={20} color="#F3F5F7" />
                ) : (
                  <Sparkles className="h-4 w-4" />
                )}
                {isImage ? "Create Image Prompts" : "Create Video Prompts"}
              </Button>
            </LiquidMetalButton>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={loading}
                onClick={handleUseTemplate}
                className="flex-1 rounded-xl border border-border-subtle bg-[#07090B] py-2 text-xs font-medium text-ink-secondary hover:border-border-strong hover:text-ink transition-colors cursor-pointer"
              >
                Quick Draft (Instant)
              </button>
              {(story.trim() || result) && (
                <button
                  type="button"
                  onClick={handleStartOver}
                  className="rounded-xl border border-border-subtle px-3 py-2 text-xs text-ink-muted hover:text-ink transition-colors cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </section>

        {/* RIGHT PANEL */}
        <section
          aria-label="Generated prompts"
          className="lg:col-span-7 lg:sticky lg:top-20 space-y-4 min-h-[460px]"
        >
          {errorMsg && !loading && (
            <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-amber-200 leading-relaxed">{errorMsg}</p>
              <Button size="sm" variant="outline" onClick={handleUseTemplate}>
                Use Instant Template
              </Button>
            </div>
          )}

          <AnimatePresence mode="wait">
            {loading && (
              <motion.div
                key="sb-loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl border border-border-subtle bg-surface p-12 flex flex-col items-center justify-center text-center gap-4"
              >
                <SkillwickOrb state="composing" size={64} color="#EA580C" />
                <div className="space-y-1">
                  <p className="text-base font-semibold text-ink">
                    Writing {isImage ? "image" : "video"} prompts...
                  </p>
                  <p className="text-sm text-ink-secondary">
                    Formatting specifically for {activeToolMeta.label}.
                  </p>
                </div>
              </motion.div>
            )}

            {!loading && !result && (
              <motion.div
                key={`sb-empty-${outputType}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl border border-border-subtle bg-surface overflow-hidden"
              >
                <div className="flex items-center justify-between gap-2 border-b border-border-subtle bg-[#07090B]/90 px-4 py-2.5 sm:px-5">
                  <span className="text-xs font-semibold text-ink">
                    Ready for {activeToolMeta.shortLabel}
                  </span>
                  <span className="rounded-full border border-[#EA580C]/30 bg-[#EA580C]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#FB923C]">
                    {isImage
                      ? `${previewCount} Image${previewCount === 1 ? "" : "s"}`
                      : `${previewCount} Scenes · ${activeDurationLabel}`}
                  </span>
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  <div className="flex flex-col items-center justify-center text-center gap-3 rounded-xl border border-dashed border-border-strong bg-[#07090B]/70 p-6 min-h-[190px]">
                    <div
                      className={cn(
                        "flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-[#EA580C]/35 bg-[#0E1216] p-3.5 transition-all duration-200",
                        framePreviewClass
                      )}
                    >
                      <SkillwickBotAvatar
                        type={isImage ? "clover" : "mech"}
                        color={isImage ? "#EA580C" : "#F43F5E"}
                        size={34}
                        state="default"
                        glasses="round"
                        label={isImage ? "Image studio agent ready" : "Video studio agent ready"}
                      />
                      <div className="font-mono text-[11px] font-semibold text-ink">
                        {activeAspectMeta.label} · {activeAspectMeta.useCase}
                      </div>
                    </div>

                    <div className="space-y-1 max-w-sm">
                      <h3 className="text-sm sm:text-base font-semibold text-ink">
                        {isImage
                          ? "Your image prompts appear here"
                          : "Your video scenes appear here"}
                      </h3>
                      <p className="text-xs text-ink-secondary">
                        Write a short idea on the left and click{" "}
                        <strong className="text-ink">
                          {isImage ? "Create Image Prompts" : "Create Video Prompts"}
                        </strong>.
                      </p>
                    </div>
                  </div>

                  {/* Compact Summary Row */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-lg border border-border-subtle bg-[#07090B] px-3 py-2 min-w-0">
                      <div className="text-[10px] uppercase tracking-wider text-ink-muted">Style</div>
                      <div className="text-xs font-medium text-ink truncate">{activeStyleLabel}</div>
                    </div>
                    <div className="rounded-lg border border-border-subtle bg-[#07090B] px-3 py-2 min-w-0">
                      <div className="text-[10px] uppercase tracking-wider text-ink-muted">Mood</div>
                      <div className="text-xs font-medium text-ink truncate">{activeMoodLabel}</div>
                    </div>
                    <div className="rounded-lg border border-border-subtle bg-[#07090B] px-3 py-2 min-w-0">
                      <div className="text-[10px] uppercase tracking-wider text-ink-muted">
                        {isImage ? "Count" : "Length"}
                      </div>
                      <div className="text-xs font-medium text-ink truncate">
                        {isImage ? `${imageCount} image${imageCount === 1 ? "" : "s"}` : activeDurationLabel}
                      </div>
                    </div>
                  </div>

                  <p className="rounded-lg border border-border-subtle bg-[#07090B]/60 px-3.5 py-2.5 text-xs text-ink-secondary">
                    <strong className="text-ink">Where to paste:</strong> {activeToolMeta.pasteStep}
                  </p>
                </div>
              </motion.div>
            )}

            {!loading && result && (
              <motion.div
                key="sb-results"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                {/* Header + Paste Guide (border glow removed for smooth performance) */}
                <div className="rounded-2xl border border-[#EA580C]/40 bg-surface p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant={result.sourceMode === "ai" ? "success" : "warning"}>
                          {result.sourceMode === "ai" ? "AI Generated" : "Instant Template"}
                        </Badge>
                        <span className="text-xs text-ink-muted">
                          {result.scenes.length}{" "}
                          {result.outputType === "image"
                            ? "images"
                            : `scenes · ${result.totalDuration ?? ""}`}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-ink">
                        {result.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={handleStartOver}
                      >
                        Clear
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          downloadPromptFile({
                            title: result.title,
                            enhancedPrompt: allText,
                            mode: result.outputType,
                            platform: result.targetTool,
                            format: "md",
                          })
                        }
                      >
                        <FileCode2 className="h-3.5 w-3.5" />
                        .md
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          downloadPromptFile({
                            title: result.title,
                            enhancedPrompt: allText,
                            mode: result.outputType,
                            platform: result.targetTool,
                            format: "txt",
                          })
                        }
                      >
                        <FileText className="h-3.5 w-3.5" />
                        .txt
                      </Button>
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => void handleCopy("all", allText, "All prompts")}
                      >
                        {copiedKey === "all" ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        {copiedKey === "all" ? "Copied!" : "Copy All"}
                      </Button>
                    </div>
                  </div>

                  {/* Crystal-Clear Paste Guide */}
                  <div className="rounded-xl border border-[#EA580C]/35 bg-[#EA580C]/10 p-4 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-sm font-semibold text-ink">
                        Paste into:{" "}
                        <span className="text-[#FB923C]">
                          {VISUAL_TOOL_BY_ID[result.targetTool].label}
                        </span>
                      </div>
                      {VISUAL_TOOL_BY_ID[result.targetTool].url && (
                        <a
                          href={VISUAL_TOOL_BY_ID[result.targetTool].url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#EA580C]/40 bg-[#07090B] px-3 py-1.5 text-xs font-medium text-ink hover:border-[#EA580C] transition-colors"
                        >
                          Open {VISUAL_TOOL_BY_ID[result.targetTool].shortLabel}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                      {VISUAL_TOOL_BY_ID[result.targetTool].pasteStep}
                    </p>
                  </div>

                  {/* Consistency Guide */}
                  <div className="rounded-xl border border-border-subtle bg-[#07090B] p-4 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-ink">
                        Consistency guide (keeps every shot matching)
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          void handleCopy("anchor", result.styleAnchor, "Consistency guide")
                        }
                        className="text-xs font-medium text-[#FB923C] hover:underline cursor-pointer"
                      >
                        {copiedKey === "anchor" ? "Copied!" : "Copy"}
                      </button>
                    </div>
                    <p className="text-xs text-ink-secondary leading-relaxed">
                      {result.styleAnchor}
                    </p>
                  </div>
                </div>

                {/* Scene Cards */}
                <div className="space-y-4">
                  {result.scenes.map((scene) => (
                    <article
                      key={scene.sceneNumber}
                      className="rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6 space-y-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-[#EA580C]/18 px-2.5 py-0.5 text-xs font-semibold text-[#FB923C]">
                              {result.outputType === "image" ? "Image" : "Scene"}{" "}
                              {scene.sceneNumber}
                            </span>
                            <h4 className="text-base font-semibold text-ink">
                              {scene.label}
                            </h4>
                            <span className="rounded-md border border-border-subtle bg-[#07090B] px-2 py-0.5 text-[11px] font-mono text-ink-secondary">
                              {scene.duration}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-ink-secondary">
                            {scene.summary}
                          </p>
                        </div>

                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-[#07090B] px-2.5 py-1 text-[11px] font-medium text-ink-secondary shrink-0">
                          Paste into{" "}
                          <strong className="text-ink">{scene.pasteIntoLabel}</strong>
                        </span>
                      </div>

                      <div className="rounded-xl border border-border-subtle bg-[#07090B] p-4 space-y-3">
                        <p className="text-sm text-ink leading-relaxed">
                          {scene.prompt}
                        </p>

                        {scene.audioCue && (
                          <p className="inline-flex items-center gap-1.5 text-xs text-ink-secondary pt-2 border-t border-border-subtle/70 w-full">
                            <Volume2 className="h-3.5 w-3.5 text-ink-muted shrink-0" />
                            <span>
                              <strong className="text-ink">Audio / VO:</strong>{" "}
                              {scene.audioCue}
                            </span>
                          </p>
                        )}

                        {scene.negativePrompt && (
                          <p className="text-xs text-ink-muted">
                            <strong className="text-ink-secondary">Avoid:</strong>{" "}
                            {scene.negativePrompt}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onSendToImprover(
                              scene.prompt,
                              `${result.outputType === "image" ? "Image" : "Scene"} ${scene.sceneNumber}`
                            )
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-[#FB923C] transition-colors cursor-pointer"
                        >
                          <Wand2 className="h-3.5 w-3.5" />
                          Improve with AI
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            void handleCopy(
                              `scene-${scene.sceneNumber}`,
                              scene.prompt,
                              `${result.outputType === "image" ? "Image" : "Scene"} ${scene.sceneNumber} prompt`
                            )
                          }
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#EA580C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#DC4F08] transition-colors cursor-pointer"
                        >
                          {copiedKey === `scene-${scene.sceneNumber}` ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          {copiedKey === `scene-${scene.sceneNumber}`
                            ? "Copied!"
                            : `Copy for ${scene.pasteIntoLabel}`}
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>
    </div>
  );
}
