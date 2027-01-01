"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { BotAvatarType } from "bot-avatars";
import {
  ArrowFwdIcon,
  GuideBookIcon,
  SculptWandIcon,
  SkillGridIcon,
  WickSparkIcon,
} from "@/components/icons/SkillwickIcons";
import { CopyMorph } from "@/components/motion/CopyMorph";
import { GooeyPills } from "@/components/motion/GooeyPills";
import {
  Reveal,
  RevealItem,
  RevealStagger,
} from "@/components/motion/Reveal";
import { SkillwickBotAvatar } from "@/components/motion/SkillwickBotAvatar";
import { SkillwickOrb } from "@/components/motion/SkillwickOrbs";
import { useApp } from "@/components/providers/AppProviders";
import { TypewriterSplitText } from "@/components/ui/TypewriterText";
import { buttonVariants } from "@/components/ui/Button";
import { EASE_SMOOTH } from "@/components/ui/MotionPrimitives";
import { TOTAL_SKILLS_LABEL } from "@/lib/constants/site-stats";
import { cn } from "@/lib/utils/cn";
import { copyTextToClipboard } from "@/lib/utils/export";

type ToolId = "finder" | "skills" | "prompts" | "studio" | "storyboard";

interface SubToolItem {
  name: string;
  desc: string;
  href: string;
}

interface ToolOverview {
  id: ToolId;
  tabLabel: string;
  badgeText: string;
  headline: string;
  summary: string;
  steps: string[];
  toolsLabel: string;
  tools: SubToolItem[];
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  botType: BotAvatarType;
  botColor: string;
}

const TOOL_OVERVIEWS: Record<ToolId, ToolOverview> = {
  finder: {
    id: "finder",
    tabLabel: "Idea Matcher",
    badgeText: "New · Beginner Guide",
    headline: "Describe your idea → get the best Skill & Prompt",
    summary:
      "Not sure where to start? Type your idea, answer 2–3 quick taps, and we match what already exists—or build a custom Skill + Prompt pack for you.",
    steps: ["Type your idea", "Answer quick taps", "Copy or generate"],
    toolsLabel: "Inside Idea Matcher",
    tools: [
      { name: "Smart Q&A Guide", desc: "Adapts to websites, video & more", href: "/finder" },
      { name: "Instant Catalog Match", desc: `Checks ${TOTAL_SKILLS_LABEL} skills & 500+ prompts`, href: "/finder" },
      { name: "Custom Pack Builder", desc: "Creates missing Skill + Prompt", href: "/finder" },
      { name: "Website & Story Presets", desc: "1-tap starter ideas", href: "/finder?idea=I%20want%20to%20build%20a%20modern%20website&domain=website" },
    ],
    ctaLabel: "Try Idea Matcher",
    ctaHref: "/finder",
    secondaryLabel: "Match a Story",
    secondaryHref: "/finder?idea=Turn%20my%20story%20into%20animated%20video%20scenes&domain=story-visual",
    botType: "clover",
    botColor: "#FB923C",
  },
  skills: {
    id: "skills",
    tabLabel: "Skills Hub",
    badgeText: `${TOTAL_SKILLS_LABEL} Skills`,
    headline: "Reusable AI guidebooks & 5 built-in tools",
    summary:
      "Browse audited SKILL.md packs for Claude Code, Cursor, Codex & ChatGPT—or build, audit, and export your own.",
    steps: ["Pick or generate", "Run 5 AI tools", "Copy or .zip"],
    toolsLabel: "Inside Skills Hub",
    tools: [
      { name: "Discover & Categories", desc: `${TOTAL_SKILLS_LABEL} audited skills`, href: "/skills?section=discover" },
      { name: "AI Skill Generator", desc: "Build a skill from plain text", href: "/skills?section=generator" },
      { name: "Quality Analyzer", desc: "100-point rubric score", href: "/skills?section=tools" },
      { name: "Skill Improver", desc: "Fix gaps & sharpen rules", href: "/skills?section=tools" },
      { name: "Agent Compatibility", desc: "Test across AI assistants", href: "/skills?section=tools" },
      { name: "Name Generator", desc: "Clean names & tags", href: "/skills?section=tools" },
      { name: "AI Translator", desc: "Translate to any language", href: "/skills?section=tools" },
      { name: "Create & My Skills", desc: "Custom editor, save & .zip", href: "/skills?section=my-skills" },
    ],
    ctaLabel: "Open Skills Hub",
    ctaHref: "/skills",
    secondaryLabel: "AI Skill Tools",
    secondaryHref: "/skills?section=tools",
    botType: "clover",
    botColor: "#EA580C",
  },
  prompts: {
    id: "prompts",
    tabLabel: "Prompt Library",
    badgeText: "500+ Prompts",
    headline: "Copy-ready prompts across 16 topics",
    summary:
      "Find tested prompts for images, video, websites, UI, coding & writing. Fill in the blanks and paste.",
    steps: ["Pick topic & sort", "Fill blanks", "Copy & paste"],
    toolsLabel: "Inside Prompt Library",
    tools: [
      { name: "16 Topic Categories", desc: "Images, video, code & more", href: "/prompts" },
      { name: "Smart Sort", desc: "All · A–Z · Trending · Popular", href: "/prompts" },
      { name: "Search & Blanks", desc: "Swap [TOPIC] fast", href: "/prompts" },
      { name: "Saved & Studio", desc: "Bookmark or refine in Studio", href: "/prompts" },
    ],
    ctaLabel: "Browse Prompts",
    ctaHref: "/prompts",
    secondaryLabel: "Story → Visuals",
    secondaryHref: "/studio?view=storyboard",
    botType: "droid",
    botColor: "#F59E0B",
  },
  studio: {
    id: "studio",
    tabLabel: "Prompt Studio",
    badgeText: "7 Modes · 6 Targets",
    headline: "One rough sentence → clear AI prompt",
    summary:
      "Create structured prompts or upgrade weak drafts with role, steps & rules tuned for your AI app.",
    steps: ["Write or paste", "Pick mode & AI", "Copy or export"],
    toolsLabel: "Inside Prompt Studio",
    tools: [
      { name: "Create & Improve", desc: "New prompts or draft audits", href: "/studio" },
      { name: "7 Style Modes", desc: "Quick to Developer & Business", href: "/studio" },
      { name: "6 Target AI Apps", desc: "GPT, Gemini, Claude, DeepSeek…", href: "/studio" },
      { name: "3 Depths & Export", desc: "Edit inline, .md or .txt", href: "/studio" },
    ],
    ctaLabel: "Open Studio",
    ctaHref: "/studio",
    secondaryLabel: "Try sample",
    secondaryHref: "/studio?idea=Build%20a%20clean%20portfolio%20website&mode=professional",
    botType: "mech",
    botColor: "#38BDF8",
  },
  storyboard: {
    id: "storyboard",
    tabLabel: "Story → Visuals",
    badgeText: "Images · Video · New Matcher",
    headline: "Turn stories into prompts + matched Skills",
    summary:
      "Clean Image & Video settings with paste steps for your AI app—now with built-in Find Skill & Prompt matching right inside the studio.",
    steps: ["Tell your story", "Find Skill & Prompt", "Copy visual prompts"],
    toolsLabel: "Inside Story → Visuals",
    tools: [
      { name: "Find Skill & Prompt (New)", desc: "Match or create both inside Studio", href: "/studio?view=storyboard" },
      { name: "Image Mode", desc: "Style, mood, size & count", href: "/studio?view=storyboard" },
      { name: "Video Mode", desc: "Scenes & minute timelines", href: "/studio?view=storyboard" },
      { name: "4 Target AI Apps", desc: "ChatGPT, Gemini, Claude, AGY", href: "/studio?view=storyboard" },
    ],
    ctaLabel: "Open Story → Visuals",
    ctaHref: "/studio?view=storyboard",
    secondaryLabel: "Open Idea Matcher",
    secondaryHref: "/finder?domain=story-visual",
    botType: "star",
    botColor: "#34D399",
  },
};

const TOOL_TABS: Array<{ id: ToolId; label: React.ReactNode }> = [
  {
    id: "finder",
    label: (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
        <WickSparkIcon className="h-3.5 w-3.5 shrink-0" />
        <span>Idea Matcher</span>
      </span>
    ),
  },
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

const SAMPLE_BY_TOOL: Record<ToolId, Array<{ id: string; label: string; text: string }>> = {
  finder: [
    {
      id: "website",
      label: "Website",
      text: "Idea: Build a portfolio website\nQ: Type? Portfolio · Style? Minimal · Tool? Claude\n→ Matches: Frontend Design Skill + Landing Page Prompt",
    },
    {
      id: "story",
      label: "Story → Video",
      text: "Idea: Sci-fi short about a paper boat\nQ: Output? Video · Mood? Dramatic · Tool? Gemini\n→ Matches: Faceless Shorts Skill + Video Scene Prompt",
    },
    {
      id: "custom",
      label: "No Match?",
      text: "No exact match in library?\n→ 1 click generates a custom SKILL.md + ready Prompt tailored to your answers.",
    },
  ],
  skills: [
    {
      id: "frontend",
      label: "Frontend",
      text: "# Frontend Design\n- Clear hierarchy & balanced spacing.\n- Accessible contrast (>= 4.5:1) & smooth motion.",
    },
    {
      id: "reviewer",
      label: "Reviewer",
      text: "# Code Reviewer\n- Flag bugs, race conditions & security flaws.\n- Suggest minimal, line-specific fixes.",
    },
    {
      id: "docs",
      label: "Docs",
      text: "# Clear Docs\n- 2-sentence overview + 1 quickstart example.\n- Short numbered steps, zero jargon.",
    },
  ],
  prompts: [
    {
      id: "images",
      label: "Images",
      text: "Editorial photo of [SUBJECT] in [SETTING], soft window light, 85mm lens look, no text.",
    },
    {
      id: "websites",
      label: "Websites",
      text: "Responsive landing page for [PRODUCT] aimed at [AUDIENCE] with hero, features & FAQ.",
    },
    {
      id: "coding",
      label: "Coding",
      text: "Refactor [FUNCTION] to fix [BUG]. Explain root cause in 3 bullets + minimal code diff.",
    },
  ],
  studio: [
    {
      id: "quick",
      label: "Quick",
      text: "Outline a launch page: headline, 3 benefits, social proof, and sign-up button.",
    },
    {
      id: "professional",
      label: "Pro",
      text: "ROLE: Product strategist.\nTASK: Launch page for [product] with value prop, proof & CTA.",
    },
    {
      id: "developer",
      label: "Dev",
      text: "Build in Next.js + Tailwind: semantic HTML, WCAG AA contrast, zero layout shift.",
    },
  ],
  storyboard: [
    {
      id: "image",
      label: "Images",
      text: "16:9 Hero · Matte-black lamp over a dark notebook, soft rain outside, minimalist photo.",
    },
    {
      id: "video",
      label: "Video (1 min)",
      text: "0:00–0:20 Push-in on glowing desk.\n0:20–0:40 Pan across sketches.\n0:40–1:00 Wide reveal.",
    },
  ],
};

const QUICK_GOALS = [
  { label: "Not sure where to start?", to: "Idea Matcher", href: "/finder", color: "text-[#B83B07]" },
  { label: "Build a site or app", to: "Skills Hub", href: "/skills?section=discover", color: "text-[#C2410C]" },
  { label: "Make images or video", to: "Story → Visuals", href: "/studio?view=storyboard", color: "text-[#166534]" },
  { label: "Grab a ready prompt", to: "Prompt Library", href: "/prompts", color: "text-[#925107]" },
  { label: "Fix a rough prompt", to: "Prompt Studio", href: "/studio", color: "text-[#0369A1]" },
];

/**
 * Compact, beginner-friendly interactive tour of all 4 Skillwick panels featuring
 * Skillwick's signature liquid bubble tabs (`GooeyPills`), animated AI bots
 * (`SkillwickBotRoster` + `SkillwickBotAvatar`), and scroll-paused `SkillwickBorderBeam` glow.
 */
export function WebsiteExplorerSection() {
  const { toast } = useApp();
  const [activeTool, setActiveTool] = useState<ToolId>("finder");
  const [sampleIndex, setSampleIndex] = useState(0);
  const [storyApp, setStoryApp] = useState<"ChatGPT" | "Gemini" | "Claude" | "AGY">("ChatGPT");
  const [copied, setCopied] = useState(false);

  const overview = TOOL_OVERVIEWS[activeTool];
  const samples = SAMPLE_BY_TOOL[activeTool];
  const currentSample = samples[sampleIndex] ?? samples[0];
  const previewText =
    activeTool === "storyboard"
      ? `${storyApp} · ${currentSample.text}`
      : currentSample.text;

  const handleTabChange = (next: ToolId) => {
    setActiveTool(next);
    setSampleIndex(0);
    setCopied(false);
  };

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(previewText);
    if (ok) {
      setCopied(true);
      toast("Sample copied.", "success");
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <section
      aria-labelledby="explorer-heading"
      className="relative mx-auto w-full max-w-7xl px-4 pt-10 pb-8 sm:px-6 lg:pt-14 lg:pb-12 lg:px-8 [contain:layout_style]"
    >
      {/* Subtle warm cream halo behind the highlighted explorer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-6 bottom-4 rounded-3xl bg-[radial-gradient(ellipse_65%_40%_at_50%_0%,rgba(194,65,12,0.065),transparent_72%)]"
      />

      <div className="relative z-10">
        {/* Header + Editorial Tabs */}
        <Reveal duration={0.55} y={14}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-6">
            <div className="max-w-xl">
              <p className="editorial-kicker mb-2.5">
                New to Skillwick? Start Here
              </p>
              <h2
                id="explorer-heading"
                className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-ink leading-[1.18]"
              >
                <TypewriterSplitText
                  prefix="Everything here, "
                  highlight="explained simply"
                  highlightClassName="font-[family-name:var(--font-editorial)] italic font-normal text-[1.1em] text-[#A6340B] tracking-normal"
                  inline
                  showUnderline
                  underlineColorClass="bg-[#B83C0E]/80"
                  triggerOnView
                />
              </h2>
              <p className="mt-1.5 text-sm text-ink-secondary">
                Pick a panel to see every tool inside it. Free guest access.
              </p>
            </div>

            <div className="w-full lg:w-auto lg:shrink-0">
              <GooeyPills<ToolId>
                items={TOOL_TABS}
                activeId={activeTool}
                onSelect={handleTabChange}
                fill="#C2410C"
                radius={10}
                className="rounded-xl border border-border-strong bg-surface p-1 shadow-[0_1px_2px_rgba(66,41,24,0.05)] w-full lg:w-auto lg:inline-flex"
                itemsClassName="flex flex-wrap gap-1 sm:flex-nowrap sm:items-center"
                buttonClassName="rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap"
              />
            </div>
          </div>
        </Reveal>

        {/* Stacked Manila-Tab Explorer Folio */}
        <Reveal duration={0.55} y={16} delay={0.05}>
          <div className="pl-3">
            <span className="paper-folder-tab">
              <span className="font-mono text-[#B83C0E]">Index</span>
              <span>{overview.tabLabel}</span>
            </span>
          </div>
          <div className="paper-desk-stack rounded-xl rounded-tl-none">
          <div className="rounded-xl rounded-tl-none paper-folio paper-fold overflow-hidden">
            <div className="flex items-center justify-between gap-2 border-b border-border-subtle bg-[#EFE5D5] px-4 py-2.5 sm:px-6">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-xs font-semibold text-ink truncate">
                {overview.tabLabel}
              </span>
              <span className="text-[11px] font-mono text-ink-muted hidden sm:inline">
                &middot; {overview.badgeText}
              </span>
            </div>
            <div className="inline-flex items-center gap-2 shrink-0">
              <span className="text-[11px] font-mono text-ink-muted">
                Guest ready
              </span>
              <SkillwickOrb
                state="searching"
                size={20}
                color="#B83C0E"
                label="Panel explorer thinking orb"
              />
              <SkillwickBotAvatar
                key={overview.id}
                type={overview.botType}
                color={overview.botColor}
                size={24}
                state="default"
                glasses={overview.botType === "clover" ? "round" : "none"}
                headphones={overview.botType === "droid"}
                label={`${overview.tabLabel} bot`}
              />
            </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={overview.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.36, ease: EASE_SMOOTH }}
                className="p-4 sm:p-6 space-y-5"
              >
                {/* Top Row: Short Summary + Compact Sample */}
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-6 space-y-3.5">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-ink leading-snug">
                        {overview.headline}
                      </h3>
                      <p className="mt-1.5 text-sm text-ink-secondary leading-relaxed">
                        {overview.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {overview.steps.map((step, i) => (
                        <span
                          key={step}
                          className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-elevated/60 px-2.5 py-1 text-[11px] font-medium text-ink"
                        >
                          <span className="font-mono text-[#B83B07]">0{i + 1}</span>
                          <span>{step}</span>
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <Link
                        href={overview.ctaHref}
                        className={buttonVariants({
                          size: "sm",
                          className:
                            "bg-[#C2410C] border border-[#C2410C] text-[#FFFBF5] hover:bg-[#A63608] px-4 py-2",
                        })}
                      >
                        <span>{overview.ctaLabel}</span>
                        <ArrowFwdIcon className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href={overview.secondaryHref}
                        className={buttonVariants({ variant: "outline", size: "sm" })}
                      >
                        {overview.secondaryLabel}
                      </Link>
                    </div>
                  </div>

                  {/* Compact Live Sample — warm ruled stationery card */}
                  <div className="lg:col-span-6 rounded-xl border border-border-subtle bg-[#EFE2D3] p-3.5 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1">
                        {samples.map((s, idx) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => setSampleIndex(idx)}
                            className={cn(
                              "rounded-md border px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                              idx === sampleIndex
                                ? "border-[#C2410C] bg-[#C2410C]/12 text-[#8C2B05]"
                                : "border-border-subtle bg-surface/60 text-ink-secondary hover:text-ink"
                            )}
                          >
                            {s.label}
                          </button>
                        ))}
                        {activeTool === "storyboard" &&
                          (["ChatGPT", "Gemini", "Claude", "AGY"] as const).map((app) => (
                            <button
                              key={app}
                              type="button"
                              onClick={() => setStoryApp(app)}
                              className={cn(
                                "rounded-md border px-1.5 py-1 text-[10px] font-mono transition-colors cursor-pointer",
                                storyApp === app
                                  ? "border-[#166534]/50 bg-[#166534]/10 text-[#166534]"
                                  : "border-border-subtle bg-surface/50 text-ink-muted hover:text-ink"
                              )}
                            >
                              {app}
                            </button>
                          ))}
                      </div>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center rounded-md border border-border-strong bg-surface px-2 py-1 text-[11px] font-medium text-ink hover:bg-[#F6EBDD] transition-colors cursor-pointer"
                      >
                        <CopyMorph copied={copied} />
                      </button>
                    </div>
                    <pre
                      tabIndex={0}
                      aria-label={`${overview.tabLabel} sample`}
                      className="min-h-[76px] overflow-x-auto whitespace-pre-wrap rounded-lg border border-border-subtle paper-ruled p-3 font-mono text-[11px] sm:text-xs text-ink leading-relaxed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C]"
                    >
                      {previewText}
                    </pre>
                  </div>
                </div>

                {/* Compact Tool Directory — quiet flat links separated by hairline rule */}
                <div className="border-t border-border-subtle pt-4">
                  <p className="text-[11px] font-medium text-ink-muted mb-2.5">
                    {overview.toolsLabel}
                  </p>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 lg:grid-cols-4">
                    {overview.tools.map((tool) => (
                      <Link
                        key={tool.name}
                        href={tool.href}
                        className="group flex flex-col gap-0.5 py-1 border-b border-transparent hover:border-[#C2410C]/45 transition-colors"
                      >
                        <span className="flex items-center justify-between gap-1 text-xs font-semibold text-ink group-hover:text-[#B83B07] transition-colors">
                          <span className="truncate">{tool.name}</span>
                          <ArrowFwdIcon className="h-3 w-3 shrink-0 text-ink-muted group-hover:text-[#C2410C]" />
                        </span>
                        <span className="text-[11px] text-ink-muted truncate">
                          {tool.desc}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          </div>
        </Reveal>

        {/* Quiet 1-line Quick Goal Strip */}
        <RevealStagger
          stagger={0.055}
          className="mt-5 grid grid-cols-2 gap-2.5 lg:grid-cols-5"
        >
          {QUICK_GOALS.map((g, idx) => (
            <RevealItem
              key={g.label}
              duration={0.44}
              y={10}
              className={idx === 0 ? "col-span-2 lg:col-span-1" : undefined}
            >
              <Link
                href={g.href}
                className="paper-sheet paper-lift group flex h-full items-center justify-between gap-2 rounded-lg px-3.5 py-2.5 hover:border-[#B83C0E]/55"
              >
                <div className="min-w-0">
                  <span className={cn("block font-mono text-[10px] uppercase tracking-wider truncate", g.color)}>
                    {g.to}
                  </span>
                  <span className="block text-xs font-semibold text-ink truncate">
                    {g.label}
                  </span>
                </div>
                <ArrowFwdIcon className="h-3.5 w-3.5 shrink-0 text-ink-muted group-hover:text-[#C2410C]" />
              </Link>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
