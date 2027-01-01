"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Boxes,
  Compass,
  Maximize2,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
  Wand2,
  Wrench,
  X,
} from "lucide-react";
import { LiquidMetalButton } from "@/components/motion/LiquidMetalCta";
import { Reveal } from "@/components/motion/Reveal";
import { buttonVariants } from "@/components/ui/Button";
import { TypewriterSplitText } from "@/components/ui/TypewriterText";
import { cn } from "@/lib/utils/cn";

const DESKTOP_SRC = "/video/skillwick-tutorial-desktop-v4.mp4";
const MOBILE_SRC = "/video/skillwick-tutorial-mobile-v4.mp4";
const DESKTOP_POSTER = "/video/skillwick-tutorial-poster-desktop-v2.jpg";
const MOBILE_POSTER = "/video/skillwick-tutorial-poster-mobile-v2.jpg";

// Exact chapter start times (matching voiceover manifest)
const TUTORIAL_CHAPTERS = [
  { id: 1, label: "Intro", desk: 0, mob: 0 },
  { id: 2, label: "SKILL.md", desk: 15.8, mob: 15.8 },
  { id: 3, label: "Navigation", desk: 41.7, mob: 41.7 },
  { id: 4, label: "Idea Matcher", desk: 60.5, mob: 60.6 },
  { id: 5, label: "Prompt Studio", desk: 85.6, mob: 85.9 },
  { id: 6, label: "Story → Visuals", desk: 118.6, mob: 118.9 },
  { id: 7, label: "Prompt Library", desk: 144.3, mob: 144.6 },
  { id: 8, label: "Skills Hub", desk: 167.0, mob: 167.3 },
  { id: 9, label: "5 AI Tools", desk: 193.0, mob: 193.3 },
  { id: 10, label: "Export & Install", desk: 221.1, mob: 221.4 },
  { id: 11, label: "All Pages", desk: 240.2, mob: 240.5 },
  { id: 12, label: "Live Example", desk: 262.1, mob: 262.4 },
  { id: 13, label: "Outro", desk: 280.3, mob: 280.6 },
];

const OVERVIEW_PILLS = [
  { icon: Compass, label: "Idea Matcher", desc: "Top 3 Skills & Prompts" },
  { icon: Wand2, label: "Prompt Studio", desc: "7 modes · 6 AI apps" },
  { icon: Sparkles, label: "Story → Visuals", desc: "Images & video scripts" },
  { icon: BookOpen, label: "500+ Prompts", desc: "16 searchable topics" },
  { icon: Boxes, label: "1,540+ Skills", desc: "6 Skills Hub panels" },
  { icon: Wrench, label: "5 AI Skill Tools", desc: "Score, improve & translate" },
];

export function ShowcaseVideoSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [bufferedPct, setBufferedPct] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  // Detect viewport cleanly so mobile loads ONLY the 9:16 tutorial & desktop ONLY 16:9
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Lock body scroll & close on Escape while modal is open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const openModal = () => {
    setOpen(true);
    setProgress(0);
    setBufferedPct(0);
    setCurrentTime(0);
    setBuffering(true);
    setMuted(false);
  };

  const closeModal = () => {
    const el = videoRef.current;
    if (el) {
      el.pause();
    }
    setPlaying(false);
    setBuffering(false);
    setOpen(false);
  };

  const updateBuffered = (el: HTMLVideoElement) => {
    if (!el.duration || el.buffered.length === 0) return;
    const end = el.buffered.end(el.buffered.length - 1);
    setBufferedPct(Math.max(0, Math.min(100, (end / el.duration) * 100)));
  };

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.muted = muted;
      void el.play().then(() => setPlaying(true)).catch(() => {
        el.muted = true;
        setMuted(true);
        void el.play().then(() => setPlaying(true)).catch(() => null);
      });
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  const jumpToChapter = (sec: number) => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = sec;
    setCurrentTime(sec);
    if (el.duration > 0) setProgress((sec / el.duration) * 100);
    el.muted = muted;
    void el.play().then(() => setPlaying(true)).catch(() => null);
  };

  const toggleMute = () => {
    const el = videoRef.current;
    const next = !muted;
    setMuted(next);
    if (el) el.muted = next;
  };

  const handleFullscreen = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.requestFullscreen) {
      void el.requestFullscreen().catch(() => null);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = videoRef.current;
    if (!el || !el.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    el.currentTime = ratio * el.duration;
    setCurrentTime(el.currentTime);
    setProgress(ratio * 100);
  };

  const formatTime = (s: number) => {
    const total = Math.max(0, Math.floor(s));
    const m = Math.floor(total / 60);
    const rem = total % 60;
    return `${m}:${String(rem).padStart(2, "0")}`;
  };

  const src = isMobile ? MOBILE_SRC : DESKTOP_SRC;
  const poster = isMobile ? MOBILE_POSTER : DESKTOP_POSTER;
  const durationLabel = isMobile ? "4:55" : "4:54";
  const activeChapter = [...TUTORIAL_CHAPTERS]
    .reverse()
    .find((ch) => currentTime >= (isMobile ? ch.mob : ch.desk))?.id ?? 1;

  return (
    <section
      aria-labelledby="showcase-video-heading"
      className="relative mx-auto w-full max-w-7xl px-4 pt-10 pb-4 sm:px-6 lg:pt-12 lg:pb-6 lg:px-8"
    >
      <Reveal duration={0.8} y={18}>
        {/* Compact Launch Folio Card — warm cotton stationery sheet */}
        <div className="rounded-2xl paper-folio bg-[linear-gradient(130deg,rgba(255,250,243,0.98)_0%,rgba(251,245,236,0.99)_58%,rgba(241,226,209,0.95)_100%)] p-5 sm:p-7">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C2410C]/35 bg-[#C2410C]/8 px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-widest text-[#A63608]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C2410C]" />
                <span>Full 5-Minute Animated Tutorial</span>
              </div>
              <h2
                id="showcase-video-heading"
                className="text-2xl sm:text-3xl font-bold tracking-tight text-ink leading-[1.18]"
              >
                <TypewriterSplitText
                  prefix="See Skillwick AI "
                  highlight="in action."
                  highlightClassName="font-[family-name:var(--font-editorial)] italic font-normal text-[#B83B07] tracking-normal"
                  inline
                  showUnderline={false}
                  triggerOnView
                  charDelayMs={28}
                  startDelayMs={60}
                />
              </h2>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Open the guided video panel to watch every page, panel &amp; tool explained step by step — or jump directly to any chapter below.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <LiquidMetalButton borderRadius={12}>
                  <button
                    type="button"
                    onClick={openModal}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-[#FFFBF5] hover:bg-[#A63608] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    Watch Tutorial ({durationLabel})
                  </button>
                </LiquidMetalButton>
                <Link
                  href="/finder"
                  className={buttonVariants({
                    variant: "outline",
                    size: "sm",
                    className: "whitespace-nowrap",
                  })}
                >
                  Try Idea Matcher &rarr;
                </Link>
              </div>
            </div>

            {/* Compact Clickable Poster Preview */}
            <button
              type="button"
              onClick={openModal}
              aria-label="Open Skillwick AI 5-minute tutorial video panel"
              className="group relative w-full sm:w-[340px] lg:w-[380px] aspect-video shrink-0 overflow-hidden rounded-xl border border-border-strong bg-[#231812] shadow-[0_12px_28px_-10px_rgba(66,41,24,0.34)] cursor-pointer"
            >
              <img
                src={DESKTOP_POSTER}
                alt="Skillwick AI 5-minute full animated tutorial preview"
                className="h-full w-full object-contain bg-[#1a130f] transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 flex items-end justify-center pb-3.5 bg-[#231812]/10 group-hover:bg-[#231812]/20 transition-colors">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C2410C] px-3.5 py-1.5 text-xs font-semibold text-[#FFFBF5] shadow-[0_6px_18px_rgba(35,24,18,0.4)]">
                  <Play className="h-3 w-3 fill-current" />
                  Play in panel &middot; {durationLabel}
                </span>
              </span>
            </button>
          </div>

          {/* Below-button summary pills (always visible even without opening video) */}
          <div className="mt-6 pt-5 border-t border-border-subtle grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {OVERVIEW_PILLS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-xl border border-border-subtle bg-[#F3E6D8]/75 px-3 py-2.5 space-y-0.5"
                >
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                    <Icon className="h-3.5 w-3.5 text-[#C2410C] shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </div>
                  <p className="text-[11px] text-ink-muted truncate">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* Dedicated Tutorial Video Modal / Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="tutorial-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeModal}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#231812]/65 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Skillwick AI Full Animated Tutorial"
          >
            <motion.div
              key="tutorial-modal-panel"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[92dvh] overflow-y-auto rounded-2xl border border-border-strong bg-surface shadow-2xl shadow-[#231812]/30"
            >
              {/* Modal Header */}
              <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-border-subtle bg-[#F0E2D1]/95 backdrop-blur-sm px-4 py-3 sm:px-5">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#C2410C] shrink-0" />
                    <h3 className="text-sm sm:text-base font-bold text-ink truncate">
                      Skillwick AI — Complete Tutorial ({durationLabel})
                    </h3>
                  </div>
                  <p className="text-[11px] text-ink-muted truncate">
                    {isMobile ? "9:16 Vertical Edition · Tap any chapter to jump" : "16:9 Widescreen Edition · Click any chapter to jump"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close video panel"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface text-ink-secondary hover:text-ink hover:border-border-strong cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Proper Aspect-Locked Video Container — NEVER zoomed or cropped on mobile or desktop! */}
              <div className="p-3 sm:p-5 space-y-4">
                <div className="flex justify-center bg-[#1F1611] rounded-xl border border-border-strong overflow-hidden">
                  <div
                    className={cn(
                      "relative flex items-center justify-center bg-[#1F1611] overflow-hidden",
                      isMobile
                        ? "w-full max-w-[320px] max-h-[62dvh] aspect-[9/16]"
                        : "w-full max-h-[62dvh] aspect-video"
                    )}
                  >
                    {isMobile !== null && (
                      <video
                        key={src}
                        ref={videoRef}
                        src={src}
                        poster={poster}
                        playsInline
                        preload="auto"
                        autoPlay
                        muted={muted}
                        onClick={togglePlay}
                        onLoadStart={() => setBuffering(true)}
                        onWaiting={() => setBuffering(true)}
                        onStalled={() => setBuffering(true)}
                        onCanPlay={(e) => {
                          setBuffering(false);
                          updateBuffered(e.currentTarget);
                        }}
                        onProgress={(e) => updateBuffered(e.currentTarget)}
                        onEnded={() => {
                          setPlaying(false);
                          setBuffering(false);
                        }}
                        onPlay={() => {
                          setPlaying(true);
                          setBuffering(false);
                        }}
                        onPlaying={() => {
                          setPlaying(true);
                          setBuffering(false);
                        }}
                        onPause={() => {
                          setPlaying(false);
                          setBuffering(false);
                        }}
                        onTimeUpdate={(e) => {
                          const v = e.currentTarget;
                          setCurrentTime(v.currentTime);
                          if (v.duration > 0) setProgress((v.currentTime / v.duration) * 100);
                          updateBuffered(v);
                        }}
                        className="h-full w-full object-contain bg-[#1F1611] cursor-pointer"
                        aria-label="Skillwick AI 5-minute animated tutorial video"
                      />
                    )}

                    {buffering && (
                      <div
                        aria-live="polite"
                        className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#231812]/30"
                      >
                        <span className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/95 px-3.5 py-2 text-xs font-medium text-ink shadow-lg">
                          <span className="h-3.5 w-3.5 rounded-full border-2 border-[#D6BFA8] border-t-[#C2410C] animate-spin" />
                          Buffering…
                        </span>
                      </div>
                    )}

                    {!playing && !buffering && (
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label="Play video"
                        className="absolute inset-0 flex flex-col items-center justify-end pb-8 bg-[#231812]/15 hover:bg-[#231812]/25 transition-colors cursor-pointer"
                      >
                        <span className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-[#C2410C] text-[#FFFBF5] shadow-[0_12px_28px_rgba(35,24,18,0.45)]">
                          <Play className="h-6 w-6 sm:h-7 sm:w-7 fill-current ml-0.5" />
                        </span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Custom Controls Bar (outside video frame so subtitles are never covered!) */}
                <div className="space-y-2 rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5">
                  <div
                    onClick={handleSeek}
                    role="slider"
                    aria-label="Video timeline"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(progress)}
                    tabIndex={0}
                    className="relative h-2 w-full rounded-full bg-elevated cursor-pointer overflow-hidden"
                  >
                    <div
                      className="absolute inset-y-0 left-0 rounded-full bg-[#BA9E84]/45 transition-[width] duration-200"
                      style={{ width: `${bufferedPct}%` }}
                    />
                    <div
                      className="relative h-full rounded-full bg-[#C2410C] transition-[width] duration-100"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={togglePlay}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#C2410C] text-[#FFFBF5] hover:bg-[#A63608] cursor-pointer"
                        aria-label={playing ? "Pause" : "Play"}
                      >
                        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current ml-0.5" />}
                      </button>
                      <span className="font-mono text-xs text-ink-secondary">
                        {formatTime(currentTime)} / {durationLabel}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={toggleMute}
                        className="flex h-8 items-center gap-1.5 rounded-lg border border-border-strong bg-elevated/60 px-2.5 text-xs font-medium text-ink hover:bg-elevated cursor-pointer"
                      >
                        {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                        <span className="hidden sm:inline">{muted ? "Unmute" : "Sound On"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleFullscreen}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-strong bg-elevated/60 text-ink hover:bg-elevated cursor-pointer"
                        aria-label="Fullscreen"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Clickable 13-Chapter Jump List */}
                <div className="space-y-2">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">
                    Jump to chapter
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {TUTORIAL_CHAPTERS.map((ch) => {
                      const t = isMobile ? ch.mob : ch.desk;
                      const isActive = activeChapter === ch.id;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => jumpToChapter(t)}
                          className={cn(
                            "rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap",
                            isActive
                              ? "border-[#C2410C] bg-[#C2410C]/12 text-[#8C2B05]"
                              : "border-border-subtle bg-elevated/45 text-ink-secondary hover:text-ink hover:border-border-strong"
                          )}
                        >
                          <span className="font-mono text-[10px] mr-1 opacity-75">
                            {String(ch.id).padStart(2, "0")}
                          </span>
                          {ch.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quick Summary & Links inside Panel */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border-subtle">
                  <p className="text-xs text-ink-secondary">
                    Everything shown is free to try as a guest at{" "}
                    <span className="font-mono text-[#B83B07]">promptx.kolab-org.in</span>.
                  </p>
                  <div className="flex items-center gap-2">
                    <Link
                      href="/finder"
                      onClick={closeModal}
                      className={buttonVariants({ variant: "primary", size: "sm" })}
                    >
                      Open Idea Matcher
                    </Link>
                    <Link
                      href="/studio"
                      onClick={closeModal}
                      className={buttonVariants({ variant: "outline", size: "sm" })}
                    >
                      Open Studio
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
