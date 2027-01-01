"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bookmark,
  Check,
  ChevronDown,
  Copy,
  FileCode2,
  FileText,
  Lightbulb,
  RotateCcw,
  Wand2,
  X,
} from "lucide-react";
import { SkillwickBotAvatar } from "@/components/motion/SkillwickBotAvatar";
import { Button } from "@/components/ui/Button";
import {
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
  const [showMoreOptions, setShowMoreOptions] = useState(false);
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

  const hasBlanks = prompt.variables.length > 0;
  const stepAppNumber = hasBlanks ? 2 : 1;
  const stepCopyNumber = hasBlanks ? 3 : 2;

  const toggleModifier = (id: PromptModifierId) => {
    setModifiers((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(formattedOutput);
    if (ok) {
      setCopied(true);
      onToast("Copied! Paste it into your AI app.", "success");
      window.setTimeout(() => setCopied(false), 1800);
    } else {
      onToast("Could not copy automatically. Please select the text and copy.", "error");
    }
  };

  const handleResetVars = () => {
    const defaults: Record<string, string> = {};
    for (const v of prompt.variables) {
      defaults[v.key] = v.defaultValue ?? "";
    }
    setVarValues(defaults);
  };

  return (
    <motion.div
      key="prompt-detail-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#231812]/55 p-3 sm:p-6 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="prompt-modal-title"
    >
      <motion.div
        key={prompt.id}
        initial={{ opacity: 0, y: 14, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.99 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-[0_24px_60px_-16px_rgba(66,41,24,0.32)]"
      >
        {/* Clean Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border-subtle px-5 py-4 sm:px-7 sm:py-5 shrink-0">
          <div className="flex items-start gap-3 min-w-0">
            <div className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-[#EFE2D3]">
              <SkillwickBotAvatar
                type="clover"
                color="#EA580C"
                size={28}
                state="default"
                glasses="round"
                label="Prompt helper bot"
              />
            </div>
            <div className="space-y-1 min-w-0">
              <div className="text-xs font-medium text-[#B83B07]">
                {CATEGORY_META_BY_ID[prompt.category].label}
              </div>
              <h2
                id="prompt-modal-title"
                className="text-lg sm:text-xl font-bold tracking-tight text-ink"
              >
                {prompt.title}
              </h2>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {prompt.summary}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(prompt.id)}
              aria-label={isSaved ? "Remove from Saved" : "Save prompt"}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-xl border transition-colors cursor-pointer",
                isSaved
                  ? "border-[#C2410C]/50 bg-[#C2410C]/15 text-[#B83B07]"
                  : "border-border-subtle bg-[#EFE2D3] text-ink-secondary hover:text-ink"
              )}
            >
              <Bookmark className={cn("h-4 w-4", isSaved && "fill-current")} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-[#EFE2D3] text-ink-secondary hover:text-ink transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Simple Numbered Steps */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
          {/* Step 1: Fill in the blanks (only if prompt has them) */}
          {hasBlanks && (
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-2.5 text-sm font-semibold text-ink">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C2410C] text-xs font-bold text-white">
                    1
                  </span>
                  Fill in the blanks
                </h3>
                <button
                  type="button"
                  onClick={handleResetVars}
                  className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-ink transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset examples
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 rounded-2xl border border-border-subtle bg-[#EFE2D3] p-4">
                {prompt.variables.map((v) => (
                  <label
                    key={v.key}
                    className={cn("space-y-1.5", v.multiline && "sm:col-span-2")}
                  >
                    <span className="block text-xs font-medium text-ink-secondary">
                      {v.label}
                    </span>
                    {v.multiline ? (
                      <textarea
                        rows={3}
                        value={varValues[v.key] ?? ""}
                        onChange={(e) =>
                          setVarValues((prev) => ({
                            ...prev,
                            [v.key]: e.target.value,
                          }))
                        }
                        placeholder={v.placeholder}
                        className="w-full rounded-xl border border-border-subtle bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-[#C2410C]/70 focus:outline-none focus:ring-2 focus:ring-[#C2410C]/20 resize-y"
                      />
                    ) : (
                      <input
                        type="text"
                        value={varValues[v.key] ?? ""}
                        onChange={(e) =>
                          setVarValues((prev) => ({
                            ...prev,
                            [v.key]: e.target.value,
                          }))
                        }
                        placeholder={v.placeholder}
                        className="w-full rounded-xl border border-border-subtle bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-[#C2410C]/70 focus:outline-none focus:ring-2 focus:ring-[#C2410C]/20"
                      />
                    )}
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Choose your AI app (simple dropdown!) */}
          <div className="space-y-2.5">
            <h3 className="flex items-center gap-2.5 text-sm font-semibold text-ink">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C2410C] text-xs font-bold text-white">
                {stepAppNumber}
              </span>
              Which AI app are you using?
            </h3>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <select
                aria-label="Choose your AI app"
                value={targetLlm}
                onChange={(e) => setTargetLlm(e.target.value as PromptLibraryLLM | "original")}
                className="h-11 sm:w-72 rounded-xl border border-border-subtle bg-[#EFE2D3] px-3.5 text-sm text-ink focus:border-[#C2410C]/70 focus:outline-none focus:ring-2 focus:ring-[#C2410C]/20 cursor-pointer"
              >
                <option value="original">Default (works everywhere)</option>
                {PROMPT_LIBRARY_LLMS.map((item) => (
                  <option key={item.id} value={item.id}>
                    Optimize for {item.label}
                  </option>
                ))}
              </select>
              <p className="text-xs text-ink-muted">
                {targetLlm === "original"
                  ? "Ready to paste into any AI chat or generator."
                  : LLM_META_BY_ID[targetLlm].tagline}
              </p>
            </div>
          </div>

          {/* Step 3: Ready-to-copy prompt */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2.5 text-sm font-semibold text-ink">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C2410C] text-xs font-bold text-white">
                  {stepCopyNumber}
                </span>
                Your ready prompt
              </h3>
              <button
                type="button"
                onClick={() => void handleCopy()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#C2410C] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#DC4F08] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Prompt
                  </>
                )}
              </button>
            </div>

            <pre className="max-h-72 overflow-y-auto whitespace-pre-wrap break-words rounded-2xl border border-border-subtle bg-[#EFE2D3] p-4 sm:p-5 text-sm text-ink leading-relaxed font-sans">
              {formattedOutput}
            </pre>
          </div>

          {/* Helpful Tip */}
          {prompt.proTip && (
            <div className="rounded-xl border border-[#D97706]/30 bg-[#D97706]/10 p-4 flex items-start gap-3">
              <Lightbulb className="h-4 w-4 text-[#FBBF24] shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                <strong className="text-[#FDE68A]">Tip: </strong>
                {prompt.proTip}
              </p>
            </div>
          )}

          {/* Optional Advanced Options (Hidden Until Clicked) */}
          <div className="rounded-2xl border border-border-subtle bg-[#EFE2D3]/60 overflow-hidden">
            <button
              type="button"
              onClick={() => setShowMoreOptions((prev) => !prev)}
              className="flex w-full items-center justify-between px-4 py-3 text-xs sm:text-sm font-medium text-ink-secondary hover:text-ink transition-colors cursor-pointer"
            >
              <span>More options (quick tweaks, download &amp; export)</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-150",
                  showMoreOptions && "rotate-180"
                )}
              />
            </button>

            {showMoreOptions && (
              <div className="border-t border-border-subtle p-4 space-y-4">
                <div className="space-y-2">
                  <span className="block text-xs font-medium text-ink">
                    Quickly tweak the answer style
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {PROMPT_MODIFIERS.map((mod) => {
                      const active = modifiers.includes(mod.id);
                      return (
                        <button
                          key={mod.id}
                          type="button"
                          onClick={() => toggleModifier(mod.id)}
                          className={cn(
                            "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                            active
                              ? "border-[#C2410C] bg-[#C2410C]/20 text-ink"
                              : "border-border-subtle bg-surface text-ink-secondary hover:text-ink"
                          )}
                        >
                          {active ? "✓ " : "+ "}
                          {mod.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border-subtle/70">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-ink-muted">Copy format:</span>
                    {(["plain", "markdown", "json"] as const).map((fmt) => (
                      <button
                        key={fmt}
                        type="button"
                        onClick={() => setCopyFormat(fmt)}
                        className={cn(
                          "rounded-md border px-2.5 py-1 text-xs font-medium capitalize cursor-pointer",
                          copyFormat === fmt
                            ? "border-[#C2410C] bg-[#C2410C]/15 text-ink"
                            : "border-border-subtle text-ink-secondary hover:text-ink"
                        )}
                      >
                        {fmt}
                      </button>
                    ))}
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
                      Download .md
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
                      Download .txt
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Similar Prompts */}
          {related.length > 0 && (
            <div className="space-y-3 pt-2 border-t border-border-subtle">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                You might also like
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {related.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectRelated(item)}
                    className="rounded-xl border border-border-subtle bg-[#EFE2D3] p-3.5 text-left transition-colors hover:border-border-strong cursor-pointer space-y-1"
                  >
                    <div className="text-xs font-semibold text-ink line-clamp-1">
                      {item.title}
                    </div>
                    <div className="text-xs text-ink-secondary line-clamp-2">
                      {item.summary}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Simple Sticky Bottom Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle bg-[#EFE2D3] px-5 py-3.5 sm:px-7 shrink-0">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => onOpenInEnhancer(prompt, rawResolvedPrompt, targetLlm)}
          >
            <Wand2 className="h-4 w-4 text-[#C2410C]" />
            Improve with AI
          </Button>

          <Button size="md" variant="primary" onClick={() => void handleCopy()}>
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy Prompt
              </>
            )}
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}
