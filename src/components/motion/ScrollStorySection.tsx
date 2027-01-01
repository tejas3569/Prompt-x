"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowFwdIcon } from "@/components/icons/SkillwickIcons";
import { Reveal } from "@/components/motion/Reveal";
import { TiltSurface } from "@/components/motion/TiltSurface";
import { TypewriterSplitText } from "@/components/ui/TypewriterText";
import {
  MODE_AND_TARGET_SUMMARY,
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
    accent: "bg-[#C2410C]",
    tag: "STEP 01 · BROWSE",
    title: "Pick a Ready Skill or Prompt",
    detail:
      `Explore ${TOTAL_SKILLS_LABEL} SKILL.md packs and 500+ prompts (16 topics, sorted by All, A–Z, Trending & Popular). Free as a guest.`,
    highlights: ["1,540+ Skills", "500+ Prompts", "Free Guest"],
    meta: "Skills · Prompts",
    href: "/skills",
    cta: "Browse Skills Hub",
  },
  {
    step: "02",
    accent: "bg-[#B7791F]",
    tag: "STEP 02 · CREATE",
    title: "Build in Studio & Story → Visuals",
    detail:
      "Improve ideas across 7 modes & 6 AI apps, make separate Image or minute-long Video prompts, or generate custom skills with AI.",
    highlights: ["Prompt Studio", "Story → Visuals", "AI Generator"],
    meta: MODE_AND_TARGET_SUMMARY,
    href: "/studio",
    cta: "Open Studio",
  },
  {
    step: "03",
    accent: "bg-[#15803D]",
    tag: "STEP 03 · AUDIT & EXPORT",
    title: "Run 5 AI Tools, Copy & Ship",
    detail:
      "Score, improve, check compatibility, name & translate with 5 Skill Tools—then copy, save in My Skills, or export .md / .zip.",
    highlights: ["5 AI Skill Tools", "My Skills", ".md · .zip"],
    meta: "Audit · Export",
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
            const nextIdx = Math.min(
              cards.length - 1,
              Math.floor(self.progress * cards.length)
            );
            setHighlight(nextIdx);
          },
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
      className="relative border-y border-border-subtle bg-[#EDE0D0]/60 overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20 lg:px-8">
        <Reveal duration={0.95} y={24} className="max-w-2xl mb-10">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#925107] mb-2">
            Easy 3-Step Guide
          </p>
          <h2 className="text-[1.45rem] sm:text-3xl font-bold tracking-tight text-ink leading-[1.24]">
            <TypewriterSplitText
              prefix="How Skillwick works"
              highlight="for beginners"
              breakBeforeHighlight
              showUnderline
              underlineColorClass="bg-[#C2410C]"
              triggerOnView
              charDelayMs={26}
              startDelayMs={60}
              highlightClassName="font-[family-name:var(--font-editorial)] italic font-normal text-[#B83B07] tracking-normal"
            />
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Sticky Asymmetric 3D + Live Spec Visual Column */}
          <Reveal duration={1.08} y={28} className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <TiltSurface maxTiltDeg={4}>
              <div className="relative rounded-2xl paper-folio p-5 sm:p-6 space-y-5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-border-subtle">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    Example Skill
                  </span>
                  <span className="text-[11px] font-mono font-medium text-[#166534]">
                    SKILL.md
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-ink">
                    react-hook-auditor
                  </span>
                </div>

                {/* Compact Three.js Interactive 3D Emblem Stage on warm studio paper */}
                <div className="relative h-52 sm:h-56 w-full rounded-xl border border-border-subtle bg-[radial-gradient(circle_at_50%_42%,#FFF9F0_0%,#F1E1CE_58%,#E5D0B8_100%)] overflow-hidden">
                  <SkillwickPrismStage
                    size="story"
                    className="h-full w-full cursor-grab active:cursor-grabbing"
                  />
                  <span className="pointer-events-none absolute bottom-2.5 right-3 font-mono text-[10px] text-ink-muted">
                    Drag to rotate
                  </span>
                </div>

                {/* Live Counters */}
                <div className="grid grid-cols-3 gap-3 border-y border-border-subtle py-3">
                  <div>
                    <div className="text-base sm:text-lg font-bold text-ink tabular-nums">
                      {TOTAL_SKILLS_LABEL}
                    </div>
                    <div className="text-[11px] text-ink-muted">Tested Skills</div>
                  </div>
                  <div>
                    <div className="text-base sm:text-lg font-bold text-[#925107] tabular-nums">
                      5
                    </div>
                    <div className="text-[11px] text-ink-muted">AI Models</div>
                  </div>
                  <div>
                    <div className="text-base sm:text-lg font-bold text-ink tabular-nums">
                      Guest
                    </div>
                    <div className="text-[11px] text-ink-muted">No Login Needed</div>
                  </div>
                </div>

                <p className="text-xs text-ink-secondary leading-relaxed">
                  Checks <code className="rounded bg-elevated px-1 py-0.5 font-mono text-[#9A3412]">useEffect</code> dependencies, cleanup teardowns, and context memoization cleanly before you ship.
                </p>
              </div>
            </TiltSurface>
          </Reveal>

          {/* Right Scroll-Scrubbed 01 -> 02 -> 03 Timeline Progression */}
          <div className="lg:col-span-7 relative flex gap-4 sm:gap-6">
            {/* Animated Indian-flag tricolour gradient rail (desktop/laptop) */}
            <div
              aria-hidden="true"
              className="hidden sm:flex relative w-3 shrink-0 justify-center py-2"
            >
              {/* Soft ambient outer glow matching saffron -> white -> green */}
              <div className="pointer-events-none absolute inset-y-2 left-1/2 -translate-x-1/2 w-2.5 rounded-full opacity-25 blur-[4px] bg-[linear-gradient(180deg,#EA7A1C_0%,#EA7A1C_32%,#FFFAF2_45%,#FFFAF2_55%,#138808_68%,#138808_100%)]" />

              {/* Main tricolour bar with traveling light sweep */}
              <div className="relative h-full w-[6px] rounded-full overflow-hidden ring-1 ring-[#BA9E84]/45 tricolor-rail shadow-[0_1px_4px_rgba(66,41,24,0.14)]">
                <div className="tricolor-sweep absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-white/75 to-transparent" />
              </div>
            </div>

            <div className="flex-1 space-y-4">
              {STORY_STEPS.map((item, idx) => (
                <Reveal key={item.step} duration={0.98} delay={idx * 0.1} y={24}>
                  <TiltSurface maxTiltDeg={3}>
                    <div
                      data-story-step
                      data-active={idx === 0 ? "true" : undefined}
                      className="rounded-2xl border border-border-subtle bg-surface/85 data-[active=true]:border-[#C2410C]/55 data-[active=true]:bg-surface data-[active=true]:shadow-[0_10px_26px_-12px_rgba(66,41,24,0.18)] hover:border-[#C2410C]/55 p-5 sm:p-6 transition-[border-color,background-color,box-shadow] duration-200 flex flex-col gap-3"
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
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
