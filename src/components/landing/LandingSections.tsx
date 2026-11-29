"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Cpu,
  Layers,
  Lock,
  ShieldCheck,
  Sparkles,
  Wand2,
  Zap,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  ENHANCEMENT_MODES,
  SHOWCASE_EXAMPLES,
} from "@/lib/constants/prompt-config";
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
    icon: Cpu,
    title: "Intent-First AI Engine",
    description:
      "Analyzes what you actually want to achieve before structuring the prompt—never padding with generic fluff.",
  },
  {
    icon: Layers,
    title: "7 Purpose-Built Modes",
    description:
      "Switch cleanly between Quick, Professional, Expert, Developer, Creative, Academic, and Business frameworks.",
  },
  {
    icon: Zap,
    title: "Platform-Agnostic Precision",
    description:
      "Default Universal mode generates clean Markdown prompts without relying on single-vendor lock-in.",
  },
  {
    icon: Wand2,
    title: "Transparent Improvement Audit",
    description:
      "See exactly what changed and why—clarity upgrades, added context, structural fixes, and missing constraints.",
  },
  {
    icon: Code2,
    title: "Editable, Versioned Studio",
    description:
      "Refine generated prompts inline, spin up alternative angles, regenerate variations, and export to .md or .txt.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by Architecture",
    description:
      "API keys stay strictly server-side with rate limiting, input validation, and Supabase Row Level Security.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Enter a Raw Idea or Draft",
    description:
      "Type a rough thought like \"Make a portfolio website\" or paste an existing prompt that underperforms.",
  },
  {
    step: "02",
    title: "Choose Mode & Target AI",
    description:
      "Select an enhancement mode, detail depth, and whether you want Universal compatibility or model-specific tuning.",
  },
  {
    step: "03",
    title: "Edit, Export, or Save",
    description:
      "Review the structured prompt and improvement rationale, customize inline, copy in one click, or save to your library.",
  },
];

const FAQS = [
  {
    q: "Do I need an account to try PromptX AI?",
    a: "No. Visitors can open the Prompt Studio or test the hero enhancer right away. Creating a free account unlocks saved prompt history, favorites, dashboard analytics, and synced preferences.",
  },
  {
    q: "Which AI assistants work with PromptX AI outputs?",
    a: "All of them. Universal mode is the default and produces clean, model-agnostic prompt structures that perform strongly in ChatGPT, Google Gemini, Claude, DeepSeek, Microsoft Copilot, and Grok.",
  },
  {
    q: "Does PromptX AI just wrap my text in a static template?",
    a: "No. Every enhancement is generated dynamically by an LLM prompt-architect pipeline on the server that inspects your intent, selects only relevant sections, and preserves your original goal.",
  },
  {
    q: "How are my API keys and saved prompts protected?",
    a: "Provider API keys remain strictly on the server in environment variables and are never shipped to the browser. Saved user prompts in Supabase are protected with Row Level Security (RLS) so only you can view or delete your records.",
  },
  {
    q: "What happens if an AI provider key is not configured yet?",
    a: "PromptX AI never fabricates fake AI results. If no server API key is configured, it displays a clear setup banner explaining which environment variable to add.",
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

  const handleOpenInStudio = () => {
    const params = new URLSearchParams();
    if (idea.trim()) params.set("idea", idea.trim());
    params.set("mode", mode);
    router.push(`/studio?${params.toString()}`);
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
      <form
        onSubmit={handleQuickEnhance}
        className="rounded-2xl border border-border-strong bg-surface p-3 sm:p-4 shadow-xl"
      >
        <label htmlFor="hero-prompt-input" className="sr-only">
          Enter your rough idea or prompt
        </label>
        <textarea
          id="hero-prompt-input"
          rows={3}
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder='Try: "Make a portfolio website" or "Help me debug intermittent slow SQL queries"'
          className="w-full resize-none bg-transparent px-2 py-1.5 text-sm sm:text-base text-ink placeholder:text-ink-muted focus:outline-none leading-relaxed"
        />

        <div className="mt-3 flex flex-col gap-3 border-t border-border-subtle pt-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            {ENHANCEMENT_MODES.slice(0, 5).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={cn(
                  "rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer border",
                  mode === m.id
                    ? "bg-elevated text-ink border-border-strong"
                    : "text-ink-secondary hover:bg-elevated border-transparent"
                )}
              >
                {m.shortLabel}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleOpenInStudio}
            >
              Full Studio
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
            <Button type="submit" size="md" loading={loading}>
              <Sparkles className="h-4 w-4" />
              Enhance My Prompt
            </Button>
          </div>
        </div>
      </form>

      {/* Inline Result or Clear Setup Notice */}
      <AnimatePresence>
        {(result || errorMsg) && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className="mt-4 rounded-2xl border border-border-strong bg-surface p-4 sm:p-5 text-left shadow-xl"
          >
            {errorMsg ? (
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-medium text-amber-600 dark:text-amber-300">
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
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="default">{result.title}</Badge>
                    <span className="text-xs text-ink-muted">
                      via {result.provider} ({result.model})
                    </span>
                  </div>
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
                </div>
                <pre className="max-h-72 overflow-y-auto whitespace-pre-wrap rounded-xl border border-border-subtle bg-elevated/60 p-3.5 font-mono text-xs text-ink leading-relaxed">
                  {result.enhancedPrompt}
                </pre>
              </div>
            ) : null}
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
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end mb-8">
        <div>
          <Badge variant="outline" className="mb-3">
            Before & After Transformation
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            From one vague line to an executive-grade prompt
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-ink-secondary">
            See how PromptX AI preserves your core intent while adding role clarity,
            constraints, and structured deliverables.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {SHOWCASE_EXAMPLES.map((ex) => (
            <button
              key={ex.id}
              type="button"
              onClick={() => setSelectedId(ex.id)}
              className={cn(
                "rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer border",
                selectedId === ex.id
                  ? "border-border-strong bg-elevated text-ink"
                  : "border-border-subtle bg-surface text-ink-secondary hover:text-ink"
              )}
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Before */}
        <div className="lg:col-span-4 rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <Badge variant="outline">Original Input</Badge>
              <span className="text-xs text-ink-muted">{current.category}</span>
            </div>
            <div className="rounded-xl border border-dashed border-border-strong bg-elevated/50 p-4 font-mono text-sm text-ink">
              “{current.rawInput}”
            </div>
            <div className="mt-5 space-y-2.5">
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

        {/* After */}
        <div className="lg:col-span-8 rounded-2xl border border-border-strong bg-surface p-5 sm:p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <Badge variant="default">Enhanced Output</Badge>
              <Badge variant="outline">Mode: {current.mode}</Badge>
            </div>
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
                className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
              >
                Try this in Studio
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
          <pre className="max-h-[420px] overflow-y-auto whitespace-pre-wrap rounded-xl border border-border-subtle bg-elevated/60 p-4 font-mono text-xs sm:text-[13px] text-ink leading-relaxed">
            {current.enhancedOutput}
          </pre>
        </div>
      </div>
    </section>
  );
}

export function FeaturesAndHowItWorks() {
  return (
    <>
      {/* Supported Platforms */}
      <section className="border-y border-border-subtle bg-surface/40">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-ink-muted mb-6">
            Model-Agnostic Output Engineered For Every Leading Assistant
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {SUPPORTED_PLATFORMS.map((platform) => (
              <div
                key={platform.name}
                className="flex flex-col items-center justify-center rounded-xl border border-border-subtle bg-surface px-3 py-3 text-center"
              >
                <span className="text-sm font-semibold text-ink">
                  {platform.name}
                </span>
                <span className="text-[11px] text-ink-muted mt-0.5">
                  {platform.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <Badge variant="outline" className="mb-3">
            Built For Real Workflows
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            Prompt engineering discipline, automated cleanly
          </h2>
          <p className="mt-2 text-sm sm:text-base text-ink-secondary">
            Every feature exists to raise signal-to-noise ratio and eliminate trial-and-error
            rewriting.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-border-subtle bg-surface p-6 transition-colors hover:border-border-strong"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-elevated text-ink">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-ink">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t border-border-subtle bg-surface/35">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge variant="default" className="mb-3">
              How It Works
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              Three steps from rough thought to reliable output
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-border-subtle bg-surface p-6"
              >
                <span className="font-mono text-xs font-bold text-ink-muted">
                  STEP {item.step}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center mb-10">
        <Badge variant="default" className="mb-3">
          FAQ
        </Badge>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
          Frequently asked questions
        </h2>
      </div>

      <div className="space-y-3">
        {FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.q}
              className="rounded-2xl border border-border-subtle bg-surface overflow-hidden"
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
                    transition={{ duration: 0.18 }}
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

      {/* Bottom CTA */}
      <div className="mt-14 rounded-3xl border border-border-strong bg-surface p-8 sm:p-10 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-border-subtle bg-elevated text-ink">
          <Lock className="h-5 w-5" />
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-ink">
          Ready to engineer stronger prompts?
        </h3>
        <p className="mt-2 max-w-xl mx-auto text-sm text-ink-secondary">
          Open the Prompt Studio right away as a guest, or sign in to build your
          searchable library of favorite prompts.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link href="/studio">
            <Button size="lg">
              <Sparkles className="h-4 w-4" />
              Launch Prompt Studio
            </Button>
          </Link>
          <Link href="/pricing">
            <Button size="lg" variant="outline">
              View Plans & Roadmap
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
