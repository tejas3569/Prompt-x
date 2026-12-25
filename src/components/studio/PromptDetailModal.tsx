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
  getRelatedPrompts,
  interpolatePromptVariables,
} from "@/lib/prompts/catalog";
import {
  adaptPromptForLLM,
  CATEGORY_META_BY_ID,
  LLM_META_BY_ID,
  PROMPT_LIBRARY_LLMS,
  TOOL_META_BY_ID,
} from "@/lib/prompts/config";
import { cn } from "@/lib/utils/cn";
import { copyTextToClipboard, downloadPromptFile } from "@/lib/utils/export";
import type { LibraryPrompt, PromptLibraryLLM } from "@/types/prompt-library";

interface PromptDetailModalProps {
  prompt: LibraryPrompt | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (promptId: string) => void;
  onOpenInEnhancer: (prompt: LibraryPrompt, resolvedText: string, targetLlm: PromptLibraryLLM | "original") => void;
  onSelectRelated: (prompt: LibraryPrompt) => void;
  onToast: (message: string, type?: "success" | "error" | "info") => void;
}

/**
 * Renders prompt text with `{{variable}}` placeholders subtly highlighted
 * when unfilled so users can spot required customization slots at a glance.
 */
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

  // Escape key dismissal + lock background scroll while open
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
        <PromptDetailModalBody
          key={prompt.id}
          {...props}
          prompt={prompt}
        />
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
  const [varValues, setVarValues] = useState<Record<string, string>>(() => {
    const defaults: Record<string, string> = {};
    for (const v of prompt.variables) {
      defaults[v.key] = v.defaultValue ?? "";
    }
    return defaults;
  });
  const [copied, setCopied] = useState(false);

  const fallbackDefaults = useMemo(() => {
    const out: Record<string, string> = {};
    for (const v of prompt.variables) {
      if (v.defaultValue) out[v.key] = v.defaultValue;
    }
    return out;
  }, [prompt]);

  const resolvedPrompt = useMemo(() => {
    const filled = interpolatePromptVariables(prompt.prompt, varValues, fallbackDefaults);
    return adaptPromptForLLM(filled, targetLlm, {
      title: prompt.title,
      category: prompt.category,
    });
  }, [prompt, varValues, fallbackDefaults, targetLlm]);

  const related = useMemo(() => getRelatedPrompts(prompt, 3), [prompt]);

  const tokenEstimate = useMemo(
    () => estimatePromptTokens(resolvedPrompt),
    [resolvedPrompt]
  );

  const wordCount = useMemo(
    () => (resolvedPrompt.trim() ? resolvedPrompt.trim().split(/\s+/).length : 0),
    [resolvedPrompt]
  );

  const unfilledCount = useMemo(() => {
    const matches = resolvedPrompt.match(/\{\{\s*[a-zA-Z0-9_-]+\s*\}\}/g);
    return matches ? new Set(matches).size : 0;
  }, [resolvedPrompt]);

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(resolvedPrompt);
    if (ok) {
      setCopied(true);
      onToast(
        targetLlm === "original"
          ? "Prompt copied to clipboard."
          : `Prompt copied (${LLM_META_BY_ID[targetLlm].label}-adapted).`,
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="prompt-modal-title"
        >
          <motion.div
            key={prompt.id}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl shadow-black/70 ring-1 ring-[#EA580C]/15"
          >
            {/* Top accent hairline */}
            <div className="h-[2px] w-full bg-[#EA580C] shrink-0" aria-hidden="true" />

            {/* Modal Chrome Bar */}
            <div className="flex items-center justify-between gap-3 border-b border-border-subtle bg-[#07090B] px-4 py-3 sm:px-5 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <WindowDots />
                <span className="truncate text-xs font-mono text-ink-secondary">
                  prompt-library / {CATEGORY_META_BY_ID[prompt.category].shortLabel.toLowerCase()} / {prompt.slug}
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleSave(prompt.id)}
                  className={cn(
                    "inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors cursor-pointer",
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

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
              {/* Header Info */}
              <div className="space-y-2.5">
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

              {/* LLM Format Adapter Bar */}
              <div className="rounded-xl border border-border-subtle bg-[#07090B]/80 p-3 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                    <Sparkles className="h-3.5 w-3.5 text-[#EA580C]" />
                    Adapt Format for Target LLM
                  </span>
                  <span className="text-[11px] text-ink-muted">
                    {targetLlm === "original"
                      ? "Showing original template structure"
                      : LLM_META_BY_ID[targetLlm].tagline}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setTargetLlm("original")}
                    className={cn(
                      "rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                      targetLlm === "original"
                        ? "border-[#EA580C] bg-[#EA580C] text-white"
                        : "border-border-subtle bg-elevated/60 text-ink-secondary hover:text-ink hover:border-border-strong"
                    )}
                  >
                    Original
                  </button>
                  {PROMPT_LIBRARY_LLMS.map((llm) => {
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
                              : "border-border-subtle/60 bg-surface text-ink-muted hover:text-ink-secondary"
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

              {/* Split Workspace: Variables (optional) + Live Prompt Preview */}
              <div
                className={cn(
                  "grid grid-cols-1 gap-4",
                  prompt.variables.length > 0 && "lg:grid-cols-12"
                )}
              >
                {prompt.variables.length > 0 && (
                  <div className="lg:col-span-5 rounded-xl border border-border-subtle bg-elevated/35 p-4 space-y-3.5 h-fit">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink">
                        <SlidersHorizontal className="h-3.5 w-3.5 text-[#D97706]" />
                        Fill Variables ({prompt.variables.length})
                      </span>
                      <div className="flex items-center gap-1.5">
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

                    <div className="space-y-3">
                      {prompt.variables.map((v) => (
                        <div key={v.key} className="space-y-1">
                          <label
                            htmlFor={`var-${v.key}`}
                            className="flex items-center justify-between text-xs font-medium text-ink-secondary"
                          >
                            <span>{v.label}</span>
                            <code className="font-mono text-[10px] text-[#FB923C]">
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
                              className="w-full rounded-lg border border-border-subtle bg-[#07090B] px-3 py-2 text-xs text-ink placeholder:text-ink-muted focus:border-[#EA580C]/70 focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20 resize-y"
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
                              className="w-full rounded-lg border border-border-subtle bg-[#07090B] px-3 py-2 text-xs text-ink placeholder:text-ink-muted focus:border-[#EA580C]/70 focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div
                  className={cn(
                    "flex flex-col rounded-xl border border-border-subtle bg-[#07090B] overflow-hidden",
                    prompt.variables.length > 0 && "lg:col-span-7"
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-elevated/45 px-3.5 py-2 text-[11px] font-mono text-ink-muted">
                    <span className="text-ink-secondary">
                      Live Prompt Preview
                      {targetLlm !== "original" ? ` · ${LLM_META_BY_ID[targetLlm].label}` : ""}
                    </span>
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

                  <pre className="flex-1 max-h-[420px] overflow-y-auto whitespace-pre-wrap break-words p-4 font-mono text-xs sm:text-[13px] text-ink leading-relaxed">
                    {renderHighlightedPrompt(resolvedPrompt)}
                  </pre>
                </div>
              </div>

              {/* Pro Tip */}
              {prompt.proTip && (
                <div className="rounded-xl border border-[#D97706]/30 bg-[#D97706]/10 p-3.5 flex items-start gap-2.5">
                  <Lightbulb className="h-4 w-4 text-[#FBBF24] shrink-0 mt-0.5" />
                  <div className="text-xs text-ink-secondary leading-relaxed">
                    <span className="font-semibold text-[#FDE68A]">Pro Tip: </span>
                    {prompt.proTip}
                  </div>
                </div>
              )}

              {/* Related Prompts */}
              {related.length > 0 && (
                <div className="pt-2 space-y-2.5 border-t border-border-subtle">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Related Prompts
                  </h3>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {related.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelectRelated(item)}
                        className="group rounded-xl border border-border-subtle bg-elevated/40 p-3 text-left transition-colors hover:border-border-strong hover:bg-elevated/80 cursor-pointer space-y-1"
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

            {/* Sticky Action Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-border-subtle bg-[#07090B] px-4 py-3 sm:px-5 shrink-0">
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-ink-muted">
                <span>By {prompt.author}</span>
                <span>·</span>
                <span>{prompt.source === "community-cc0" ? "CC0-1.0 Public Domain" : "Original Skillwick Template"}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    downloadPromptFile({
                      title: prompt.title,
                      enhancedPrompt: resolvedPrompt,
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
                      enhancedPrompt: resolvedPrompt,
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
                  onClick={() => onOpenInEnhancer(prompt, resolvedPrompt, targetLlm)}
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
                      Copy Prompt
                    </>
                  )}
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
  );
}
