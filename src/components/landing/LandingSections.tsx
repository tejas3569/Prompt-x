"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Boxes,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Cpu,
  FileArchive,
  Gauge,
  Layers,
  Lock,
  ShieldCheck,
  Sparkles,
  Wand2,
  Zap,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonVariants } from "@/components/ui/Button";
import {
  EASE_SMOOTH,
  FadeIn,
  FloatingWindow,
  StaggerCard,
  StaggerContainer,
} from "@/components/ui/MotionPrimitives";
import {
  ENHANCEMENT_MODES,
  SHOWCASE_EXAMPLES,
} from "@/lib/constants/prompt-config";
import { LANDING_FAQS } from "@/lib/seo/site";
import { cn } from "@/lib/utils/cn";
import { copyTextToClipboard } from "@/lib/utils/export";
import type { EnhancePromptResponse, EnhancementMode } from "@/types/prompt";

const SUPPORTED_PLATFORMS = [
  { name: "Universal AI", tag: "Default" },
  { name: "ChatGPT", tag: "GPT-4o / o-series" },
  { name: "Google Gemini", tag: "Gemini 3.8" },
  { name: "Claude", tag: "Anthropic" },
  { name: "DeepSeek", tag: "Reasoning & Code" },
  { name: "Microsoft Copilot", tag: "Workplace" },
  { name: "Grok", tag: "xAI" },
];

const FEATURES = [
  {
    code: "01",
    icon: Cpu,
    title: "Intent-First AI Engine",
    description:
      "Analyzes what you actually want to achieve before structuring the prompt—never padding with generic fluff.",
  },
  {
    code: "02",
    icon: Layers,
    title: "7 Purpose-Built Modes",
    description:
      "Switch cleanly between Quick, Professional, Expert, Developer, Creative, Academic, and Business frameworks.",
  },
  {
    code: "03",
    icon: Zap,
    title: "Platform-Agnostic Precision",
    description:
      "Default Universal mode generates clean Markdown prompts without relying on single-vendor lock-in.",
  },
  {
    code: "04",
    icon: Wand2,
    title: "Transparent Improvement Audit",
    description:
      "See exactly what changed and why—clarity upgrades, added context, structural fixes, and missing constraints.",
  },
  {
    code: "05",
    icon: Code2,
    title: "Editable, Versioned Studio",
    description:
      "Refine generated prompts inline, spin up alternative angles, regenerate variations, and export to .md or .txt.",
  },
  {
    code: "06",
    icon: ShieldCheck,
    title: "Secure by Architecture",
    description:
      "API keys stay strictly server-side with rate limiting, input validation, and Supabase Row Level Security.",
  },
];

const STEPS = [
  {
    step: "01",
    accent: "bg-[#FF7A2D]",
    title: "Enter a Raw Idea or Draft",
    description:
      "Type a rough thought like \"Make a portfolio website\" or paste an existing prompt that underperforms.",
  },
  {
    step: "02",
    accent: "bg-[#FFC63E]",
    title: "Choose Mode & Target AI",
    description:
      "Select an enhancement mode, detail depth, and whether you want Universal compatibility or model-specific tuning.",
  },
  {
    step: "03",
    accent: "bg-[#636B7B]",
    title: "Edit, Export, or Save",
    description:
      "Review the structured prompt and improvement rationale, customize inline, copy in one click, or save to your library.",
  },
];

export function HeroPromptLauncher() {
  const router = useRouter();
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
      const res = await fetch("/api/enhance", {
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
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error ?? "Unable to enhance prompt right now.");
        setResult(null);
      } else {
        setResult(data as EnhancePromptResponse);
      }
    } catch {
      setErrorMsg("Network error while contacting the enhancement API.");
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
    <div className="mx-auto max-w-3xl w-full">
      <FloatingWindow
        title="PromptX Quick Enhancer"
        badge={
          <Badge
            variant="outline"
            className="border-[#636B7B]/60 text-[#EFF1F0] bg-[#202723]"
          >
            Universal AI
          </Badge>
        }
        rightSlot={
          <span className="hidden sm:inline text-[11px] font-mono text-[#FFC63E]">
            Mode: {mode}
          </span>
        }
        highlighted
        animateIn={false}
      >
        <form onSubmit={handleQuickEnhance} className="p-3 sm:p-4">
          <label htmlFor="hero-prompt-input" className="sr-only">
            Enter your rough idea or prompt
          </label>
          <textarea
            id="hero-prompt-input"
            rows={2}
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder='Try: "Make a portfolio website" or "Help me debug intermittent slow SQL queries"'
            className="w-full resize-none bg-transparent px-2 py-1 text-sm sm:text-base text-ink placeholder:text-ink-muted focus:outline-none leading-relaxed"
          />

          <div className="mt-2.5 flex flex-col gap-2.5 border-t border-border-subtle pt-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              {ENHANCEMENT_MODES.slice(0, 5).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={cn(
                    "relative rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer border",
                    mode === m.id
                      ? "bg-elevated text-ink border-border-strong"
                      : "text-ink-secondary hover:bg-elevated border-transparent"
                  )}
                >
                  {m.shortLabel}
                </button>
              ))}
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
                Enhance My Prompt
              </Button>
            </div>
          </div>
        </form>
      </FloatingWindow>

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
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copied ? "Copied!" : "Copy to Clipboard"}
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

  const handleCopyShowcase = async () => {
    const ok = await copyTextToClipboard(current.enhancedOutput);
    if (ok) {
      setCopiedShowcase(true);
      toast("Example prompt copied to clipboard.", "success");
      setTimeout(() => setCopiedShowcase(false), 1800);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20 lg:px-8">
      <FadeIn>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end mb-8 lg:mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#FF7A2D] mb-2">
              01 / Transformation
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-ink">
              From one vague line to an executive-grade prompt
            </h2>
            <p className="hidden sm:block mt-2.5 max-w-2xl text-sm sm:text-base text-ink-secondary">
              See how PromptX AI preserves your core intent while adding role clarity,
              constraints, and structured deliverables.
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
                    <motion.span
                      layoutId="showcase-pill"
                      transition={{ duration: 0.22, ease: EASE_SMOOTH }}
                      className="absolute inset-0 rounded-lg bg-elevated border border-border-strong -z-10"
                    />
                  )}
                  {ex.label}
                </button>
              );
            })}
          </div>
        </div>
      </FadeIn>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: EASE_SMOOTH }}
          className="grid grid-cols-1 gap-5 lg:grid-cols-12"
        >
          {/* Before Floating Card */}
          <div className="lg:col-span-4">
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
              badge={
                <Badge
                  variant="outline"
                  className="border-[#636B7B]/60 text-[#FFC63E] bg-[#202723]"
                >
                  Mode: {current.mode}
                </Badge>
              }
              rightSlot={
                <div className="flex items-center gap-3">
                  <Button size="sm" variant="secondary" onClick={handleCopyShowcase}>
                    {copiedShowcase ? (
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copiedShowcase ? "Copied!" : "Copy to Clipboard"}
                  </Button>
                  <Link
                    href={`/studio?idea=${encodeURIComponent(current.rawInput)}&mode=${current.mode}`}
                    className="text-xs font-semibold text-[#FF7A2D] hover:underline inline-flex items-center gap-1"
                  >
                    Try in Studio
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              }
              animateIn={false}
            >
              <div className="p-4 sm:p-5">
                <pre className="max-h-[420px] overflow-y-auto whitespace-pre-wrap rounded-xl border border-border-subtle bg-elevated/60 p-4 font-mono text-xs sm:text-[13px] text-ink leading-relaxed">
                  {current.enhancedOutput}
                </pre>
              </div>
            </FloatingWindow>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

export function SkillsHubHomeSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-6 lg:pt-12 lg:pb-10 lg:px-8">
      <FloatingWindow
        highlighted
        className="border-[#FF7A2D]/50 shadow-[0_0_36px_rgba(255,122,45,0.14)]"
        title="PromptX Skills Hub · Featured"
        badge={<Badge variant="accent">80 Curated Skills + 5 AI Tools</Badge>}
        rightSlot={
          <Link
            href="/skills"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FF7A2D] to-[#FFC63E] px-3 py-1.5 text-xs font-bold text-[#121713] shadow-sm transition-all hover:brightness-105"
          >
            <Boxes className="h-3.5 w-3.5" />
            Explore Skills Hub
          </Link>
        }
        animateIn={false}
      >
        <div className="bg-gradient-to-b from-[#FF7A2D]/[0.06] to-transparent p-5 sm:p-8 space-y-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#FFC63E]">
                Agent Skills Marketplace &amp; Builder
              </p>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-ink">
                Ready-to-Install AI Agent Skills &amp; Video Workflow Packs
              </h2>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Browse 80 curated PromptX skills across Frontend, APIs, Documents, Marketing, Security, and Video &amp; Shorts, generate new skills through PromptX&apos;s prompt enhancer, convert .zip skill packs, and audit with 5 AI Skill Tools.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link
                href="/skills"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#FFC63E]/60 bg-gradient-to-r from-[#FF7A2D] to-[#FFC63E] px-4 py-2.5 text-sm font-bold text-[#121713] shadow-[0_0_20px_rgba(255,122,45,0.28)] transition-all hover:brightness-105 whitespace-nowrap"
              >
                <Boxes className="h-4 w-4" />
                Open Skills Hub
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/skills"
              className="rounded-xl border border-[#FF7A2D]/25 bg-elevated/45 p-4 space-y-1.5 transition-colors hover:border-[#FF7A2D]/60 hover:bg-[#FF7A2D]/[0.07]"
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                <Boxes className="h-4 w-4 text-[#FF7A2D] shrink-0" />
                <span>80 Curated Skills</span>
              </div>
              <p className="text-xs text-ink-secondary leading-relaxed">
                Original skills with practical uses across Web, Security, Databases, and 11 Video &amp; Shorts styles.
              </p>
            </Link>
            <Link
              href="/skills"
              className="rounded-xl border border-[#FFC63E]/25 bg-elevated/45 p-4 space-y-1.5 transition-colors hover:border-[#FFC63E]/60 hover:bg-[#FFC63E]/[0.07]"
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                <Wand2 className="h-4 w-4 text-[#FFC63E] shrink-0" />
                <span>PromptX Generator</span>
              </div>
              <p className="text-xs text-ink-secondary leading-relaxed">
                Every skill prompt is enhanced inside PromptX first, then compiled into a complete SKILL.md pack.
              </p>
            </Link>
            <Link
              href="/skills"
              className="rounded-xl border border-[#FF7A2D]/25 bg-elevated/45 p-4 space-y-1.5 transition-colors hover:border-[#FF7A2D]/60 hover:bg-[#FF7A2D]/[0.07]"
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                <Gauge className="h-4 w-4 text-[#FF7A2D] shrink-0" />
                <span>5 AI Skill Tools</span>
              </div>
              <p className="text-xs text-ink-secondary leading-relaxed">
                Score skill quality (/100), auto-improve rules, audit 9 AI agent compatibility, generate names, or translate.
              </p>
            </Link>
            <Link
              href="/skills"
              className="rounded-xl border border-[#FFC63E]/25 bg-elevated/45 p-4 space-y-1.5 transition-colors hover:border-[#FFC63E]/60 hover:bg-[#FFC63E]/[0.07]"
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                <FileArchive className="h-4 w-4 text-[#FFC63E] shrink-0" />
                <span>.zip &amp; SKILL.md Sync</span>
              </div>
              <p className="text-xs text-ink-secondary leading-relaxed">
                Upload large files or multi-skill .zip packs cleanly—auto-compressed, split, versioned, and exportable.
              </p>
            </Link>
          </div>
        </div>
      </FloatingWindow>
    </section>
  );
}

export function FeaturesAndHowItWorks() {
  return (
    <>
      {/* Supported Platforms Spec Strip */}
      <section className="border-y border-border-subtle bg-[#151b17]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="text-center font-mono text-[11px] uppercase tracking-widest text-ink-muted mb-6">
              Compatible Across Every Leading AI Model
            </p>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-px border border-border-subtle rounded-xl overflow-hidden bg-border-subtle">
            {SUPPORTED_PLATFORMS.map((platform) => (
              <StaggerCard key={platform.name} className="hover:translate-y-0 bg-surface">
                <div className="flex flex-col items-center justify-center px-3 py-4 text-center hover:bg-elevated/60 transition-colors h-full">
                  <span className="text-sm font-semibold text-ink">
                    {platform.name}
                  </span>
                  <span className="text-[11px] font-mono text-ink-muted mt-1">
                    {platform.tag}
                  </span>
                </div>
              </StaggerCard>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Architectural Capabilities Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20 lg:px-8">
        <FadeIn className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#FF7A2D] mb-2">
              02 / Architecture
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-ink">
              Prompt engineering discipline, automated cleanly
            </h2>
          </div>
          <p className="hidden sm:block max-w-md text-sm text-ink-secondary leading-relaxed">
            Every feature exists to raise signal-to-noise ratio and eliminate
            trial-and-error rewriting.
          </p>
        </FadeIn>

        <FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px rounded-2xl border border-border-strong bg-border-subtle overflow-hidden shadow-xl shadow-black/35">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="bg-surface p-6 sm:p-7 hover:bg-elevated/45 transition-colors flex flex-col justify-between gap-4 h-full"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-ink-muted">
                      {feature.code}
                    </span>
                    <Icon className="h-4 w-4 text-[#FF7A2D]" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-ink">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </FadeIn>
      </section>

      {/* How It Works */}
      <section className="border-t border-border-subtle bg-[#151b17]/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20 lg:px-8">
          <FadeIn className="max-w-2xl mb-10">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#FFC63E] mb-2">
              03 / Workflow
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-ink">
              Three steps from rough thought to reliable output
            </h2>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {STEPS.map((item) => (
              <StaggerCard key={item.step}>
                <div className="relative h-full rounded-2xl border border-border-strong bg-surface overflow-hidden p-6 shadow-lg shadow-black/25 hover:border-[#636B7B] transition-colors">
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
              </StaggerCard>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </>
  );
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-20 lg:px-8">
      <FadeIn className="text-center mb-10">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#FF7A2D] mb-2">
          04 / FAQ
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
          Frequently asked questions
        </h2>
      </FadeIn>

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
                    "h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200",
                    isOpen && "rotate-180"
                  )}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: EASE_SMOOTH }}
                    className="overflow-hidden"
                  >
                    <p className="border-t border-border-subtle px-5 py-4 text-sm text-ink-secondary leading-relaxed">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Floating Bottom CTA Window */}
      <div className="mt-14">
        <FloatingWindow
          title="PromptX Studio"
          highlighted
          badge={
            <Badge
              variant="outline"
              className="border-[#636B7B]/60 text-[#FFC63E] bg-[#202723]"
            >
              Ready
            </Badge>
          }
        >
          <div className="p-8 sm:p-10 text-center">
            <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-border-subtle bg-elevated text-ink">
              <Lock className="h-5 w-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-ink">
              Ready to engineer stronger prompts?
            </h3>
            <p className="hidden sm:block mt-2 max-w-xl mx-auto text-sm text-ink-secondary">
              Open the Prompt Studio right away as a guest, or sign in to build your
              searchable library of favorite prompts.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link href="/studio" className={buttonVariants({ size: "lg" })}>
                <Sparkles className="h-4 w-4" />
                Launch Prompt Studio
              </Link>
              <Link
                href="/skills"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className: "border-[#FF7A2D]/50 text-[#EFF1F0] hover:bg-[#FF7A2D]/15",
                })}
              >
                <Boxes className="h-4 w-4 text-[#FF7A2D]" />
                Open Skills Hub
              </Link>
              <Link
                href="/pricing"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                View Plans &amp; Roadmap
              </Link>
            </div>
          </div>
        </FloatingWindow>
      </div>
    </section>
  );
}
