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
import { SkillwickBorderBeam } from "@/components/motion/SkillwickBorderBeam";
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

interface SubToolItem {
  name: string;
  desc: string;
  href?: string;
}

interface ToolOverview {
  id: ToolId;
  tabLabel: string;
  windowTitle: string;
  badgeText: string;
  headline: string;
  plainSummary: string;
  bestFor: string[];
  steps: string[];
  panelToolsHeading: string;
  panelTools: SubToolItem[];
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
      "Skills Hub is your full library of reusable SKILL.md guidebooks. Instead of re-explaining rules every chat, browse 1,540+ tested packs, create custom skills with AI, audit or translate them with 5 built-in AI Skill Tools, and export as .md or .zip.",
    bestFor: [
      "Building websites, React apps, UI animations, or fixing bugs",
      "Getting consistent output in Claude Code, Cursor, Codex & ChatGPT",
      "Saving your favorite guides in My Skills or importing your own",
    ],
    steps: [
      "Pick or generate a skill",
      "Check with AI Skill Tools",
      "Copy or download .zip",
    ],
    panelToolsHeading: "All panels & 5 built-in AI tools inside Skills Hub",
    panelTools: [
      {
        name: "Discover & Categories",
        desc: `Browse ${TOTAL_SKILLS_LABEL} audited skills across coding, UI, motion, security, docs & video.`,
        href: "/skills?section=discover",
      },
      {
        name: "AI Skill Generator",
        desc: "Describe what you want in plain English and AI builds a full SKILL.md pack.",
        href: "/skills?section=generator",
      },
      {
        name: "Quality Analyzer",
        desc: "AI tool that scores clarity, safety & completeness on a 100-point rubric.",
        href: "/skills?section=tools",
      },
      {
        name: "Skill Improver",
        desc: "AI tool that rewrites weak rules and adds missing edge-case instructions.",
        href: "/skills?section=tools",
      },
      {
        name: "Agent Compatibility",
        desc: "Checks how cleanly your skill works across Claude Code, Cursor, ChatGPT & Gemini.",
        href: "/skills?section=tools",
      },
      {
        name: "Name Generator & Translator",
        desc: "Two more AI tools to create clear skill names/tags and translate languages.",
        href: "/skills?section=tools",
      },
      {
        name: "Create Your Own",
        desc: "Write a custom skill from scratch with clean structure and instant preview.",
        href: "/skills?section=create",
      },
      {
        name: "My Skills & Export",
        desc: "Bookmark favorites, edit saved packs, copy files, or download a .zip bundle.",
        href: "/skills?section=my-skills",
      },
    ],
    ctaLabel: "Open Skills Hub",
    ctaHref: "/skills",
    secondaryLabel: "Try 5 AI Skill Tools",
    secondaryHref: "/skills?section=tools",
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
      "Browse over 500 clean prompts organized into 16 beginner-friendly topics—each with simple fill-in blanks so you just replace the bracketed words and paste straight into your favorite AI assistant.",
    bestFor: [
      "Images, videos, websites, UI design, coding, writing, marketing & research",
      "Finding the best prompts fast with All, A–Z, Trending & Popular sorting",
      "Bookmarking favorites to reuse across ChatGPT, Gemini, Claude & AGY",
    ],
    steps: [
      "Choose a topic & sort",
      "Fill in the blanks",
      "Copy & paste into AI",
    ],
    panelToolsHeading: "Tools & filters inside Prompt Library",
    panelTools: [
      {
        name: "16 Topic Categories",
        desc: "Images, Video, Websites, UI Design, Coding, Agents, Marketing, Jobs & more.",
        href: "/prompts",
      },
      {
        name: "Smart Sort Order",
        desc: "Reorder prompts genuinely by All, A–Z, Trending, or Popular in one click.",
        href: "/prompts",
      },
      {
        name: "Search & Fill-In Blanks",
        desc: "Search by keyword and swap [TOPIC] or [AUDIENCE] blanks before copying.",
        href: "/prompts",
      },
      {
        name: "Saved & Open in Studio",
        desc: "Bookmark winners, copy in one click, or refine any prompt inside Studio.",
        href: "/prompts",
      },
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
    badgeText: "7 Style Modes · 6 Targets",
    headline: "Type one messy sentence and get a clear AI prompt",
    plainSummary:
      "Not sure how to phrase what you need? Describe your idea in plain words—or paste an existing weak prompt—and Studio adds role framing, clear steps, constraints, and formatting tuned for your chosen AI app.",
    bestFor: [
      "Turning rough ideas into detailed, structured prompts in one click",
      "Auditing and improving an existing prompt with clear change explanations",
      "Switching effortlessly between 6 target AI apps and 3 detail levels",
    ],
    steps: [
      "Write or paste a prompt",
      "Pick mode & AI target",
      "Copy, edit, or export",
    ],
    panelToolsHeading: "Built-in tools & options inside Prompt Studio",
    panelTools: [
      {
        name: "Create & Improve Tabs",
        desc: "Build a brand-new prompt from scratch or upgrade an existing draft with notes.",
        href: "/studio",
      },
      {
        name: "7 Style Modes",
        desc: "Quick, Professional, Expert, Developer, Creative, Academic & Business.",
        href: "/studio",
      },
      {
        name: "6 Target AI Assistants",
        desc: "Universal AI, ChatGPT, Google Gemini, Claude, DeepSeek & Microsoft Copilot.",
        href: "/studio",
      },
      {
        name: "3 Depth Levels & Export",
        desc: "Choose Concise, Balanced, or Detailed output, edit inline, export .md or .txt.",
        href: "/studio",
      },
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
      "Describe a concept once, choose Images or Video separately (with their own dedicated visual styles and settings), select your target AI app, and get paste-ready prompts with step-by-step instructions.",
    bestFor: [
      "Creating matching image sets with consistent lighting, framing & mood",
      "Planning timed multi-scene video prompts measured cleanly in minutes",
      "Working right away with instant templates or upgrading with AI",
    ],
    steps: [
      "Tell your story",
      "Pick Images or Video",
      "Copy scene prompts",
    ],
    panelToolsHeading: "Dedicated options inside Story → Visuals",
    panelTools: [
      {
        name: "Separate Image Mode",
        desc: "Photography/art styles, mood, aspect ratio (16:9, 9:16, 1:1) & shot count.",
        href: "/studio?view=storyboard",
      },
      {
        name: "Separate Video Mode",
        desc: "Motion/camera styles and multi-scene timelines measured cleanly in minutes.",
        href: "/studio?view=storyboard",
      },
      {
        name: "4 Target AI Apps",
        desc: "Tailored paste instructions for ChatGPT, Gemini, Claude & AGY.",
        href: "/studio?view=storyboard",
      },
      {
        name: "Instant + Improve with AI",
        desc: "Works immediately without an API key, with AI enhancement & Clear button.",
        href: "/studio?view=storyboard",
      },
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
    detail: "Grab tested coding & UI skill packs plus 5 AI Skill Tools.",
    href: "/skills?section=discover",
    accent: "text-[#f97316]",
  },
  {
    title: "Create images or videos",
    recommended: "Story → Visuals",
    detail: "Separate image sets or timed video scenes for ChatGPT, Gemini, Claude & AGY.",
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
    detail: "Turn one plain sentence into structured prompts with 7 modes & 6 targets.",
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
      className="relative mx-auto w-full max-w-7xl px-4 pt-12 pb-10 sm:px-6 lg:pt-16 lg:pb-14 lg:px-8"
    >
      {/* Subtle highlighted spotlight backdrop so "New to Skillwick? Start Here" stands out cleanly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-8 -bottom-2 rounded-3xl bg-[radial-gradient(ellipse_70%_45%_at_50%_0%,rgba(234,88,12,0.14),rgba(234,88,12,0.03)_50%,transparent_80%)]"
      />

      <div className="relative z-10">
        <Reveal duration={0.82} y={22}>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between mb-7">
            <div className="max-w-xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#EA580C]/55 bg-[#EA580C]/15 px-3.5 py-1 text-[11px] font-mono font-semibold uppercase tracking-widest text-[#FF9B52] shadow-sm shadow-[#EA580C]/15">
                <span className="h-2 w-2 rounded-full bg-[#EA580C] animate-pulse" />
                <span>New to Skillwick? Start Here</span>
              </div>
              <h2
                id="explorer-heading"
                className="text-2xl sm:text-3xl lg:text-[2.1rem] font-bold tracking-tight text-ink leading-[1.18]"
              >
                Everything on this website, explained simply
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-ink-secondary leading-relaxed">
                Click any of the 4 panels below to see every built-in AI tool inside it, test a live sample, and jump straight in. Free to explore as a guest.
              </p>
            </div>

            <div className="w-full lg:w-auto lg:shrink-0">
              <GooeyPills<ToolId>
                items={TOOL_TABS}
                activeId={activeTool}
                onSelect={setActiveTool}
                fill="#EA580C"
                radius={10}
                className="rounded-xl border border-[#EA580C]/40 bg-surface p-1 w-full lg:w-auto lg:inline-flex shadow-md shadow-black/30"
                itemsClassName="grid grid-cols-2 gap-1 sm:flex sm:flex-nowrap sm:items-center"
                buttonClassName="rounded-lg px-2.5 sm:px-3 py-2 text-xs font-medium whitespace-nowrap"
              />
            </div>
          </div>
        </Reveal>

        <SkillwickBorderBeam energized borderRadius={16}>
          <FloatingWindow
            title={overview.windowTitle}
            highlighted
            animateIn={false}
            showGlow={false}
            className="border-[#EA580C]/55 [contain:layout_style]"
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
                className="p-5 sm:p-7 space-y-6"
              >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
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
                        <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-2">
                          {overview.steps.map((step, i) => (
                            <span
                              key={step}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-elevated/70 px-2.5 py-1.5 text-xs font-medium text-ink"
                            >
                              <span className="font-mono text-[11px] text-[#f97316]">
                                0{i + 1}
                              </span>
                              <span>{step}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-border-subtle">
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
                </div>

                {/* Detailed Breakdown: Every Tool & Feature Inside This Panel */}
                <div className="border-t border-border-subtle pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-[#f97316]">
                      {overview.panelToolsHeading}
                    </p>
                    <span className="text-[11px] text-ink-muted">
                      Click any tool to open it directly
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                    {overview.panelTools.map((tool) => (
                      <Link
                        key={tool.name}
                        href={tool.href ?? overview.ctaHref}
                        className="group flex flex-col justify-between gap-1.5 rounded-xl border border-border-subtle bg-elevated/45 p-3.5 transition-colors hover:border-[#EA580C]/65 hover:bg-[#EA580C]/10"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-ink group-hover:text-[#FFD29A] transition-colors">
                            {tool.name}
                          </span>
                          <ArrowFwdIcon className="h-3 w-3 shrink-0 text-ink-muted group-hover:text-[#f97316] group-hover:translate-x-0.5 transition-all" />
                        </div>
                        <p className="text-[11px] text-ink-secondary leading-relaxed">
                          {tool.desc}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </FloatingWindow>
        </SkillwickBorderBeam>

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
      </div>
    </section>
  );
}
