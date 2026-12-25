"use client";

import React, { useMemo, useState } from "react";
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
  Layers,
  Sparkles,
  Volume2,
  Wand2,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SkillwickOrb } from "@/components/motion/SkillwickOrbs";
import {
  buildTemplateStoryboard,
  MAX_STORY_LENGTH,
  STORY_EXAMPLES,
  VISUAL_AI_TOOLS,
  VISUAL_ASPECT_RATIOS,
  VISUAL_MOODS,
  VISUAL_STYLES,
  VISUAL_TOOL_BY_ID,
} from "@/lib/prompts/storyboard";
import { cn } from "@/lib/utils/cn";
import { copyTextToClipboard, downloadPromptFile } from "@/lib/utils/export";
import { parseSafeJsonResponse } from "@/lib/utils/safe-fetch";
import type {
  StoryboardOutputType,
  StoryboardResponse,
  VisualAIToolId,
  VisualAspectRatio,
  VisualMoodId,
  VisualStyleId,
} from "@/types/storyboard";

interface StoryVisualBuilderProps {
  onSendToImprover: (promptText: string, label: string) => void;
  onToast: (message: string, type?: "success" | "error" | "info") => void;
}

function formatStoryboardAsText(data: StoryboardResponse): string {
  const lines: string[] = [
    data.title,
    "=".repeat(Math.min(data.title.length, 60)),
    "",
    "Style Consistency Guide (paste into every shot if helpful):",
    data.styleAnchor,
    "",
  ];

  for (const scene of data.scenes) {
    lines.push(`--- Scene ${scene.sceneNumber}: ${scene.label} (${scene.duration}) ---`);
    lines.push(scene.summary);
    if (scene.imagePrompt) {
      lines.push("", "IMAGE PROMPT:", scene.imagePrompt);
    }
    if (scene.videoPrompt) {
      lines.push("", "VIDEO PROMPT:", scene.videoPrompt);
    }
    if (scene.audioCue) {
      lines.push("", `AUDIO: ${scene.audioCue}`);
    }
    if (scene.negativePrompt) {
      lines.push("", `AVOID: ${scene.negativePrompt}`);
    }
    lines.push("");
  }

  return lines.join("\n").trim();
}

export function StoryVisualBuilder({
  onSendToImprover,
  onToast,
}: StoryVisualBuilderProps) {
  const [outputType, setOutputType] = useState<StoryboardOutputType>("both");
  const [story, setStory] = useState("");
  const [targetTool, setTargetTool] = useState<VisualAIToolId>("universal");
  const [style, setStyle] = useState<VisualStyleId>("cinematic");
  const [aspectRatio, setAspectRatio] = useState<VisualAspectRatio>("16:9");
  const [mood, setMood] = useState<VisualMoodId>("moody-night");
  const [sceneCount, setSceneCount] = useState(4);

  // Optional settings (kept hidden by default for beginners)
  const [showMore, setShowMore] = useState(false);
  const [characterNotes, setCharacterNotes] = useState("");
  const [includeAudio, setIncludeAudio] = useState(true);
  const [includeNegative, setIncludeNegative] = useState(true);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<StoryboardResponse | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const selectedToolMeta = VISUAL_TOOL_BY_ID[targetTool];

  const videoTools = useMemo(
    () => VISUAL_AI_TOOLS.filter((t) => t.kind === "video"),
    []
  );
  const imageTools = useMemo(
    () => VISUAL_AI_TOOLS.filter((t) => t.kind === "image"),
    []
  );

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

  const currentRequestPayload = () => ({
    story: story.trim(),
    outputType,
    targetTool,
    style,
    aspectRatio,
    mood,
    sceneCount,
    characterNotes: characterNotes.trim() || undefined,
    includeAudio,
    includeNegative,
  });

  const handleUseTemplate = () => {
    if (story.trim().length < 10) {
      onToast("Please write at least a short sentence about your story or idea.", "error");
      return;
    }
    setErrorMsg(null);
    const built = buildTemplateStoryboard(currentRequestPayload());
    setResult(built);
    onToast("Instant template prompts created!", "success");
  };

  const handleGenerate = async () => {
    if (story.trim().length < 10) {
      onToast("Please describe your story or idea in at least 10 characters.", "error");
      return;
    }

    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/storyboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(currentRequestPayload()),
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
      onToast("Visual prompts created!", "success");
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
      {/* Calm Intro Header */}
      <section className="rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
        <div className="space-y-1.5 max-w-2xl">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-ink">
            Turn your story into image &amp; video prompts
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Write a simple story or idea below. We&apos;ll break it into ready-to-paste
            scenes and tell you <strong className="text-ink">which AI app to paste them into</strong>.
          </p>
        </div>
      </section>

      {/* Main Split Builder */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* LEFT: Simple Inputs */}
        <section
          aria-label="Story settings"
          className="lg:col-span-5 rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6 space-y-5"
        >
          {/* Step 1: Output type */}
          <div className="space-y-2.5">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#EA580C] text-xs font-bold text-white">
                1
              </span>
              What do you want to make?
            </h3>

            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: "both", label: "Both", icon: <Layers className="h-4 w-4" /> },
                  { id: "video", label: "Video", icon: <Film className="h-4 w-4" /> },
                  { id: "image", label: "Images", icon: <ImageIcon className="h-4 w-4" /> },
                ] as const
              ).map((opt) => {
                const active = outputType === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setOutputType(opt.id)}
                    className={cn(
                      "flex flex-col items-center justify-center gap-1.5 rounded-xl border py-3 px-2 text-xs font-medium transition-colors cursor-pointer",
                      active
                        ? "border-[#EA580C] bg-[#EA580C]/15 text-ink"
                        : "border-border-subtle bg-[#07090B] text-ink-secondary hover:border-border-strong hover:text-ink"
                    )}
                  >
                    <span className={active ? "text-[#FB923C]" : "text-ink-muted"}>
                      {opt.icon}
                    </span>
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Tell your story */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#EA580C] text-xs font-bold text-white">
                  2
                </span>
                Tell your story or idea
              </h3>
              <span className="text-[11px] font-mono text-ink-muted">
                {story.length}/{MAX_STORY_LENGTH}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {STORY_EXAMPLES.map((ex) => (
                <button
                  key={ex.label}
                  type="button"
                  onClick={() => {
                    setStory(ex.story);
                    setOutputType(ex.outputType);
                    setStyle(ex.style);
                    setMood(ex.mood);
                    setAspectRatio(ex.aspectRatio);
                  }}
                  className="rounded-lg border border-border-subtle bg-[#07090B] px-2.5 py-1 text-xs text-ink-secondary hover:border-border-strong hover:text-ink transition-colors cursor-pointer"
                >
                  {ex.label}
                </button>
              ))}
            </div>

            <textarea
              rows={5}
              maxLength={MAX_STORY_LENGTH}
              value={story}
              onChange={(e) => setStory(e.target.value)}
              placeholder="Example: A small wooden coffee cart opening on a misty street at sunrise, warm steam curling out of a ceramic cup..."
              className="w-full rounded-xl border border-border-subtle bg-[#07090B] p-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-[#EA580C]/70 focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20 leading-relaxed resize-y"
            />
          </div>

          {/* Step 3: Where will you paste it? */}
          <div className="space-y-2">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#EA580C] text-xs font-bold text-white">
                3
              </span>
              Which AI app will you paste into?
            </h3>

            <select
              aria-label="Target AI app"
              value={targetTool}
              onChange={(e) => setTargetTool(e.target.value as VisualAIToolId)}
              className="h-11 w-full rounded-xl border border-border-subtle bg-[#07090B] px-3.5 text-sm text-ink focus:border-[#EA580C]/70 focus:outline-none cursor-pointer"
            >
              <option value="universal">Any AI Tool (Works Everywhere)</option>
              <optgroup label="Video AI Apps">
                {videoTools.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Image AI Apps">
                {imageTools.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </optgroup>
            </select>
            <p className="text-xs text-ink-muted">{selectedToolMeta.hint}</p>
          </div>

          {/* Simple Style Controls */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 pt-1">
            <label className="space-y-1.5 text-xs">
              <span className="block font-medium text-ink-secondary">Visual style</span>
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value as VisualStyleId)}
                className="h-10 w-full rounded-lg border border-border-subtle bg-[#07090B] px-3 text-sm text-ink focus:outline-none cursor-pointer"
              >
                {VISUAL_STYLES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1.5 text-xs">
              <span className="block font-medium text-ink-secondary">Lighting mood</span>
              <select
                value={mood}
                onChange={(e) => setMood(e.target.value as VisualMoodId)}
                className="h-10 w-full rounded-lg border border-border-subtle bg-[#07090B] px-3 text-sm text-ink focus:outline-none cursor-pointer"
              >
                {VISUAL_MOODS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1.5 text-xs">
              <span className="block font-medium text-ink-secondary">Shape / size</span>
              <select
                value={aspectRatio}
                onChange={(e) => setAspectRatio(e.target.value as VisualAspectRatio)}
                className="h-10 w-full rounded-lg border border-border-subtle bg-[#07090B] px-3 text-sm text-ink focus:outline-none cursor-pointer"
              >
                {VISUAL_ASPECT_RATIOS.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.label} ({a.useCase})
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1.5 text-xs">
              <span className="block font-medium text-ink-secondary">How many scenes?</span>
              <select
                value={sceneCount}
                onChange={(e) => setSceneCount(Number(e.target.value))}
                className="h-10 w-full rounded-lg border border-border-subtle bg-[#07090B] px-3 text-sm text-ink focus:outline-none cursor-pointer"
              >
                <option value={2}>2 scenes (Quick)</option>
                <option value={3}>3 scenes (Short)</option>
                <option value={4}>4 scenes (Story)</option>
                <option value={5}>5 scenes (Mini-film)</option>
              </select>
            </label>
          </div>

          {/* Optional Details Accordion */}
          <div className="rounded-xl border border-border-subtle bg-[#07090B]/60 overflow-hidden">
            <button
              type="button"
              onClick={() => setShowMore((prev) => !prev)}
              className="flex w-full items-center justify-between px-4 py-3 text-xs font-medium text-ink-secondary hover:text-ink cursor-pointer"
            >
              <span>More options (character look, sound &amp; avoid list)</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-150",
                  showMore && "rotate-180"
                )}
              />
            </button>

            {showMore && (
              <div className="border-t border-border-subtle p-4 space-y-3.5">
                <label className="block space-y-1.5 text-xs">
                  <span className="font-medium text-ink-secondary">
                    Keep your main character / product consistent
                  </span>
                  <input
                    type="text"
                    maxLength={400}
                    value={characterNotes}
                    onChange={(e) => setCharacterNotes(e.target.value)}
                    placeholder="e.g., Elderly man in wool vest, round glasses, warm smile"
                    className="h-10 w-full rounded-lg border border-border-subtle bg-surface px-3 text-sm text-ink placeholder:text-ink-muted focus:outline-none"
                  />
                </label>

                <label className="flex items-center gap-2.5 text-xs text-ink-secondary cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={includeAudio}
                    onChange={(e) => setIncludeAudio(e.target.checked)}
                    className="h-4 w-4 rounded accent-[#EA580C]"
                  />
                  Include sound &amp; music ideas (for video)
                </label>

                <label className="flex items-center gap-2.5 text-xs text-ink-secondary cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={includeNegative}
                    onChange={(e) => setIncludeNegative(e.target.checked)}
                    className="h-4 w-4 rounded accent-[#EA580C]"
                  />
                  Include &ldquo;what to avoid&rdquo; quality list
                </label>
              </div>
            )}
          </div>

          {/* Primary Actions */}
          <div className="space-y-2.5 pt-1">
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
              Create Visual Prompts
            </Button>

            <button
              type="button"
              disabled={loading}
              onClick={handleUseTemplate}
              className="w-full rounded-xl border border-border-subtle bg-[#07090B] py-2.5 text-xs font-medium text-ink-secondary hover:border-border-strong hover:text-ink transition-colors cursor-pointer"
            >
              Use instant template (works without AI key)
            </button>
          </div>
        </section>

        {/* RIGHT: Clean Storyboard Results */}
        <section
          aria-label="Generated visual prompts"
          className="lg:col-span-7 space-y-4 min-h-[460px]"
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
                    Building your scenes...
                  </p>
                  <p className="text-sm text-ink-secondary">
                    Writing consistent image &amp; video prompts for {selectedToolMeta.shortLabel}.
                  </p>
                </div>
              </motion.div>
            )}

            {!loading && !result && (
              <motion.div
                key="sb-empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl border border-border-subtle bg-surface p-10 sm:p-14 flex flex-col items-center justify-center text-center gap-3"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border-subtle bg-[#07090B] text-[#FB923C]">
                  <Film className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-semibold text-ink">
                  Your scene prompts will appear here
                </h3>
                <p className="max-w-md text-sm text-ink-secondary leading-relaxed">
                  Type a story on the left (or tap one of the example stories), choose
                  your AI app, and click <strong>Create Visual Prompts</strong>. You&apos;ll
                  get ready-to-copy prompts for every scene plus where to paste them.
                </p>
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
                {/* Result Header */}
                <div className="rounded-2xl border border-border-subtle bg-surface p-5 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant={result.sourceMode === "ai" ? "success" : "warning"}>
                          {result.sourceMode === "ai" ? "AI Generated" : "Instant Template"}
                        </Badge>
                        <span className="text-xs text-ink-muted">
                          {result.scenes.length} scenes &middot; {aspectRatio}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-ink">
                        {result.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          downloadPromptFile({
                            title: result.title,
                            enhancedPrompt: allText,
                            mode: "storyboard",
                            platform: targetTool,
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
                            mode: "storyboard",
                            platform: targetTool,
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
                        onClick={() => void handleCopy("all", allText, "All scenes")}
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

                  {/* Where to paste recommendation cards */}
                  <div className="space-y-2 pt-2 border-t border-border-subtle/70">
                    <div className="text-xs font-semibold text-ink">
                      Best AI apps to paste these into:
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {result.recommendations.map((rec) => (
                        <div
                          key={`${rec.toolId}-${rec.role}`}
                          className="rounded-xl border border-border-subtle bg-[#07090B] p-3 space-y-1"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-medium text-[#FB923C]">
                              {rec.role}
                            </span>
                            {rec.url && (
                              <a
                                href={rec.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${rec.label}`}
                                className="text-ink-muted hover:text-ink"
                              >
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            )}
                          </div>
                          <div className="text-sm font-semibold text-ink">
                            {rec.label}
                          </div>
                          <p className="text-xs text-ink-secondary leading-snug">
                            {rec.reason}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Style Consistency Anchor */}
                  <div className="rounded-xl border border-border-subtle bg-[#07090B] p-3.5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-ink">
                        Consistency guide (keeps every scene matching)
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          void handleCopy("anchor", result.styleAnchor, "Consistency guide")
                        }
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#FB923C] hover:underline cursor-pointer"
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
                      className="rounded-2xl border border-border-subtle bg-surface p-5 space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="rounded-full bg-[#EA580C]/18 px-2.5 py-0.5 text-xs font-semibold text-[#FB923C]">
                              Scene {scene.sceneNumber}
                            </span>
                            <h4 className="text-base font-semibold text-ink">
                              {scene.label}
                            </h4>
                          </div>
                          <p className="text-xs sm:text-sm text-ink-secondary">
                            {scene.summary}
                          </p>
                        </div>
                        <span className="rounded-lg border border-border-subtle bg-[#07090B] px-2.5 py-1 text-xs font-mono text-ink-secondary">
                          {scene.duration}
                        </span>
                      </div>

                      {scene.imagePrompt && (
                        <div className="rounded-xl border border-border-subtle bg-[#07090B] p-4 space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                              <ImageIcon className="h-3.5 w-3.5 text-[#F97316]" />
                              Image Prompt
                            </span>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  onSendToImprover(
                                    scene.imagePrompt ?? "",
                                    `Scene ${scene.sceneNumber} Image Prompt`
                                  )
                                }
                                className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-[#FB923C] cursor-pointer"
                              >
                                <Wand2 className="h-3 w-3" />
                                Improve
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  void handleCopy(
                                    `img-${scene.sceneNumber}`,
                                    scene.imagePrompt ?? "",
                                    `Scene ${scene.sceneNumber} image prompt`
                                  )
                                }
                                className="inline-flex items-center gap-1 rounded-lg bg-elevated px-2.5 py-1 text-xs font-medium text-ink hover:bg-[#EA580C] hover:text-white transition-colors cursor-pointer"
                              >
                                {copiedKey === `img-${scene.sceneNumber}` ? (
                                  <Check className="h-3 w-3" />
                                ) : (
                                  <Copy className="h-3 w-3" />
                                )}
                                {copiedKey === `img-${scene.sceneNumber}` ? "Copied" : "Copy"}
                              </button>
                            </div>
                          </div>
                          <p className="text-xs sm:text-sm text-ink leading-relaxed">
                            {scene.imagePrompt}
                          </p>
                        </div>
                      )}

                      {scene.videoPrompt && (
                        <div className="rounded-xl border border-border-subtle bg-[#07090B] p-4 space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                              <Film className="h-3.5 w-3.5 text-[#F43F5E]" />
                              Video Prompt
                            </span>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  onSendToImprover(
                                    scene.videoPrompt ?? "",
                                    `Scene ${scene.sceneNumber} Video Prompt`
                                  )
                                }
                                className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-[#FB923C] cursor-pointer"
                              >
                                <Wand2 className="h-3 w-3" />
                                Improve
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  void handleCopy(
                                    `vid-${scene.sceneNumber}`,
                                    scene.videoPrompt ?? "",
                                    `Scene ${scene.sceneNumber} video prompt`
                                  )
                                }
                                className="inline-flex items-center gap-1 rounded-lg bg-elevated px-2.5 py-1 text-xs font-medium text-ink hover:bg-[#EA580C] hover:text-white transition-colors cursor-pointer"
                              >
                                {copiedKey === `vid-${scene.sceneNumber}` ? (
                                  <Check className="h-3 w-3" />
                                ) : (
                                  <Copy className="h-3 w-3" />
                                )}
                                {copiedKey === `vid-${scene.sceneNumber}` ? "Copied" : "Copy"}
                              </button>
                            </div>
                          </div>
                          <p className="text-xs sm:text-sm text-ink leading-relaxed">
                            {scene.videoPrompt}
                          </p>
                          {scene.audioCue && (
                            <p className="inline-flex items-center gap-1.5 text-xs text-ink-secondary pt-1">
                              <Volume2 className="h-3.5 w-3.5 text-ink-muted shrink-0" />
                              Sound idea: {scene.audioCue}
                            </p>
                          )}
                        </div>
                      )}

                      {scene.negativePrompt && (
                        <p className="text-xs text-ink-muted">
                          <strong className="text-ink-secondary">Avoid:</strong>{" "}
                          {scene.negativePrompt}
                        </p>
                      )}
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
