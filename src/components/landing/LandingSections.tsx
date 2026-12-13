"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowFwdIcon,
  CheckMarkIcon,
  ChevronToggleIcon,
  DialGaugeIcon,
  PackZipIcon,
  SculptWandIcon,
  ShieldBadgeIcon,
  SkillGridIcon,
  VaultLockIcon,
  WickSparkIcon,
} from "@/components/icons/SkillwickIcons";
import { useApp } from "@/components/providers/AppProviders";
import { CopyMorph } from "@/components/motion/CopyMorph";
import { GooeyPills } from "@/components/motion/GooeyPills";
import { LiquidMetalButton } from "@/components/motion/LiquidMetalCta";
import { Marquee } from "@/components/motion/Marquee";
import {
  Reveal,
  RevealItem,
  RevealStagger,
} from "@/components/motion/Reveal";
import { SkillwickBorderBeam } from "@/components/motion/SkillwickBorderBeam";
import { SkillwickOrb } from "@/components/motion/SkillwickOrbs";
import {
  TypeStreamCaret,
  useBeforeAfterTypeStream,
} from "@/components/motion/TypeStream";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonVariants } from "@/components/ui/Button";
import {
  EASE_SMOOTH,
  FloatingWindow,
} from "@/components/ui/MotionPrimitives";
import { TypewriterSplitText } from "@/components/ui/TypewriterText";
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
    icon: SkillGridIcon,
    title: "100+ Ready AI Skills",
    description:
      "Start with tested step-by-step skill packs instead of figuring out complex instructions from scratch.",
  },
  {
    code: "02",
    icon: WickSparkIcon,
    title: "Plain English to Better Prompts",
    description:
      "Type a simple idea in everyday words—Skillwick turns it into a clear prompt any AI understands.",
  },
  {
    code: "03",
    icon: SculptWandIcon,
    title: "Built-In AI Helpers",
    description:
      "Generate a brand-new skill, improve weak rules, translate languages, or check quality with one click.",
  },
  {
    code: "04",
    icon: ShieldBadgeIcon,
    title: "Beginner-Friendly & Safe",
    description:
      "Try everything free with no sign-up required. Save skills and prompts safely when you create an account.",
  },
];

const SUPPORTING_STEPS = [
  {
    step: "02",
    accent: "bg-[#FFC63E]",
    title: "Tailor Tone, Depth & Agent Target",
    description:
      "Pick Quick, Professional, Developer, Expert, or Creative mode and target ChatGPT, Claude Code, Cursor, or Gemini.",
  },
  {
    step: "03",
    accent: "bg-[#636B7B]",
    title: "Audit Quality, Copy & Export",
    description:
      "Check clarity and safety against our 100-point rubric, copy in one click, or download a clean skill bundle (.md / .zip).",
  },
];

/**
 * Hero Quick Prompt Helper — preserves full Skillwick animations (`BorderBeam`, `GooeyPills`,
 * `LiquidMetalButton`, `ThinkingOrb`, and `CopyMorph`).
 */
export function HeroPromptLauncher() {
  const router = useRouter();
  const { toast } = useApp();
  const [idea, setIdea] = useState("");
  const [inputFocused, setInputFocused] = useState(false);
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
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="mx-auto max-w-3xl w-full text-left">
      <SkillwickBorderBeam
        energized={inputFocused || idea.trim().length > 0 || loading}
        borderRadius={16}
      >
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
            <span className="text-[11px] font-mono text-[#D97706]">
              Style: {mode}
            </span>
          }
          highlighted
          animateIn={false}
          showGlow={false}
          className="[contain:layout_style]"
        >
          <form onSubmit={handleQuickEnhance} className="p-3 sm:p-4">
            <label htmlFor="hero-prompt-input" className="sr-only">
              Describe what you want AI to help you with
            </label>
            <textarea
              id="hero-prompt-input"
              rows={2}
              value={idea}
              onFocus={() => setInputFocused(true)}
              onBlur={() => setInputFocused(false)}
              onChange={(e) => setIdea(e.target.value)}
              placeholder='Describe what you need in plain words, e.g. "Build a portfolio website" or "Write a clear project plan"'
              className="w-full resize-none bg-transparent px-2 py-1 text-sm sm:text-base text-ink placeholder:text-ink-muted focus:outline-none leading-relaxed"
            />

            <div className="mt-2.5 flex flex-col gap-2.5 border-t border-border-subtle pt-3 sm:flex-row sm:items-center sm:justify-between">
              <GooeyPills
                items={ENHANCEMENT_MODES.slice(0, 5).map((m) => ({
                  id: m.id,
                  label: m.shortLabel,
                }))}
                activeId={mode}
                onSelect={setMode}
                fill="#EA580C"
                radius={8}
                buttonClassName="rounded-lg px-2.5 py-1 text-xs font-medium"
              />

              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={studioHref}
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                >
                  Full Studio
                  <ArrowFwdIcon className="h-3.5 w-3.5" />
                </Link>
                <LiquidMetalButton borderRadius={12}>
                  <Button type="submit" size="md" disabled={loading}>
                    {loading ? (
                      <SkillwickOrb
                        state="working"
                        size={20}
                        color="#F3F5F7"
                        label="Enhancing prompt"
                      />
                    ) : (
                      <WickSparkIcon className="h-4 w-4" />
                    )}
                    Improve My Prompt
                  </Button>
                </LiquidMetalButton>
              </div>
            </div>
          </form>
        </FloatingWindow>
      </SkillwickBorderBeam>

      {/* Floating Inline Output Window */}
      <AnimatePresence>
        {(result || errorMsg) && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.985 }}
            transition={{ duration: 0.25, ease: EASE_SMOOTH }}
            className="mt-4 text-left"
          >
            <FloatingWindow
              title={result ? result.title : "Enhancement Status"}
              highlighted
              badge={
                result ? (
                  <Badge variant="success">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Live
                  </Badge>
                ) : undefined
              }
              rightSlot={
                result ? (
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="secondary" onClick={handleCopy}>
                      <CopyMorph copied={copied} />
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
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function BeforeAfterShowcase() {
  const { toast } = useApp();
  const [selectedId, setSelectedId] = useState(SHOWCASE_EXAMPLES[0].id);
  const [copiedShowcase, setCopiedShowcase] = useState(false);
  const current =
    SHOWCASE_EXAMPLES.find((ex) => ex.id === selectedId) ?? SHOWCASE_EXAMPLES[0];

  const { triggerRef, rawTextRef, rawCaretRef, streamTextRef, streamCaretRef } =
    useBeforeAfterTypeStream({
      rawText: current.rawInput,
      streamedText: current.plainPreview,
      streamKey: current.id,
    });

  const handleCopyShowcase = async () => {
    const ok = await copyTextToClipboard(current.enhancedOutput);
    if (ok) {
      setCopiedShowcase(true);
      toast("Example prompt copied to clipboard.", "success");
      setTimeout(() => setCopiedShowcase(false), 1800);
    }
  };

  return (
    <section
      ref={triggerRef}
      className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:py-20 lg:px-8"
    >
      <Reveal duration={0.72} y={18}>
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

          <GooeyPills
            items={SHOWCASE_EXAMPLES.map((ex) => ({
              id: ex.id,
              label: ex.label,
            }))}
            activeId={selectedId}
            onSelect={setSelectedId}
            fill="#EA580C"
            radius={8}
            className="rounded-xl border border-border-subtle bg-surface p-1"
            buttonClassName="rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium"
          />
        </div>
      </Reveal>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: EASE_SMOOTH }}
          className="grid grid-cols-1 gap-5 lg:grid-cols-12"
        >
          {/* Before Floating Card */}
          <Reveal duration={0.72} y={20} className="lg:col-span-4">
            <FloatingWindow
              title="Original Input"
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
                  <div className="rounded-xl border border-dashed border-border-strong bg-elevated/50 p-4 font-mono text-sm text-ink min-h-[3.5rem]">
                    “<span ref={rawTextRef}>{current.rawInput}</span>
                    <TypeStreamCaret caretRef={rawCaretRef} />”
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
                        <CheckMarkIcon className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FloatingWindow>
          </Reveal>

          {/* After Floating Card */}
          <Reveal duration={0.76} delay={0.1} y={22} className="lg:col-span-8">
            <FloatingWindow
              title="Enhanced Output"
              highlighted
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
                    <CopyMorph copied={copiedShowcase} />
                  </Button>
                  <Link
                    href={`/studio?idea=${encodeURIComponent(current.rawInput)}&mode=${current.mode}`}
                    className="text-xs font-semibold text-[#CC5500] hover:underline inline-flex items-center gap-1"
                  >
                    Try in Studio
                    <ArrowFwdIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              }
              animateIn={false}
            >
              <div className="p-4 sm:p-5">
                <pre className="h-72 overflow-y-auto whitespace-pre-wrap rounded-xl border border-border-subtle bg-elevated/60 p-4 font-mono text-xs sm:text-[13px] text-ink leading-relaxed">
                  <span ref={streamTextRef}>{current.plainPreview}</span>
                  <TypeStreamCaret caretRef={streamCaretRef} />
                </pre>
              </div>
            </FloatingWindow>
          </Reveal>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

export function SkillsHubHomeSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 pt-10 pb-8 sm:px-6 lg:pt-12 lg:pb-10 lg:px-8">
      <Reveal duration={0.72} y={18}>
        <FloatingWindow
          highlighted
          animateIn={false}
          className="border-[#CC5500]/65 [contain:layout_style]"
          title="Start Here · Skillwick AI Skills Hub"
          badge={<Badge variant="accent">100+ Ready Skills</Badge>}
          rightSlot={
            <Link
              href="/skills"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#CC5500] px-3 py-1.5 text-xs font-bold text-[#EFF1F0] shadow-sm transition-colors hover:bg-[#df620a]"
            >
              <SkillGridIcon className="h-3.5 w-3.5" />
              Explore Skills Hub
            </Link>
          }
        >
          <div className="bg-surface p-5 sm:p-8 space-y-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#CC5500]">
                  What Our Website Is Built For
                </p>
                <h2 className="text-[1.25rem] sm:text-2xl lg:text-3xl font-bold tracking-tight text-ink leading-[1.26]">
                  <TypewriterSplitText
                    prefix="Ready-to-Use AI Skills &"
                    highlight="Custom Skill Packs"
                    breakBeforeHighlight
                    showUnderline
                    triggerOnView
                    charDelayMs={38}
                    startDelayMs={200}
                  />
                </h2>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  AI Skills are reusable instruction guides that teach assistants like Claude Code, Cursor, and ChatGPT how to handle tasks reliably. Pick a tested skill in seconds, tailor it with AI, or create your own—even if it&apos;s your first day.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <Link
                  href="/skills"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#CC5500] bg-[#CC5500] px-4 py-2.5 text-sm font-bold text-[#EFF1F0] shadow-sm transition-colors hover:bg-[#df620a] whitespace-nowrap"
                >
                  <SkillGridIcon className="h-4 w-4" />
                  Open Skills Hub
                  <ArrowFwdIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <RevealStagger
              stagger={0.11}
              className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
            >
              <RevealItem y={18} duration={0.68}>
                <Link
                  href="/skills"
                  className="block h-full rounded-xl border border-[#CC5500]/35 bg-elevated/45 p-4 space-y-1.5 transition-colors hover:border-[#CC5500] hover:bg-[#CC5500]/10"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                    <SkillGridIcon className="h-4 w-4 text-[#CC5500] shrink-0" />
                    <span>Pick a Ready Skill</span>
                  </div>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    Browse 100+ beginner-friendly skills across coding, writing, docs, business, and video creation.
                  </p>
                </Link>
              </RevealItem>
              <RevealItem y={18} duration={0.68}>
                <Link
                  href="/skills"
                  className="block h-full rounded-xl border border-[#FFC63E]/30 bg-elevated/45 p-4 space-y-1.5 transition-colors hover:border-[#FFC63E]/70 hover:bg-[#FFC63E]/10"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                    <SculptWandIcon className="h-4 w-4 text-[#FFC63E] shrink-0" />
                    <span>Create With AI</span>
                  </div>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    Describe what you want in plain words—AI builds a complete skill pack automatically.
                  </p>
                </Link>
              </RevealItem>
              <RevealItem y={18} duration={0.68}>
                <Link
                  href="/skills"
                  className="block h-full rounded-xl border border-[#CC5500]/35 bg-elevated/45 p-4 space-y-1.5 transition-colors hover:border-[#CC5500] hover:bg-[#CC5500]/10"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                    <DialGaugeIcon className="h-4 w-4 text-[#CC5500] shrink-0" />
                    <span>5 Helpful Skill Tools</span>
                  </div>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    Check skill quality, improve rules automatically, translate languages, or test AI compatibility.
                  </p>
                </Link>
              </RevealItem>
              <RevealItem y={18} duration={0.68}>
                <Link
                  href="/skills"
                  className="block h-full rounded-xl border border-[#FFC63E]/30 bg-elevated/45 p-4 space-y-1.5 transition-colors hover:border-[#FFC63E]/70 hover:bg-[#FFC63E]/10"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                    <PackZipIcon className="h-4 w-4 text-[#FFC63E] shrink-0" />
                    <span>1-Click Download &amp; Save</span>
                  </div>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    Copy skill files, download a clean .zip bundle, or save your favorite skills in My Skills.
                  </p>
                </Link>
              </RevealItem>
            </RevealStagger>
          </div>
        </FloatingWindow>
      </Reveal>
    </section>
  );
}

export function FeaturesAndHowItWorks() {
  return (
    <>
      {/* How It Works — Plain 3-Step Guide */}
      <section className="border-y border-border-subtle bg-[#0a0d0b]/60">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16 lg:px-8">
          <Reveal duration={0.72} y={16} className="max-w-2xl mb-8">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#FFC63E] mb-2">
              Easy 3-Step Guide
            </p>
            <h2 className="text-[1.4rem] sm:text-3xl font-bold tracking-tight text-ink leading-[1.26]">
              <TypewriterSplitText
                prefix="How Skillwick works"
                highlight="for beginners"
                breakBeforeHighlight
                showUnderline
                underlineColorClass="bg-[#FFC63E]"
                triggerOnView
                charDelayMs={38}
                startDelayMs={200}
                highlightClassName="text-[#FFC63E]"
              />
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
            {/* Primary Lead Step with Live Detail & Metrics */}
            <Reveal duration={0.72} y={18} className="lg:col-span-7">
              <div className="relative h-full rounded-2xl border border-[#CC5500]/45 bg-surface p-6 sm:p-7 shadow-xl shadow-black/35 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#CC5500]" />
                      <span className="font-mono text-xs font-semibold text-[#CC5500]">
                        STEP 01 · PRIMARY WORKFLOW
                      </span>
                    </div>
                    <span className="rounded-md border border-border-subtle bg-elevated px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                      Avg setup &lt; 15 sec
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-ink">
                    Pick a Verified Skill Pack — or Start with One Plain Sentence
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    Skip blank-page prompt trial and error. Choose any curated pack from the Skills Hub or enter a rough goal above—Skillwick enforces role framing, edge-case constraints, and output format automatically.
                  </p>
                </div>

                {/* Real Concrete Spec Preview & Metrics */}
                <div className="rounded-xl border border-border-subtle bg-elevated/60 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-ink">
                      react-hook-auditor
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                      <ShieldBadgeIcon className="h-3 w-3" />
                      Quality 94/100 · Safe
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center border-y border-border-subtle/80 py-2.5">
                    <div>
                      <div className="text-base font-bold text-ink tabular-nums">103</div>
                      <div className="text-[11px] text-ink-muted">Ready Packs</div>
                    </div>
                    <div>
                      <div className="text-base font-bold text-[#FFC63E] tabular-nums">5</div>
                      <div className="text-[11px] text-ink-muted">AI Fallbacks</div>
                    </div>
                    <div>
                      <div className="text-base font-bold text-ink tabular-nums">0</div>
                      <div className="text-[11px] text-ink-muted">Sign-Up Required</div>
                    </div>
                  </div>
                  <p className="text-xs text-ink-secondary italic leading-relaxed">
                    &ldquo;Instead of debugging why an AI missed a constraint, you start from a vetted rule checklist and copy or download the bundle in one click.&rdquo;
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Supporting Steps 02 & 03 */}
            <RevealStagger
              stagger={0.12}
              className="lg:col-span-5 flex flex-col gap-5 justify-between"
            >
              {SUPPORTING_STEPS.map((item) => (
                <RevealItem key={item.step} y={18} duration={0.7} className="flex-1">
                  <div className="relative h-full rounded-2xl border border-border-strong bg-surface p-6 shadow-lg shadow-black/25 flex flex-col justify-between gap-3">
                    <div>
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
                    <div className="pt-2 border-t border-border-subtle/70 flex items-center justify-between text-xs font-mono text-ink-muted">
                      <span>{item.step === "02" ? "7 style modes · 6 targets" : "Clipboard · .md · .zip export"}</span>
                      <Link
                        href={item.step === "02" ? "/studio" : "/docs"}
                        className="text-[#CC5500] hover:underline inline-flex items-center gap-1 font-sans font-medium"
                      >
                        {item.step === "02" ? "Open Studio" : "Read Docs"}
                        <ArrowFwdIcon className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </RevealItem>
              ))}
            </RevealStagger>
          </div>
        </div>
      </section>

      {/* Why Skillwick Grid */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:py-16 lg:px-8">
        <Reveal
          duration={0.72}
          y={16}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-8"
        >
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

        <RevealStagger
          stagger={0.1}
          className="grid grid-cols-1 md:grid-cols-2 gap-px rounded-2xl border border-border-strong bg-border-subtle overflow-hidden shadow-xl shadow-black/35"
        >
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <RevealItem key={feature.title} y={16} duration={0.68} className="h-full">
                <div className="bg-surface p-6 hover:bg-elevated/45 transition-colors flex flex-col justify-between gap-3 h-full">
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
              </RevealItem>
            );
          })}
        </RevealStagger>
      </section>

      {/* Supported Platforms Marquee Strip */}
      <section className="border-y border-border-subtle bg-[#0a0d0b]">
        <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
          <Reveal duration={0.68} y={14}>
            <p className="text-center font-mono text-[11px] uppercase tracking-widest text-ink-muted mb-5">
              Works Smoothly With Your Favorite AI Tools
            </p>
          </Reveal>
          <Reveal duration={0.72} y={16}>
            <Marquee durationSec={24}>
              {SUPPORTED_PLATFORMS.map((platform) => (
                <div
                  key={platform.name}
                  className="relative overflow-hidden flex min-w-[148px] sm:min-w-[164px] flex-col items-center justify-center rounded-xl border border-border-subtle bg-surface px-4 py-3.5 text-center hover:border-border-strong hover:bg-elevated/60 transition-colors"
                >
                  <span className="text-sm font-semibold text-ink whitespace-nowrap">
                    {platform.name}
                  </span>
                  <span className="text-[11px] font-mono text-ink-muted mt-1 whitespace-nowrap">
                    {platform.tag}
                  </span>
                </div>
              ))}
            </Marquee>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 lg:py-20 lg:px-8">
      <Reveal duration={0.72} y={16} className="text-center mb-10">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#CC5500] mb-2">
          Quick Answers
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
          Common questions for beginners
        </h2>
      </Reveal>

      <RevealStagger stagger={0.09} className="space-y-3">
        {LANDING_FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <RevealItem key={item.q} y={14} duration={0.62}>
              <div className="rounded-2xl border border-border-subtle bg-surface overflow-hidden transition-colors hover:border-border-strong">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-medium text-ink hover:bg-elevated/40 transition-colors cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronToggleIcon
                    className={cn(
                      "h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                {isOpen && (
                  <p className="border-t border-border-subtle px-5 py-4 text-sm text-ink-secondary leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            </RevealItem>
          );
        })}
      </RevealStagger>

      {/* Floating Bottom CTA Window */}
      <Reveal duration={0.76} y={20} className="mt-14">
        <FloatingWindow
          title="Get Started with Skillwick"
          highlighted
          animateIn={false}
          className="[contain:layout_style]"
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
              <VaultLockIcon className="h-5 w-5" />
            </div>
            <h3 className="text-[1.3rem] sm:text-2xl font-bold text-ink leading-[1.28]">
              <TypewriterSplitText
                prefix="Ready to try"
                highlight="AI Skills & Better Prompts?"
                breakBeforeHighlight
                showUnderline
                triggerOnView
                charDelayMs={38}
                startDelayMs={200}
              />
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
                <SkillGridIcon className="h-4 w-4" />
                Explore Skills Hub
              </Link>
              <Link
                href="/studio"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                <WickSparkIcon className="h-4 w-4 text-[#FFC63E]" />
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
