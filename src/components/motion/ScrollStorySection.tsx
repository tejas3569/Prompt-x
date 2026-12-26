"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowFwdIcon, ShieldBadgeIcon } from "@/components/icons/SkillwickIcons";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { TiltSurface } from "@/components/motion/TiltSurface";
import { TypewriterSplitText } from "@/components/ui/TypewriterText";
import {
  MODE_AND_TARGET_SUMMARY,
  TOTAL_SKILLS_COUNT,
  TOTAL_SKILLS_LABEL,
} from "@/lib/constants/site-stats";
import { cn } from "@/lib/utils/cn";

gsap.registerPlugin(ScrollTrigger);

const SkillwickPrismStage = dynamic(
  () => import("@/components/three/SkillwickPrismStage"),
  { ssr: false }
);

const STORY_STEPS = [
  {
    step: "01",
    accent: "bg-[#EA580C]",
    tag: "STEP 01 · BROWSE & DISCOVER",
    title: "Explore 1,540+ AI Skills & 500+ Ready Prompts",
    detail:
      `Start free as a guest—no coding or sign-in required. Pick a verified SKILL.md pack from Skills Hub (${TOTAL_SKILLS_LABEL} skills for Claude Code, Cursor, Codex & ChatGPT) or grab a copy-ready prompt from 500+ templates across 16 topics, sorted by All, A–Z, Trending, or Popular.`,
    highlights: [
      "Skills Hub (1,540+ packs)",
      "Prompt Library (500+ prompts)",
      "16 Topics & Saved Bookmarks",
      "Guest Access · Free",
    ],
    meta: "Skills Hub · Prompt Library",
    href: "/skills",
    cta: "Browse Skills Hub",
  },
  {
    step: "02",
    accent: "bg-[#FFC63E]",
    tag: "STEP 02 · CREATE & CUSTOMIZE",
    title: "Build with Prompt Studio, Story → Visuals & AI Generator",
    detail:
      "Turn one rough sentence into a structured prompt—or improve an existing draft—using 7 style modes (Quick, Professional, Expert, Developer, Creative, Academic, Business) across 6 target AI apps. Create separate Image sets or minute-long Video scenes in Story → Visuals, or generate brand-new custom skills with AI.",
    highlights: [
      "7 Modes · 6 AI Targets",
      "Improve Existing Prompts",
      "Story → Visuals (Images & Video)",
      "AI Skill Generator",
    ],
    meta: MODE_AND_TARGET_SUMMARY,
    href: "/studio",
    cta: "Open Studio",
  },
  {
    step: "03",
    accent: "bg-[#6EE7B7]",
    tag: "STEP 03 · AUDIT, SAVE & EXPORT",
    title: "Run 5 Built-In AI Skill Tools, Copy & Ship Anywhere",
    detail:
      "Polish every skill with Quality Analyzer (100-point rubric), Skill Improver, Agent Compatibility checker, Name Generator, and AI Translator. Copy in one tap, download clean .md or .zip bundles, or sign in optionally to save everything to My Skills and your personal library.",
    highlights: [
      "Quality Analyzer & Improver",
      "Agent Compatibility Check",
      "Name Generator & AI Translator",
      "Copy · .md · .zip · My Skills",
    ],
    meta: "5 Skill Tools · .md · .zip",
    href: "/skills?section=tools",
    cta: "Open AI Skill Tools",
  },
];

/**
 * Asymmetric editorial How It Works storytelling section enhanced with
 * zero-rerender GSAP ScrollTrigger scrub-progress on desktop and lazy Three.js 3D prism.
 */
export function ScrollStorySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px)",
      () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-story-step]", el);
        let lastActive = -1;

        const setHighlight = (activeIdx: number) => {
          if (activeIdx === lastActive) return;
          lastActive = activeIdx;
          cards.forEach((card, i) => {
            if (i === activeIdx) {
              card.dataset.active = "true";
            } else {
              delete card.dataset.active;
            }
          });
        };

        ScrollTrigger.create({
          trigger: el,
          start: "top 68%",
          end: "bottom 42%",
          scrub: 0.35,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleY(${Math.max(
                0.08,
                self.progress
              )})`;
            }
            const nextIdx = Math.min(
              cards.length - 1,
              Math.floor(self.progress * cards.length)
            );
            setHighlight(nextIdx);
          },
        });

        cards.forEach((card, idx) => {
          gsap.fromTo(
            card,
            { y: 12, opacity: 0.85 },
            {
              y: 0,
              opacity: 1,
              duration: 0.35,
              delay: idx * 0.03,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 95%",
                once: true,
              },
            }
          );
        });
      }
    );

    return () => {
      try {
        mm.revert();
      } catch {
        // Ignore GSAP revert errors if DOM nodes already detached during navigation
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative border-y border-border-subtle bg-[#0a0d0b]/75 overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20 lg:px-8">
        <Reveal duration={0.85} y={24} className="max-w-2xl mb-10">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#FFC63E] mb-2">
            Easy 3-Step Guide
          </p>
          <h2 className="text-[1.45rem] sm:text-3xl font-bold tracking-tight text-ink leading-[1.24]">
            <TypewriterSplitText
              prefix="How Skillwick works"
              highlight="for beginners"
              breakBeforeHighlight
              showUnderline
              underlineColorClass="bg-[#EA580C]"
              triggerOnView
              charDelayMs={42}
              startDelayMs={80}
              highlightClassName="text-[#EA580C]"
            />
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Sticky Asymmetric 3D + Live Spec Visual Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <TiltSurface maxTiltDeg={4}>
              <div className="relative rounded-2xl border border-[#CC5500]/45 bg-surface p-5 sm:p-6 shadow-xl shadow-black/40 space-y-5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-border-subtle/70">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#f97316]">
                    Live Output Preview
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                    <ShieldBadgeIcon className="h-3 w-3" />
                    Quality 94/100 · Safe
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-ink">
                    react-hook-auditor
                  </span>
                </div>

                {/* Compact Three.js Interactive 3D Emblem Stage */}
                <div className="relative h-52 sm:h-56 w-full rounded-xl border border-border-subtle bg-[radial-gradient(circle_at_50%_45%,rgba(234,88,12,0.16),rgba(14,18,22,0.92)_72%)] overflow-hidden">
                  <SkillwickPrismStage
                    size="story"
                    className="h-full w-full cursor-grab active:cursor-grabbing"
                  />
                  <span className="pointer-events-none absolute bottom-2.5 right-3 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    Interactive 3D Core
                  </span>
                </div>

                {/* Live CountUp Architecture Counters */}
                <div className="grid grid-cols-3 gap-3 border-y border-border-subtle/80 py-3">
                  <div>
                    <div className="text-base sm:text-lg font-bold text-ink tabular-nums">
                      <CountUp to={TOTAL_SKILLS_COUNT} suffix="+" durationMs={1350} />
                    </div>
                    <div className="text-[11px] text-ink-muted">Verified Skills</div>
                  </div>
                  <div>
                    <div className="text-base sm:text-lg font-bold text-[#FFC63E] tabular-nums">
                      <CountUp to={5} suffix="" durationMs={900} />
                    </div>
                    <div className="text-[11px] text-ink-muted">AI Fallbacks</div>
                  </div>
                  <div>
                    <div className="text-base sm:text-lg font-bold text-ink tabular-nums">
                      Guest
                    </div>
                    <div className="text-[11px] text-ink-muted">Sign-In Optional</div>
                  </div>
                </div>

                <p className="text-xs text-ink-secondary leading-relaxed">
                  Checks <code className="font-mono text-[#FFD29A]">useEffect</code> dependencies, cleanup teardowns, and context memoization cleanly before you ship.
                </p>
              </div>
            </TiltSurface>
          </div>

          {/* Right Scroll-Scrubbed 01 -> 02 -> 03 Timeline Progression */}
          <div className="lg:col-span-7 relative flex gap-4 sm:gap-6">
            {/* ScrollTrigger vertical scrub progress rail */}
            <div
              aria-hidden="true"
              className="hidden sm:block relative w-1 shrink-0 rounded-full bg-border-subtle overflow-hidden"
            >
              <div
                ref={progressBarRef}
                className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#EA580C] via-[#FFC63E] to-[#6EE7B7] scale-y-[0.15]"
              />
            </div>

            <div className="flex-1 space-y-4">
              {STORY_STEPS.map((item, idx) => (
                <TiltSurface key={item.step} maxTiltDeg={3}>
                  <div
                    data-story-step
                    data-active={idx === 0 ? "true" : undefined}
                    className="rounded-2xl border border-border-subtle bg-surface/75 data-[active=true]:border-[#EA580C]/60 data-[active=true]:bg-surface data-[active=true]:shadow-lg data-[active=true]:shadow-black/30 hover:border-[#EA580C]/60 p-5 sm:p-6 transition-colors duration-200 flex flex-col gap-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className={cn("h-2.5 w-2.5 rounded-full", item.accent)} />
                        <span className="font-mono text-xs font-semibold text-ink-secondary">
                          {item.tag}
                        </span>
                      </div>
                      <span className="rounded-md border border-border-subtle bg-elevated px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                        {item.meta}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-ink">
                      {item.title}
                    </h3>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {item.detail}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {item.highlights.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-md border border-border-subtle bg-elevated/60 px-2 py-0.5 text-[11px] font-medium text-ink-secondary"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>

                    <div className="pt-1 flex items-center justify-end">
                      <Link
                        href={item.href}
                        className="text-xs font-semibold text-[#EA580C] hover:underline inline-flex items-center gap-1"
                      >
                        <span>{item.cta}</span>
                        <ArrowFwdIcon className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </TiltSurface>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
