"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Boxes,
  Check,
  ChevronDown,
  Copy,
  FileArchive,
  Gauge,
  Lock,
  ShieldCheck,
  Sparkles,
  Wand2,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonVariants } from "@/components/ui/Button";
import {
  CARD_HOVER_CLASS,
  FloatingWindow,
  Reveal,
  Stagger,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import {
  MOTION_DURATIONS,
  MOTION_EASE,
  MOTION_TRANSITIONS,
  MOTION_VIEWPORT,
} from "@/lib/motion";
import {
  ENHANCEMENT_MODES,
  SHOWCASE_EXAMPLES,
} from "@/lib/constants/prompt-config";
import { LANDING_FAQS } from "@/lib/seo/site";
import { cn } from "@/lib/utils/cn";
import { copyTextToClipboard } from "@/lib/utils/export";
import { safeJsonFetch } from "@/lib/utils/safe-fetch";
import type { EnhancePromptResponse, EnhancementMode } from "@/types/prompt";

const SUPPORTED_PLATFORMS = [
  { name: "Claude Code", tag: "Skills & Chat" },
  { name: "Cursor", tag: "IDE Agent" },
  { name: "ChatGPT", tag: "OpenAI" },
  { name: "Google Gemini", tag: "Gemini" },
  { name: "DeepSeek", tag: "Reasoning" },
  { name: "Copilot", tag: "Workplace" },
  { name: "Universal AI", tag: "Works Anywhere" },
];

const FEATURES = [
  {
    code: "01",
    icon: Boxes,
    title: "100+ Ready AI Skills",
    description:
      "Start with tested step-by-step skill packs instead of figuring out complex instructions from scratch.",
  },
  {
    code: "02",
    icon: Sparkles,
    title: "Plain English to Better Prompts",
    description:
      "Type a simple idea in everyday words—Skillwick turns it into a clear prompt any AI understands.",
  },
  {
    code: "03",
    icon: Wand2,
    title: "Built-In AI Helpers",
    description:
      "Generate a brand-new skill, improve weak rules, translate languages, or check quality with one click.",
  },
  {
    code: "04",
    icon: ShieldCheck,
    title: "Beginner-Friendly & Safe",
    description:
      "Try everything free with no sign-up required. Save skills and prompts safely when you create an account.",
  },
];

const STEPS = [
  {
    step: "01",
    accent: "bg-[#CC5500]",
    title: "Pick a Skill or Type an Idea",
    description:
      "Browse ready-to-use skills in Skills Hub, or write a quick goal in the box above.",
  },
  {
    step: "02",
    accent: "bg-[#FFC63E]",
    title: "Let AI Customize It",
    description:
      "Use Transform with AI or choose a simple prompt style so it fits your exact task and favorite AI tool.",
  },
  {
    step: "03",
    accent: "bg-[#636B7B]",
    title: "Copy, Download & Use",
    description:
      "Copy in one click, export clean SKILL.md / .zip files, or save to your personal library.",
  },
];

export function HeroPromptLauncher() {
  const router = useRouter();
  const prefersReduced = useReducedMotion();
  const { toast } = useApp();
  const [idea, setIdea] = useState("");
  const [mode, setMode] = useState<EnhancementMode>("professional");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<EnhancePromptResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleQuickEnhance = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = idea.trim();
    if (trimmed.length < 3) {
      toast("Enter a short idea (at least 3 characters) to enhance.", "info");
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await safeJsonFetch<EnhancePromptResponse>("/api/enhance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input: trimmed,
          mode,
          platform: "universal",
          detailLevel: "balanced",
          category: "General",
          workflowType: "create",
        }),
      });
      if (!res.ok) {
        setErrorMsg(res.error);
        setResult(null);
      } else {
        setResult(res.data);
      }
    } finally {
      setLoading(false);
    }
  };

  const studioHref = idea.trim()
    ? `/studio?idea=${encodeURIComponent(idea.trim())}&mode=${mode}`
    : `/studio?mode=${mode}`;

  const handleOpenInStudio = () => {
    router.push(studioHref);
  };

  const handleCopy = async () => {
    if (!result?.enhancedPrompt) return;
    const ok = await copyTextToClipboard(result.enhancedPrompt);
    if (ok) {
      setCopied(true);
      toast("Enhanced prompt copied to clipboard.", "success");
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="mx-auto max-w-3xl w-full">
      <FloatingWindow
        title="Quick Prompt Helper"
        badge={
          <Badge
            variant="outline"
            className="border-[#636B7B]/60 text-[#EFF1F0] bg-[#121714]"
          >
            Beginner Friendly
          </Badge>
        }
        rightSlot={
          <span className="hidden sm:inline text-[11px] font-mono text-[#FFC63E]">
            Style: {mode}
          </span>
        }
        highlighted
        animateIn={false}
      >
        <form onSubmit={handleQuickEnhance} className="p-3 sm:p-4">
          <label htmlFor="hero-prompt-input" className="sr-only">
            Describe what you want AI to help you with
          </label>
          <textarea
            id="hero-prompt-input"
            rows={2}
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder='Describe what you need in plain words, e.g. "Build a portfolio website" or "Write a clear project plan"'
            className="w-full resize-none bg-transparent px-2 py-1 text-sm sm:text-base text-ink placeholder:text-ink-muted focus:outline-none leading-relaxed"
          />

          <div className="mt-2.5 flex flex-col gap-2.5 border-t border-border-subtle pt-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              {ENHANCEMENT_MODES.slice(0, 5).map((mod) => {
                const active = mode === mod.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setMode(mod.id)}
                    className={cn(
                      "relative z-0 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer border",
                      active
                        ? "text-ink border-transparent"
                        : "text-ink-secondary hover:bg-elevated border-transparent"
                    )}
                  >
                    {active && (
                      <m.span
                        layoutId="hero-mode-pill"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : MOTION_TRANSITIONS.tabIndicator
                        }
                        className="absolute inset-0 rounded-lg bg-elevated border border-border-strong -z-10"
                      />
                    )}
                    {mod.shortLabel}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={studioHref}
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                Full Studio
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Button type="submit" size="md" loading={loading}>
                <Sparkles className="h-4 w-4" />
                Improve My Prompt
              </Button>
            </div>
          </div>
        </form>
      </FloatingWindow>

      {/* Floating Inline Output Window */}
      <AnimatePresence>
        {(result || errorMsg) && (
          <m.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
            transition={
              prefersReduced ? { duration: 0.1 } : MOTION_TRANSITIONS.fastFade
            }
            className="mt-4 text-left"
          >
            <FloatingWindow
              title={result ? result.title : "Enhancement Status"}
              highlighted
              badge={
                result ? (
                  <Badge variant="success">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Live
                  </Badge>
                ) : undefined
              }
              rightSlot={
                result ? (
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="secondary" onClick={handleCopy}>
                      <AnimatePresence mode="wait" initial={false}>
                        {copied ? (
                          <m.span
                            key="copied"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: prefersReduced ? 0 : 0.15 }}
                            className="inline-flex items-center"
                          >
                            <Check className="h-3.5 w-3.5 text-emerald-500" />
                          </m.span>
                        ) : (
                          <m.span
                            key="copy"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: prefersReduced ? 0 : 0.15 }}
                            className="inline-flex items-center"
                          >
                            <Copy className="h-3.5 w-3.5" />
                          </m.span>
                        )}
                      </AnimatePresence>
                      {copied ? "Copied" : "Copy to Clipboard"}
                    </Button>
                    <Button size="sm" variant="outline" onClick={handleOpenInStudio}>
                      Edit in Studio
                    </Button>
                  </div>
                ) : undefined
              }
              animateIn={false}
            >
              <div className="p-4 sm:p-5">
                {errorMsg ? (
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm font-medium text-amber-300">
                        AI Setup Required or Unavailable
                      </p>
                      <p className="text-xs text-ink-secondary mt-1">{errorMsg}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleOpenInStudio}
                      className="shrink-0"
                    >
                      Open Studio
                    </Button>
                  </div>
                ) : result ? (
                  <pre className="max-h-72 overflow-y-auto whitespace-pre-wrap rounded-xl border border-border-subtle bg-elevated/60 p-3.5 font-mono text-xs text-ink leading-relaxed">
                    {result.enhancedPrompt}
                  </pre>
                ) : null}
              </div>
            </FloatingWindow>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function BeforeAfterShowcase() {
  const prefersReduced = useReducedMotion();
  const { toast } = useApp();
  const [selectedId, setSelectedId] = useState(SHOWCASE_EXAMPLES[0].id);
  const [copiedShowcase, setCopiedShowcase] = useState(false);
  const current =
    SHOWCASE_EXAMPLES.find((ex) => ex.id === selectedId) ?? SHOWCASE_EXAMPLES[0];

  const handleCopyShowcase = async () => {
    const ok = await copyTextToClipboard(current.enhancedOutput);
    if (ok) {
      setCopiedShowcase(true);
      toast("Example prompt copied to clipboard.", "success");
      setTimeout(() => setCopiedShowcase(false), 1500);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20 lg:px-8">
      <Reveal>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end mb-8 lg:mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#CC5500] mb-2">
              Simple Example
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              See how one short idea turns into clear AI instructions
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-ink-secondary">
              You don&apos;t need prompt jargon. Pick a category below to compare what you type vs. what Skillwick creates.
            </p>
          </div>

          <div className="inline-flex flex-wrap gap-1 rounded-xl border border-border-subtle bg-surface p-1">
            {SHOWCASE_EXAMPLES.map((ex) => {
              const active = selectedId === ex.id;
              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => setSelectedId(ex.id)}
                  className={cn(
                    "relative z-0 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer",
                    active
                      ? "text-ink"
                      : "text-ink-secondary hover:text-ink"
                  )}
                >
                  {active && (
                    <m.span
                      layoutId="showcase-pill"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : MOTION_TRANSITIONS.tabIndicator
                      }
                      className="absolute inset-0 rounded-lg bg-elevated border border-border-strong -z-10"
                    />
                  )}
                  {ex.label}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <AnimatePresence mode="wait">
        <m.div
          key={current.id}
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
          animate={{
            opacity: 1,
            y: 0,
            transition: {
              duration: prefersReduced ? 0.1 : 0.25,
              ease: MOTION_EASE,
            },
          }}
          exit={{
            opacity: 0,
            y: prefersReduced ? 0 : -4,
            transition: {
              duration: prefersReduced ? 0.08 : 0.15,
              ease: MOTION_EASE,
            },
          }}
          className="grid grid-cols-1 gap-5 lg:grid-cols-12"
        >
          {/* Before Floating Card */}
          <div className="lg:col-span-4">
            <FloatingWindow
              title="Original Input"
              interactive
              rightSlot={
                <span className="text-[11px] font-mono text-ink-muted">
                  {current.category}
                </span>
              }
              className="h-full"
              animateIn={false}
            >
              <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 gap-5">
                <div>
                  <div className="rounded-xl border border-dashed border-border-strong bg-elevated/50 p-4 font-mono text-sm text-ink">
                    “{current.rawInput}”
                  </div>
                  <div className="hidden sm:block mt-5 space-y-2.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      Why raw prompts underperform
                    </p>
                    <p className="text-xs text-ink-secondary leading-relaxed">
                      Missing target audience, unclear scope, no quality constraints, and no
                      explicit output format—forcing the AI to guess.
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-border-subtle space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                    Engineered Upgrades
                  </p>
                  <ul className="space-y-1.5">
                    {current.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-ink-secondary"
                      >
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FloatingWindow>
          </div>

          {/* After Floating Card */}
          <div className="lg:col-span-8">
            <FloatingWindow
              title="Enhanced Output"
              highlighted
              interactive
              badge={
                <Badge
                  variant="outline"
                  className="border-[#636B7B]/60 text-[#FFC63E] bg-[#121714]"
                >
                  Mode: {current.mode}
                </Badge>
              }
              rightSlot={
                <div className="flex items-center gap-3">
                  <Button size="sm" variant="secondary" onClick={handleCopyShowcase}>
                    <AnimatePresence mode="wait" initial={false}>
                      {copiedShowcase ? (
                        <m.span
                          key="copied"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: prefersReduced ? 0 : 0.15 }}
                          className="inline-flex items-center"
                        >
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                        </m.span>
                      ) : (
                        <m.span
                          key="copy"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: prefersReduced ? 0 : 0.15 }}
                          className="inline-flex items-center"
                        >
                          <Copy className="h-3.5 w-3.5" />
                        </m.span>
                      )}
                    </AnimatePresence>
                    {copiedShowcase ? "Copied" : "Copy to Clipboard"}
                  </Button>
                  <Link
                    href={`/studio?idea=${encodeURIComponent(current.rawInput)}&mode=${current.mode}`}
                    className="text-xs font-semibold text-[#CC5500] hover:underline inline-flex items-center gap-1"
                  >
                    Try in Studio
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              }
              animateIn={false}
            >
              <div className="p-4 sm:p-5">
                <pre className="max-h-72 overflow-y-auto whitespace-pre-wrap rounded-xl border border-border-subtle bg-elevated/60 p-4 font-mono text-xs sm:text-[13px] text-ink leading-relaxed">
                  {current.enhancedOutput}
                </pre>
              </div>
            </FloatingWindow>
          </div>
        </m.div>
      </AnimatePresence>
    </section>
  );
}

export function SkillsHubHomeSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-6 lg:pt-12 lg:pb-10 lg:px-8">
      <FloatingWindow
        highlighted
        className="border-[#CC5500]/65"
        title="Start Here · Skillwick AI Skills Hub"
        badge={<Badge variant="accent">100+ Ready Skills</Badge>}
        rightSlot={
          <Link
            href="/skills"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#CC5500] px-3 py-1.5 text-xs font-bold text-[#EFF1F0] shadow-sm transition-colors hover:bg-[#df620a]"
          >
            <Boxes className="h-3.5 w-3.5" />
            Explore Skills Hub
          </Link>
        }
      >
        <div className="bg-surface p-5 sm:p-8 space-y-6">
          <Reveal>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#CC5500]">
                  What Our Website Is Built For
                </p>
                <h2 className="text-[1.25rem] sm:text-2xl lg:text-3xl font-bold tracking-tight text-ink leading-[1.26]">
                  <span>Ready-to-Use AI Skills &amp;</span>
                  <br />
                  <span className="relative inline-block text-accent">
                    Custom Skill Packs
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-1 left-0 right-0 h-[3px] rounded-full bg-accent/60"
                    />
                  </span>
                </h2>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  AI Skills are reusable instruction guides that teach assistants like Claude Code, Cursor, and ChatGPT how to handle tasks reliably. Pick a tested skill in seconds, tailor it with AI, or create your own—even if it&apos;s your first day.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <Link
                  href="/skills"
                  className={buttonVariants({
                    variant: "primary",
                    size: "md",
                    className: "border border-[#CC5500] px-4 py-2.5 font-bold whitespace-nowrap",
                  })}
                >
                  <Boxes className="h-4 w-4" />
                  Open Skills Hub
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>

          <Stagger className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <StaggerItem>
              <Link
                href="/skills"
                className={cn(
                  CARD_HOVER_CLASS,
                  "block h-full rounded-xl border border-[#CC5500]/35 bg-elevated/45 p-4 space-y-1.5 hover:bg-[#CC5500]/10"
                )}
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <Boxes className="h-4 w-4 text-[#CC5500] shrink-0" />
                  <span>Pick a Ready Skill</span>
                </div>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Browse 100+ beginner-friendly skills across coding, writing, docs, business, and video creation.
                </p>
              </Link>
            </StaggerItem>
            <StaggerItem>
              <Link
                href="/skills"
                className={cn(
                  CARD_HOVER_CLASS,
                  "block h-full rounded-xl border border-[#FFC63E]/30 bg-elevated/45 p-4 space-y-1.5 hover:bg-[#FFC63E]/10"
                )}
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <Wand2 className="h-4 w-4 text-[#FFC63E] shrink-0" />
                  <span>Create With AI</span>
                </div>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Describe what you want in plain words—AI builds a complete SKILL.md pack automatically.
                </p>
              </Link>
            </StaggerItem>
            <StaggerItem>
              <Link
                href="/skills"
                className={cn(
                  CARD_HOVER_CLASS,
                  "block h-full rounded-xl border border-[#CC5500]/35 bg-elevated/45 p-4 space-y-1.5 hover:bg-[#CC5500]/10"
                )}
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <Gauge className="h-4 w-4 text-[#CC5500] shrink-0" />
                  <span>5 Helpful Skill Tools</span>
                </div>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Check skill quality, improve rules automatically, translate languages, or test AI compatibility.
                </p>
              </Link>
            </StaggerItem>
            <StaggerItem>
              <Link
                href="/skills"
                className={cn(
                  CARD_HOVER_CLASS,
                  "block h-full rounded-xl border border-[#FFC63E]/30 bg-elevated/45 p-4 space-y-1.5 hover:bg-[#FFC63E]/10"
                )}
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <FileArchive className="h-4 w-4 text-[#FFC63E] shrink-0" />
                  <span>1-Click Download &amp; Save</span>
                </div>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Copy SKILL.md, download a clean .zip bundle, or save your favorite skills in My Skills.
                </p>
              </Link>
            </StaggerItem>
          </Stagger>
        </div>
      </FloatingWindow>
    </section>
  );
}

export function FeaturesAndHowItWorks() {
  const prefersReduced = useReducedMotion();

  return (
    <>
      {/* How It Works — Plain 3-Step Guide */}
      <section className="border-y border-border-subtle bg-[#0a0d0b]/60">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16 lg:px-8">
          <Reveal className="max-w-2xl mb-8">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#FFC63E] mb-2">
              Easy 3-Step Guide
            </p>
            <h2 className="text-[1.4rem] sm:text-3xl font-bold tracking-tight text-ink leading-[1.26]">
              <span>How Skillwick works</span>
              <br />
              <span className="relative inline-block text-[#FFC63E]">
                for beginners
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 left-0 right-0 h-[3px] rounded-full bg-[#FFC63E]/60"
                />
              </span>
            </h2>
          </Reveal>

          <div className="relative">
            {/* Connecting horizontal rule across step cards on desktop */}
            <div
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute left-[16%] right-[16%] top-8 h-px overflow-hidden"
            >
              <m.div
                initial={prefersReduced ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={MOTION_VIEWPORT}
                transition={{
                  duration: prefersReduced ? 0 : MOTION_DURATIONS.slow,
                  delay: 0.08,
                  ease: MOTION_EASE,
                }}
                style={{ transformOrigin: "left center" }}
                className="h-full w-full bg-border-strong"
              />
            </div>

            <Stagger className="relative grid grid-cols-1 gap-5 md:grid-cols-3">
              {STEPS.map((item) => (
                <StaggerItem key={item.step}>
                  <div
                    className={cn(
                      CARD_HOVER_CLASS,
                      "relative h-full rounded-2xl border border-border-strong bg-surface overflow-hidden p-6 shadow-lg shadow-black/25"
                    )}
                  >
                    <div className="flex items-center gap-2.5 mb-3">
                      <span className={cn("h-2 w-2 rounded-full", item.accent)} />
                      <span className="font-mono text-xs font-semibold text-ink-muted">
                        STEP {item.step}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* Why Skillwick Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#CC5500] mb-2">
              Skills + Prompts Together
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              Everything you need without the guesswork
            </h2>
          </div>
          <p className="max-w-md text-sm text-ink-secondary leading-relaxed">
            Built so anyone can start quickly—no complex setup or prompt jargon required.
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px rounded-2xl border border-border-strong bg-border-subtle overflow-hidden shadow-xl shadow-black/35">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="bg-surface p-6 hover:bg-elevated/45 transition-colors flex flex-col justify-between gap-3 h-full"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-ink-muted">
                      {feature.code}
                    </span>
                    <Icon className="h-4 w-4 text-[#CC5500]" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-ink">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-ink-secondary leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* Supported Platforms Spec Strip */}
      <section className="border-y border-border-subtle bg-[#0a0d0b]">
        <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-center font-mono text-[11px] uppercase tracking-widest text-ink-muted mb-5">
              Works Smoothly With Your Favorite AI Tools
            </p>
          </Reveal>
          <Stagger stagger={0.04} className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-px border border-border-subtle rounded-xl overflow-hidden bg-border-subtle">
            {SUPPORTED_PLATFORMS.map((platform) => (
              <StaggerItem key={platform.name} className="bg-surface">
                <div className="flex flex-col items-center justify-center px-3 py-3.5 text-center hover:bg-elevated/60 transition-colors h-full">
                  <span className="text-sm font-semibold text-ink">
                    {platform.name}
                  </span>
                  <span className="text-[11px] font-mono text-ink-muted mt-1">
                    {platform.tag}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}

export function FAQSection() {
  const prefersReduced = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-20 lg:px-8">
      <Reveal className="text-center mb-10">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#CC5500] mb-2">
          Quick Answers
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
          Common questions for beginners
        </h2>
      </Reveal>

      <div className="space-y-3">
        {LANDING_FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.q}
              className="rounded-2xl border border-border-subtle bg-surface overflow-hidden transition-colors hover:border-border-strong"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-medium text-ink hover:bg-elevated/40 transition-colors cursor-pointer"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 motion-reduce:transition-none",
                    isOpen && "rotate-180"
                  )}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <m.div
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{
                      duration: prefersReduced ? 0.1 : MOTION_DURATIONS.fast,
                      ease: MOTION_EASE,
                    }}
                  >
                    <p className="border-t border-border-subtle px-5 py-4 text-sm text-ink-secondary leading-relaxed">
                      {item.a}
                    </p>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Floating Bottom CTA Window */}
      <Reveal className="mt-14">
        <FloatingWindow
          title="Get Started with Skillwick"
          highlighted
          animateIn={false}
          badge={
            <Badge
              variant="outline"
              className="border-[#636B7B]/60 text-[#FFC63E] bg-[#121714]"
            >
              Free to Try
            </Badge>
          }
        >
          <div className="p-8 sm:p-10 text-center">
            <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-border-subtle bg-elevated text-ink">
              <Lock className="h-5 w-5" />
            </div>
            <h3 className="text-[1.3rem] sm:text-2xl font-bold text-ink leading-[1.28]">
              <span>Ready to try</span>
              <br />
              <span className="relative inline-block text-accent">
                AI Skills &amp; Better Prompts?
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 left-0 right-0 h-[3px] rounded-full bg-accent/60"
                />
              </span>
            </h3>
            <p className="mt-2 max-w-xl mx-auto text-sm text-ink-secondary">
              Start in Skills Hub right away or open Prompt Studio as a guest—no complex setup needed.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/skills"
                className={buttonVariants({
                  size: "lg",
                  className: "border border-[#FFC63E]/70 bg-[#CC5500] text-[#EFF1F0] hover:bg-[#df620a]",
                })}
              >
                <Boxes className="h-4 w-4" />
                Explore Skills Hub
              </Link>
              <Link
                href="/studio"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                <Sparkles className="h-4 w-4 text-[#FFC63E]" />
                Open Skillwick Studio
              </Link>
              <Link
                href="/pricing"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                View Plans
              </Link>
            </div>
          </div>
        </FloatingWindow>
      </Reveal>
    </section>
  );
}
