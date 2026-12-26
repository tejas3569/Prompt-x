"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowFwdIcon,
  CheckMarkIcon,
  GuideBookIcon,
  SculptWandIcon,
  SkillGridIcon,
  WickSparkIcon,
} from "@/components/icons/SkillwickIcons";
import { CopyMorph } from "@/components/motion/CopyMorph";
import { GooeyPills } from "@/components/motion/GooeyPills";
import { LiquidMetalButton } from "@/components/motion/LiquidMetalCta";
import {
  Reveal,
  RevealItem,
  RevealStagger,
} from "@/components/motion/Reveal";
import { SkillwickBotAvatar } from "@/components/motion/SkillwickBotAvatar";
import { TiltSurface } from "@/components/motion/TiltSurface";
import { useApp } from "@/components/providers/AppProviders";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonVariants } from "@/components/ui/Button";
import {
  EASE_SMOOTH,
  FloatingWindow,
} from "@/components/ui/MotionPrimitives";
import { TOTAL_SKILLS_LABEL } from "@/lib/constants/site-stats";
import { cn } from "@/lib/utils/cn";
import { copyTextToClipboard } from "@/lib/utils/export";

type ToolId = "skills" | "prompts" | "studio" | "storyboard";

interface ToolOverview {
  id: ToolId;
  tabLabel: string;
  windowTitle: string;
  badgeText: string;
  headline: string;
  plainSummary: string;
  bestFor: string[];
  steps: string[];
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  botType: "clover" | "droid" | "mech" | "star";
  botColor: string;
}

const TOOL_OVERVIEWS: Record<ToolId, ToolOverview> = {
  skills: {
    id: "skills",
    tabLabel: "Skills Hub",
    windowTitle: "1 · Skills Hub",
    badgeText: `${TOTAL_SKILLS_LABEL} Ready Skills`,
    headline: "Teach your AI assistant to follow proven instructions",
    plainSummary:
      "Skills are reusable SKILL.md guidebooks. Instead of re-explaining rules every chat, grab a tested skill pack, tailor it with AI, and paste or download it in seconds.",
    bestFor: [
      "Building websites, React apps, UI animations, or fixing bugs",
      "Getting consistent output in Claude Code, Cursor, Codex & ChatGPT",
      "Saving your favorite guides or generating brand-new skills with AI",
    ],
    steps: [
      "Pick a ready skill",
      "Check quality score",
      "Copy or download .zip",
    ],
    ctaLabel: "Open Skills Hub",
    ctaHref: "/skills",
    secondaryLabel: "Try AI Skill Generator",
    secondaryHref: "/skills?section=generator",
    botType: "clover",
    botColor: "#EA580C",
  },
  prompts: {
    id: "prompts",
    tabLabel: "Prompt Library",
    windowTitle: "2 · Prompt Library",
    badgeText: "500+ Ready Prompts",
    headline: "Copy-and-paste prompts for almost any everyday task",
    plainSummary:
      "Browse over 500 clean prompts organized into 16 beginner-friendly topics—with simple fill-in blanks so you just swap in your topic and send.",
    bestFor: [
      "Images, videos, websites, UI design, coding, writing & marketing",
      "Sorting by All, A–Z, Trending, or Popular to find winners fast",
      "Bookmarking favorites to reuse across ChatGPT, Gemini, Claude & AGY",
    ],
    steps: [
      "Choose a topic",
      "Fill in the blanks",
      "Copy & paste into AI",
    ],
    ctaLabel: "Browse 500+ Prompts",
    ctaHref: "/prompts",
    secondaryLabel: "Open Story → Visuals",
    secondaryHref: "/studio?view=storyboard",
    botType: "droid",
    botColor: "#F59E0B",
  },
  studio: {
    id: "studio",
    tabLabel: "Prompt Studio",
    windowTitle: "3 · AI Prompt Studio",
    badgeText: "7 Style Modes",
    headline: "Type one messy sentence and get a clear AI prompt",
    plainSummary:
      "Not sure how to phrase what you need? Describe it in plain English and Studio adds role, structure, constraints, and formatting automatically.",
    bestFor: [
      "Turning rough ideas into detailed instructions in one click",
      "Improving an existing prompt that gave you weak AI answers",
      "Tuning output for ChatGPT, Gemini, Claude, DeepSeek, or Copilot",
    ],
    steps: [
      "Write a short idea",
      "Pick style & AI app",
      "Copy, edit, or export",
    ],
    ctaLabel: "Open Prompt Studio",
    ctaHref: "/studio",
    secondaryLabel: "Try with a sample idea",
    secondaryHref:
      "/studio?idea=Build%20a%20clean%20personal%20portfolio%20website&mode=professional",
    botType: "mech",
    botColor: "#38BDF8",
  },
  storyboard: {
    id: "storyboard",
    tabLabel: "Story → Visuals",
    windowTitle: "4 · Story → Visuals",
    badgeText: "Image & Video Prompts",
    headline: "Turn any story or idea into ready image or video scenes",
    plainSummary:
      "Choose Images or Video separately, pick your visual style, aspect ratio or length, and target app (ChatGPT, Gemini, Claude, or AGY) to generate paste-ready prompts.",
    bestFor: [
      "Generating matching image sets with consistent lighting & framing",
      "Planning timed multi-scene video prompts measured cleanly in minutes",
      "Getting exact step-by-step paste guidance for your chosen AI app",
    ],
    steps: [
      "Tell your story",
      "Pick Images or Video",
      "Copy scene prompts",
    ],
    ctaLabel: "Open Story → Visuals",
    ctaHref: "/studio?view=storyboard",
    secondaryLabel: "Explore Visual Prompts",
    secondaryHref: "/prompts",
    botType: "star",
    botColor: "#34D399",
  },
};

const TOOL_TABS: Array<{ id: ToolId; label: React.ReactNode }> = [
  {
    id: "skills",
    label: (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
        <SkillGridIcon className="h-3.5 w-3.5 shrink-0" />
        <span>Skills Hub</span>
      </span>
    ),
  },
  {
    id: "prompts",
    label: (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
        <GuideBookIcon className="h-3.5 w-3.5 shrink-0" />
        <span>Prompt Library</span>
      </span>
    ),
  },
  {
    id: "studio",
    label: (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
        <WickSparkIcon className="h-3.5 w-3.5 shrink-0" />
        <span>Prompt Studio</span>
      </span>
    ),
  },
  {
    id: "storyboard",
    label: (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
        <SculptWandIcon className="h-3.5 w-3.5 shrink-0" />
        <span>Story → Visuals</span>
      </span>
    ),
  },
];

const SKILL_SAMPLES = [
  {
    id: "frontend",
    label: "Frontend Design",
    meta: "UI & Motion · Claude Code / Cursor",
    snippet:
      "# Frontend Design Skill\n- Establish a clear typographic hierarchy & balanced spacing.\n- Use purposeful motion with reduced-motion accessibility.\n- Avoid generic templates; verify contrast >= 4.5:1 on text.",
  },
  {
    id: "reviewer",
    label: "Code Reviewer",
    meta: "Testing & QA · Universal AI",
    snippet:
      "# Code Reviewer Skill\n- Flag logic bugs, race conditions, and missing edge cases.\n- Check input sanitization, auth checks, and secret exposure.\n- Give concise, line-specific fixes before style comments.",
  },
  {
    id: "docs",
    label: "Clear Docs",
    meta: "Writing · ChatGPT / Claude",
    snippet:
      "# Clear Documentation Skill\n- Lead with a 2-sentence plain-English overview.\n- Include one copy-pasteable quickstart example.\n- Keep steps short, numbered, and jargon-free.",
  },
] as const;

const PROMPT_SAMPLES = [
  {
    id: "images",
    label: "Images",
    meta: "Copy-ready · 3 blanks",
    snippet:
      "Create an editorial photograph of [SUBJECT] in [SETTING]. Lighting: soft natural window light, crisp texture detail, 85mm lens look, balanced framing, zero text overlay.",
  },
  {
    id: "websites",
    label: "Websites",
    meta: "Copy-ready · 2 blanks",
    snippet:
      "Build a responsive landing page for [PRODUCT] aimed at [AUDIENCE]. Include a clear hero value prop, interactive feature overview, FAQ accordion, and accessible contrast.",
  },
  {
    id: "coding",
    label: "Coding",
    meta: "Copy-ready · 2 blanks",
    snippet:
      "Refactor [FILE_OR_FUNCTION] to fix [PROBLEM] without changing public behavior. Explain the root cause in 3 bullets and provide minimal, tested code changes.",
  },
  {
    id: "marketing",
    label: "Marketing",
    meta: "Copy-ready · 3 blanks",
    snippet:
      "Write a crisp launch post for [PRODUCT] targeting [AUDIENCE]. Highlight [MAIN_BENEFIT] in plain language with one strong hook, 3 short bullets, and a clear CTA.",
  },
] as const;

const STUDIO_MODE_SAMPLES = [
  {
    id: "quick",
    label: "Quick",
    snippet:
      "Outline a clean product launch page with a headline, 3 benefits, social proof, and a clear sign-up button. Keep it concise.",
  },
  {
    id: "professional",
    label: "Professional",
    snippet:
      "ROLE: Conversion-focused product strategist.\nTASK: Structure a launch page for [product] with value prop, audience proof, FAQ, and measurable CTA.",
  },
  {
    id: "developer",
    label: "Developer",
    snippet:
      "Build a semantic Next.js + Tailwind launch page. Requirements: zero layout shift, WCAG AA contrast, responsive grid, and reusable section components.",
  },
  {
    id: "creative",
    label: "Creative",
    snippet:
      "Craft an unforgettable launch page voice—bold editorial headline, vivid one-line benefit stories, crisp visual rhythm, and a human-sounding sign-up hook.",
  },
] as const;

const QUICK_GOALS = [
  {
    title: "Build a website or app",
    recommended: "Skills Hub",
    detail: "Grab tested coding & UI skill packs ready for Cursor or Claude Code.",
    href: "/skills?section=discover",
    accent: "text-[#f97316]",
  },
  {
    title: "Create images or videos",
    recommended: "Story → Visuals",
    detail: "Get separate image sets or timed video scenes for your favorite AI app.",
    href: "/studio?view=storyboard",
    accent: "text-[#34D399]",
  },
  {
    title: "Find a ready prompt fast",
    recommended: "Prompt Library",
    detail: "Search 500+ copy-ready prompts with fill-in blanks across 16 topics.",
    href: "/prompts",
    accent: "text-[#FFC63E]",
  },
  {
    title: "Improve a rough idea",
    recommended: "Prompt Studio",
    detail: "Turn one plain sentence into structured, high-clarity AI instructions.",
    href: "/studio",
    accent: "text-[#38BDF8]",
  },
];

export function WebsiteExplorerSection() {
  const { toast } = useApp();
  const [activeTool, setActiveTool] = useState<ToolId>("skills");
  const [skillSampleId, setSkillSampleId] = useState<string>(SKILL_SAMPLES[0].id);
  const [promptSampleId, setPromptSampleId] = useState<string>(PROMPT_SAMPLES[0].id);
  const [studioModeId, setStudioModeId] = useState<string>("professional");
  const [storyKind, setStoryKind] = useState<"image" | "video">("image");
  const [storyApp, setStoryApp] = useState<"ChatGPT" | "Gemini" | "Claude" | "AGY">("ChatGPT");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const overview = TOOL_OVERVIEWS[activeTool];

  const activeSkillSample =
    SKILL_SAMPLES.find((s) => s.id === skillSampleId) ?? SKILL_SAMPLES[0];
  const activePromptSample =
    PROMPT_SAMPLES.find((p) => p.id === promptSampleId) ?? PROMPT_SAMPLES[0];
  const activeStudioSample =
    STUDIO_MODE_SAMPLES.find((m) => m.id === studioModeId) ?? STUDIO_MODE_SAMPLES[1];

  const activeStorySnippet =
    storyKind === "image"
      ? `Target: ${storyApp} · Images (16:9 Wide)\n\nShot 01 (Hero): Matte-black desk lamp glowing warmly over a dark wooden notebook, soft rain outside window, natural photography texture, calm minimalist framing.`
      : `Target: ${storyApp} · Video (1 min storyboard)\n\nScene 01 (0:00–0:20): Slow push-in toward a glowing notebook on a quiet rainy evening desk.\nScene 02 (0:20–0:40): Smooth pan across handwritten sketches coming into crisp focus.\nScene 03 (0:40–1:00): Wide warm reveal of the finished workspace.`;

  const currentCopyText =
    activeTool === "skills"
      ? activeSkillSample.snippet
      : activeTool === "prompts"
        ? activePromptSample.snippet
        : activeTool === "studio"
          ? activeStudioSample.snippet
          : activeStorySnippet;

  const handleCopyPreview = async () => {
    const ok = await copyTextToClipboard(currentCopyText);
    if (ok) {
      setCopiedId(activeTool);
      toast("Sample copied to clipboard — paste it into any AI app.", "success");
      setTimeout(() => setCopiedId(null), 1600);
    }
  };

  return (
    <section
      aria-labelledby="explorer-heading"
      className="mx-auto w-full max-w-7xl px-4 pt-12 pb-6 sm:px-6 lg:pt-16 lg:pb-10 lg:px-8"
    >
      <Reveal duration={0.82} y={22}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between mb-7">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#f97316] mb-2">
              New to Skillwick? Start Here
            </p>
            <h2
              id="explorer-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-ink leading-[1.2]"
            >
              Everything on this website, in one simple tour
            </h2>
            <p className="mt-2 text-sm sm:text-base text-ink-secondary leading-relaxed">
              Click any of the 4 tools to see what it does, try a live sample, and jump straight in. No sign-in required to explore.
            </p>
          </div>

          <div className="w-full lg:w-auto lg:shrink-0">
            <GooeyPills<ToolId>
              items={TOOL_TABS}
              activeId={activeTool}
              onSelect={setActiveTool}
              fill="#EA580C"
              radius={10}
              className="rounded-xl border border-border-subtle bg-surface p-1 w-full lg:w-auto lg:inline-flex"
              itemsClassName="grid grid-cols-2 gap-1 sm:flex sm:flex-nowrap sm:items-center"
              buttonClassName="rounded-lg px-2.5 sm:px-3 py-2 text-xs font-medium whitespace-nowrap"
            />
          </div>
        </div>
      </Reveal>

      <FloatingWindow
        title={overview.windowTitle}
        highlighted
        animateIn={false}
        showGlow={false}
        className="[contain:layout_style]"
        badge={
          <span className="hidden sm:inline-flex">
            <Badge variant="accent">{overview.badgeText}</Badge>
          </span>
        }
        rightSlot={
          <div className="inline-flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline text-[11px] font-mono text-ink-muted whitespace-nowrap">
              Free · Guest Ready
            </span>
            <SkillwickBotAvatar
              type={overview.botType}
              color={overview.botColor}
              size={22}
              state="default"
              label={`${overview.tabLabel} helper bot`}
            />
          </div>
        }
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={overview.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: EASE_SMOOTH }}
            className="grid grid-cols-1 gap-6 p-5 sm:p-7 lg:grid-cols-12 lg:items-stretch"
          >
            {/* Left Plain-English Overview */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-ink leading-snug">
                    {overview.headline}
                  </h3>
                  <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                    {overview.plainSummary}
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Best for
                  </p>
                  <ul className="space-y-2">
                    {overview.bestFor.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-ink-secondary"
                      >
                        <CheckMarkIcon className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-2.5">
                    3-step flow
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {overview.steps.map((step, i) => (
                      <React.Fragment key={step}>
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-elevated/70 px-2.5 py-1.5 text-xs font-medium text-ink">
                          <span className="font-mono text-[11px] text-[#f97316]">
                            0{i + 1}
                          </span>
                          <span>{step}</span>
                        </span>
                        {i < overview.steps.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="text-xs text-ink-muted"
                          >
                            →
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-border-subtle">
                <LiquidMetalButton borderRadius={12}>
                  <Link
                    href={overview.ctaHref}
                    className={buttonVariants({
                      size: "md",
                      className:
                        "bg-[#EA580C] border border-[#EA580C] text-[#F3F5F7] hover:bg-[#F97316]",
                    })}
                  >
                    <span>{overview.ctaLabel}</span>
                    <ArrowFwdIcon className="h-4 w-4" />
                  </Link>
                </LiquidMetalButton>
                <Link
                  href={overview.secondaryHref}
                  className={buttonVariants({ variant: "outline", size: "md" })}
                >
                  {overview.secondaryLabel}
                </Link>
              </div>
            </div>

            {/* Right Interactive Live Sample Box */}
            <div className="lg:col-span-6 flex flex-col rounded-2xl border border-border-subtle bg-[#0B0F13] p-4 sm:p-5 gap-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#f97316]">
                  Try a live sample
                </span>
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  onClick={handleCopyPreview}
                >
                  <CopyMorph copied={copiedId === activeTool} />
                </Button>
              </div>

              {/* Contextual Interactive Controls per Tool */}
              {activeTool === "skills" && (
                <div className="flex flex-wrap gap-1.5">
                  {SKILL_SAMPLES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSkillSampleId(s.id)}
                      className={cn(
                        "rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                        skillSampleId === s.id
                          ? "border-[#EA580C] bg-[#EA580C]/15 text-ink"
                          : "border-border-subtle bg-elevated/50 text-ink-secondary hover:text-ink hover:border-border-strong"
                      )}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              )}

              {activeTool === "prompts" && (
                <div className="flex flex-wrap gap-1.5">
                  {PROMPT_SAMPLES.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPromptSampleId(p.id)}
                      className={cn(
                        "rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                        promptSampleId === p.id
                          ? "border-[#EA580C] bg-[#EA580C]/15 text-ink"
                          : "border-border-subtle bg-elevated/50 text-ink-secondary hover:text-ink hover:border-border-strong"
                      )}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              )}

              {activeTool === "studio" && (
                <div className="space-y-2">
                  <p className="text-[11px] font-mono text-ink-muted">
                    Idea: &ldquo;Plan a product launch page&rdquo; — switch tone:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {STUDIO_MODE_SAMPLES.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setStudioModeId(m.id)}
                        className={cn(
                          "rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                          studioModeId === m.id
                            ? "border-[#EA580C] bg-[#EA580C]/15 text-ink"
                            : "border-border-subtle bg-elevated/50 text-ink-secondary hover:text-ink hover:border-border-strong"
                        )}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeTool === "storyboard" && (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex rounded-lg border border-border-subtle bg-surface p-0.5">
                    {(["image", "video"] as const).map((kind) => (
                      <button
                        key={kind}
                        type="button"
                        onClick={() => setStoryKind(kind)}
                        className={cn(
                          "rounded-md px-3 py-1 text-xs font-medium transition-colors cursor-pointer",
                          storyKind === kind
                            ? "bg-[#EA580C] text-[#F3F5F7]"
                            : "text-ink-secondary hover:text-ink"
                        )}
                      >
                        {kind === "image" ? "Images" : "Video"}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {(["ChatGPT", "Gemini", "Claude", "AGY"] as const).map((app) => (
                      <button
                        key={app}
                        type="button"
                        onClick={() => setStoryApp(app)}
                        className={cn(
                          "rounded-md border px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                          storyApp === app
                            ? "border-[#34D399]/70 bg-[#34D399]/10 text-[#6EE7B7]"
                            : "border-border-subtle text-ink-secondary hover:text-ink"
                        )}
                      >
                        {app}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <pre
                tabIndex={0}
                aria-label={`${overview.tabLabel} interactive sample preview`}
                className="flex-1 min-h-[140px] overflow-y-auto whitespace-pre-wrap rounded-xl border border-border-subtle bg-elevated/60 p-4 font-mono text-xs text-ink leading-relaxed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]"
              >
                {currentCopyText}
              </pre>

              <div className="flex items-center justify-between text-[11px] text-ink-muted">
                <span className="font-mono">
                  {activeTool === "skills"
                    ? activeSkillSample.meta
                    : activeTool === "prompts"
                      ? activePromptSample.meta
                      : activeTool === "studio"
                        ? `Mode: ${activeStudioSample.label} · Universal AI`
                        : `Format: ${storyKind === "image" ? "Image prompts" : "Timed video scenes"} · ${storyApp}`}
                </span>
                <span>Click Copy to test it</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </FloatingWindow>

      {/* Quick Goal Picker — helps complete beginners jump straight to the right page */}
      <Reveal duration={0.74} y={16} className="mt-6">
        <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted mb-3">
          Not sure where to start? Pick your goal
        </p>
        <RevealStagger
          stagger={0.06}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {QUICK_GOALS.map((goal) => (
            <RevealItem key={goal.title} y={14} duration={0.62}>
              <TiltSurface maxTiltDeg={3} className="h-full">
                <Link
                  href={goal.href}
                  className="group flex h-full flex-col justify-between gap-2.5 rounded-xl border border-border-subtle bg-surface p-4 transition-[transform,border-color,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#EA580C]/65 hover:bg-elevated/55"
                >
                  <div className="space-y-1">
                    <span className={cn("font-mono text-[10px] uppercase tracking-wider", goal.accent)}>
                      Go to {goal.recommended}
                    </span>
                    <h3 className="text-sm font-semibold text-ink">
                      {goal.title}
                    </h3>
                    <p className="text-xs text-ink-secondary leading-relaxed">
                      {goal.detail}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-secondary group-hover:text-[#f97316] transition-colors">
                    <span>Open tool</span>
                    <ArrowFwdIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </TiltSurface>
            </RevealItem>
          ))}
        </RevealStagger>
      </Reveal>
    </section>
  );
}
