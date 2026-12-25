"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bookmark,
  Check,
  Copy,
  FileCode2,
  FileText,
  Lightbulb,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Wand2,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { WindowDots } from "@/components/ui/MotionPrimitives";
import {
  estimatePromptTokens,
  formatPromptForCopy,
  getRelatedPrompts,
  interpolatePromptVariables,
} from "@/lib/prompts/catalog";
import {
  adaptPromptForLLM,
  applyPromptModifiers,
  CATEGORY_META_BY_ID,
  LLM_META_BY_ID,
  PROMPT_LIBRARY_LLMS,
  PROMPT_MODIFIERS,
  TOOL_META_BY_ID,
} from "@/lib/prompts/config";
import { cn } from "@/lib/utils/cn";
import { copyTextToClipboard, downloadPromptFile } from "@/lib/utils/export";
import type {
  LibraryPrompt,
  PromptLibraryLLM,
  PromptModifierId,
} from "@/types/prompt-library";

interface PromptDetailModalProps {
  prompt: LibraryPrompt | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (promptId: string) => void;
  onOpenInEnhancer: (
    prompt: LibraryPrompt,
    resolvedText: string,
    targetLlm: PromptLibraryLLM | "original"
  ) => void;
  onSelectRelated: (prompt: LibraryPrompt) => void;
  onToast: (message: string, type?: "success" | "error" | "info") => void;
}

function renderHighlightedPrompt(text: string): React.ReactNode {
  const parts = text.split(/(\{\{\s*[a-zA-Z0-9_-]+\s*\}\})/g);
  return parts.map((part, idx) => {
    if (/^\{\{\s*[a-zA-Z0-9_-]+\s*\}\}$/.test(part)) {
      return (
        <span
          key={idx}
          className="inline-block rounded-md border border-[#EA580C]/45 bg-[#EA580C]/15 px-1.5 py-0.5 font-mono text-[11px] font-medium text-[#FB923C]"
        >
          {part}
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function PromptDetailModal(props: PromptDetailModalProps) {
  const { prompt, onClose } = props;

  useEffect(() => {
    if (!prompt) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [prompt, onClose]);

  return (
    <AnimatePresence>
      {prompt && (
        <PromptDetailModalBody key={prompt.id} {...props} prompt={prompt} />
      )}
    </AnimatePresence>
  );
}

function PromptDetailModalBody({
  prompt,
  isSaved,
  onClose,
  onToggleSave,
  onOpenInEnhancer,
  onSelectRelated,
  onToast,
}: Omit<PromptDetailModalProps, "prompt"> & { prompt: LibraryPrompt }) {
  const [targetLlm, setTargetLlm] = useState<PromptLibraryLLM | "original">("original");
  const [modifiers, setModifiers] = useState<PromptModifierId[]>([]);
  const [copyFormat, setCopyFormat] = useState<"plain" | "markdown" | "json">("plain");
  const [varValues, setVarValues] = useState<Record<string, string>>(() => {
    const defaults: Record<string, string> = {};
    for (const v of prompt.variables) {
      defaults[v.key] = v.defaultValue ?? "";
    }
    return defaults;
  });
  const [copied, setCopied] = useState(false);

  const textLlms = useMemo(
    () => PROMPT_LIBRARY_LLMS.filter((l) => l.kind === "text"),
    []
  );
  const mediaLlms = useMemo(
    () => PROMPT_LIBRARY_LLMS.filter((l) => l.kind === "media"),
    []
  );

  const fallbackDefaults = useMemo(() => {
    const out: Record<string, string> = {};
    for (const v of prompt.variables) {
      if (v.defaultValue) out[v.key] = v.defaultValue;
    }
    return out;
  }, [prompt]);

  const rawResolvedPrompt = useMemo(() => {
    const filled = interpolatePromptVariables(prompt.prompt, varValues, fallbackDefaults);
    const modified = applyPromptModifiers(filled, modifiers);
    return adaptPromptForLLM(modified, targetLlm, {
      title: prompt.title,
      category: prompt.category,
    });
  }, [prompt, varValues, fallbackDefaults, modifiers, targetLlm]);

  const formattedOutput = useMemo(
    () =>
      formatPromptForCopy(rawResolvedPrompt, copyFormat, {
        title: prompt.title,
        category: prompt.category,
        llm: targetLlm === "original" ? prompt.primaryLlm : targetLlm,
      }),
    [rawResolvedPrompt, copyFormat, prompt, targetLlm]
  );

  const related = useMemo(() => getRelatedPrompts(prompt, 3), [prompt]);

  const tokenEstimate = useMemo(
    () => estimatePromptTokens(rawResolvedPrompt),
    [rawResolvedPrompt]
  );

  const wordCount = useMemo(
    () => (rawResolvedPrompt.trim() ? rawResolvedPrompt.trim().split(/\s+/).length : 0),
    [rawResolvedPrompt]
  );

  const unfilledCount = useMemo(() => {
    const matches = rawResolvedPrompt.match(/\{\{\s*[a-zA-Z0-9_-]+\s*\}\}/g);
    return matches ? new Set(matches).size : 0;
  }, [rawResolvedPrompt]);

  const toggleModifier = (id: PromptModifierId) => {
    setModifiers((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(formattedOutput);
    if (ok) {
      setCopied(true);
      const label =
        copyFormat === "json"
          ? "JSON payload"
          : copyFormat === "markdown"
            ? "Markdown prompt"
            : "Prompt";
      onToast(
        targetLlm === "original"
          ? `${label} copied to clipboard.`
          : `${label} copied (${LLM_META_BY_ID[targetLlm].shortLabel}-adapted).`,
        "success"
      );
      window.setTimeout(() => setCopied(false), 1800);
    } else {
      onToast("Could not copy automatically. Please select and copy.", "error");
    }
  };

  const handleResetVars = () => {
    const defaults: Record<string, string> = {};
    for (const v of prompt.variables) {
      defaults[v.key] = v.defaultValue ?? "";
    }
    setVarValues(defaults);
  };

  const handleClearVars = () => {
    const empty: Record<string, string> = {};
    for (const v of prompt.variables) {
      empty[v.key] = "";
    }
    setVarValues(empty);
  };

  return (
    <motion.div
      key="prompt-detail-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="prompt-modal-title"
    >
      <motion.div
        key={prompt.id}
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.985 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl shadow-black/75 ring-1 ring-[#EA580C]/15"
      >
        <div className="h-[2px] w-full bg-[#EA580C] shrink-0" aria-hidden="true" />

        {/* Chrome Header */}
        <div className="flex items-center justify-between gap-3 border-b border-border-subtle bg-[#07090B] px-5 py-3.5 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <WindowDots />
            <span className="truncate text-xs font-mono text-ink-secondary">
              prompts / {CATEGORY_META_BY_ID[prompt.category].shortLabel.toLowerCase()} /{" "}
              {prompt.slug}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(prompt.id)}
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors cursor-pointer",
                isSaved
                  ? "border-[#EA580C]/50 bg-[#EA580C]/15 text-[#FB923C]"
                  : "border-border-subtle bg-elevated/60 text-ink-secondary hover:text-ink hover:border-border-strong"
              )}
              aria-label={isSaved ? "Remove bookmark" : "Bookmark prompt"}
            >
              <Bookmark className={cn("h-3.5 w-3.5", isSaved && "fill-current")} />
              <span className="hidden sm:inline">{isSaved ? "Saved" : "Save"}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close prompt preview"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-elevated/60 text-ink-secondary hover:text-ink hover:border-border-strong transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
          {/* Title & Metadata */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={prompt.source === "skillwick" ? "accent" : "outline"}>
                {prompt.sourceLabel}
              </Badge>
              <Badge variant="default">
                {CATEGORY_META_BY_ID[prompt.category].label}
              </Badge>
              <Badge variant="outline">{prompt.difficulty}</Badge>
              {prompt.tools.map((toolId) => (
                <span
                  key={toolId}
                  className="rounded-md border border-border-subtle bg-elevated/60 px-2 py-0.5 text-[11px] font-medium text-ink-secondary"
                >
                  {TOOL_META_BY_ID[toolId].shortLabel}
                </span>
              ))}
            </div>
            <h2
              id="prompt-modal-title"
              className="text-xl sm:text-2xl font-bold tracking-tight text-ink"
            >
              {prompt.title}
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed max-w-3xl">
              {prompt.summary}
            </p>
          </div>

          {/* Model Adapter & Remix Controls — Cleanly separated! */}
          <div className="rounded-2xl border border-border-subtle bg-[#07090B]/90 p-4 sm:p-5 space-y-5">
            {/* Target Model Row */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                  <Sparkles className="h-3.5 w-3.5 text-[#EA580C]" />
                  Adapt for AI Model
                </span>
                <span className="text-[11px] text-ink-muted">
                  {targetLlm === "original"
                    ? "Original template structure"
                    : LLM_META_BY_ID[targetLlm].tagline}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTargetLlm("original")}
                  className={cn(
                    "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                    targetLlm === "original"
                      ? "border-[#EA580C] bg-[#EA580C] text-white"
                      : "border-border-subtle bg-elevated/60 text-ink-secondary hover:text-ink hover:border-border-strong"
                  )}
                >
                  Original
                </button>
                {textLlms.map((llm) => {
                  const active = targetLlm === llm.id;
                  const recommended = prompt.llms.includes(llm.id);
                  return (
                    <button
                      key={llm.id}
                      type="button"
                      onClick={() => setTargetLlm(llm.id)}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                        active
                          ? "border-[#EA580C] bg-[#EA580C]/20 text-ink"
                          : recommended
                            ? "border-border-subtle bg-elevated/60 text-ink-secondary hover:text-ink hover:border-border-strong"
                            : "border-border-subtle/50 bg-surface text-ink-muted hover:text-ink-secondary"
                      )}
                    >
                      <span
                        className="h-2 w-2 rounded-full shrink-0"
                        style={{ backgroundColor: llm.accentHex }}
                      />
                      {llm.shortLabel}
                    </button>
                  );
                })}
                <span className="hidden sm:inline-block h-4 w-px bg-border-strong mx-0.5" aria-hidden="true" />
                {mediaLlms.map((llm) => {
                  const active = targetLlm === llm.id;
                  return (
                    <button
                      key={llm.id}
                      type="button"
                      onClick={() => setTargetLlm(llm.id)}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                        active
                          ? "border-[#EA580C] bg-[#EA580C]/20 text-ink"
                          : "border-border-subtle bg-elevated/45 text-ink-secondary hover:text-ink hover:border-border-strong"
                      )}
                    >
                      <span
                        className="h-2 w-2 rounded-full shrink-0"
                        style={{ backgroundColor: llm.accentHex }}
                      />
                      {llm.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Prompt Remix Modifiers Row */}
            <div className="border-t border-border-subtle/80 pt-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                  Quick Remix Tweaks
                </span>
                {modifiers.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setModifiers([])}
                    className="text-[11px] text-[#FB923C] hover:underline cursor-pointer"
                  >
                    Reset tweaks
                  </button>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {PROMPT_MODIFIERS.map((mod) => {
                  const active = modifiers.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => toggleModifier(mod.id)}
                      className={cn(
                        "rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer",
                        active
                          ? "border-[#D97706] bg-[#D97706]/20 text-[#FDE68A]"
                          : "border-border-subtle bg-surface text-ink-secondary hover:text-ink hover:border-border-strong"
                      )}
                    >
                      {active ? "✓ " : "+ "}
                      {mod.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Variables + Live Preview */}
          <div
            className={cn(
              "grid grid-cols-1 gap-5",
              prompt.variables.length > 0 && "lg:grid-cols-12"
            )}
          >
            {prompt.variables.length > 0 && (
              <div className="lg:col-span-5 rounded-2xl border border-border-subtle bg-elevated/35 p-4 sm:p-5 space-y-4 h-fit">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-[#D97706]" />
                    Variables ({prompt.variables.length})
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleClearVars}
                      className="text-[11px] text-ink-muted hover:text-ink transition-colors cursor-pointer"
                    >
                      Clear
                    </button>
                    <span className="text-border-strong">·</span>
                    <button
                      type="button"
                      onClick={handleResetVars}
                      className="inline-flex items-center gap-1 text-[11px] text-ink-secondary hover:text-ink transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Defaults
                    </button>
                  </div>
                </div>

                <div className="space-y-3.5">
                  {prompt.variables.map((v) => (
                    <div key={v.key} className="space-y-1.5">
                      <label
                        htmlFor={`var-${v.key}`}
                        className="flex items-center justify-between gap-2 text-xs font-medium text-ink-secondary"
                      >
                        <span className="truncate">{v.label}</span>
                        <code className="font-mono text-[10px] text-[#FB923C] shrink-0">
                          {`{{${v.key}}}`}
                        </code>
                      </label>
                      {v.multiline ? (
                        <textarea
                          id={`var-${v.key}`}
                          rows={3}
                          value={varValues[v.key] ?? ""}
                          onChange={(e) =>
                            setVarValues((prev) => ({
                              ...prev,
                              [v.key]: e.target.value,
                            }))
                          }
                          placeholder={v.placeholder}
                          className="w-full rounded-xl border border-border-subtle bg-[#07090B] px-3 py-2 text-xs text-ink placeholder:text-ink-muted focus:border-[#EA580C]/70 focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20 resize-y"
                        />
                      ) : (
                        <input
                          id={`var-${v.key}`}
                          type="text"
                          value={varValues[v.key] ?? ""}
                          onChange={(e) =>
                            setVarValues((prev) => ({
                              ...prev,
                              [v.key]: e.target.value,
                            }))
                          }
                          placeholder={v.placeholder}
                          className="w-full rounded-xl border border-border-subtle bg-[#07090B] px-3 py-2 text-xs text-ink placeholder:text-ink-muted focus:border-[#EA580C]/70 focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div
              className={cn(
                "flex flex-col rounded-2xl border border-border-subtle bg-[#07090B] overflow-hidden",
                prompt.variables.length > 0 && "lg:col-span-7"
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-elevated/45 px-4 py-2.5 text-[11px] font-mono text-ink-muted">
                <div className="flex items-center gap-1 rounded-lg border border-border-subtle bg-[#07090B] p-0.5">
                  {(["plain", "markdown", "json"] as const).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setCopyFormat(fmt)}
                      className={cn(
                        "rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide transition-colors cursor-pointer",
                        copyFormat === fmt
                          ? "bg-elevated text-ink"
                          : "text-ink-muted hover:text-ink-secondary"
                      )}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  {unfilledCount > 0 && (
                    <span className="rounded bg-[#EA580C]/15 px-1.5 py-0.5 text-[#FB923C]">
                      {unfilledCount} unfilled
                    </span>
                  )}
                  <span>{wordCount} words</span>
                  <span>·</span>
                  <span>~{tokenEstimate} tokens</span>
                </div>
              </div>

              <pre className="flex-1 max-h-[430px] overflow-y-auto whitespace-pre-wrap break-words p-5 font-mono text-xs sm:text-[13px] text-ink leading-relaxed">
                {copyFormat === "plain"
                  ? renderHighlightedPrompt(formattedOutput)
                  : formattedOutput}
              </pre>
            </div>
          </div>

          {/* Pro Tip */}
          {prompt.proTip && (
            <div className="rounded-xl border border-[#D97706]/30 bg-[#D97706]/10 p-4 flex items-start gap-3">
              <Lightbulb className="h-4 w-4 text-[#FBBF24] shrink-0 mt-0.5" />
              <div className="text-xs text-ink-secondary leading-relaxed">
                <span className="font-semibold text-[#FDE68A]">Pro Tip: </span>
                {prompt.proTip}
              </div>
            </div>
          )}

          {/* Related Prompts */}
          {related.length > 0 && (
            <div className="pt-4 space-y-3 border-t border-border-subtle">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Related Prompts
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {related.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectRelated(item)}
                    className="group rounded-xl border border-border-subtle bg-elevated/40 p-3.5 text-left transition-colors hover:border-border-strong hover:bg-elevated/80 cursor-pointer space-y-1.5"
                  >
                    <div className="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                      {CATEGORY_META_BY_ID[item.category].shortLabel}
                    </div>
                    <div className="text-xs font-semibold text-ink group-hover:text-[#FB923C] transition-colors line-clamp-1">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-ink-secondary line-clamp-2 leading-snug">
                      {item.summary}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle bg-[#07090B] px-5 py-3.5 shrink-0">
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-ink-muted">
            <span>By {prompt.author}</span>
            <span>·</span>
            <span>
              {prompt.source === "community-cc0"
                ? "CC0-1.0 Public Domain"
                : "Original Skillwick Template"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                downloadPromptFile({
                  title: prompt.title,
                  enhancedPrompt: rawResolvedPrompt,
                  mode: prompt.category,
                  platform: targetLlm === "original" ? prompt.primaryLlm : targetLlm,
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
                  title: prompt.title,
                  enhancedPrompt: rawResolvedPrompt,
                  mode: prompt.category,
                  platform: targetLlm === "original" ? prompt.primaryLlm : targetLlm,
                  format: "txt",
                })
              }
            >
              <FileText className="h-3.5 w-3.5" />
              .txt
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => onOpenInEnhancer(prompt, rawResolvedPrompt, targetLlm)}
            >
              <Wand2 className="h-3.5 w-3.5 text-[#EA580C]" />
              Open in Enhancer
            </Button>
            <Button size="sm" variant="primary" onClick={() => void handleCopy()}>
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy {copyFormat === "json" ? "JSON" : copyFormat === "markdown" ? "MD" : "Prompt"}
                </>
              )}
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
