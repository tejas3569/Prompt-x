"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Maximize2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

const DESKTOP_SRC = "/video/skillwick-tutorial-desktop-v2.mp4";
const MOBILE_SRC = "/video/skillwick-tutorial-mobile-v2.mp4";
const DESKTOP_POSTER = "/video/skillwick-tutorial-poster-desktop-v2.jpg";
const MOBILE_POSTER = "/video/skillwick-tutorial-poster-mobile-v2.jpg";

export function ShowcaseVideoSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [progress, setProgress] = useState(0);

  // Detect mobile (< 768px) cleanly on the client so only the matching video downloads
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Pause automatically if the user scrolls far past the video
  useEffect(() => {
    const el = videoRef.current;
    if (!el || !playing) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry && !entry.isIntersecting && !el.paused) {
          el.pause();
          setPlaying(false);
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [playing]);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.muted = muted;
      void el.play().then(() => {
        setPlaying(true);
        setHasStarted(true);
      }).catch(() => {
        // Fallback to muted if browser blocks unmuted autoplay
        el.muted = true;
        setMuted(true);
        void el.play().then(() => {
          setPlaying(true);
          setHasStarted(true);
        }).catch(() => null);
      });
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    const next = !muted;
    setMuted(next);
    if (el) el.muted = next;
  };

  const handleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    if (el.requestFullscreen) {
      void el.requestFullscreen().catch(() => null);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el || !el.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    el.currentTime = ratio * el.duration;
    setProgress(ratio * 100);
  };

  const src = isMobile ? MOBILE_SRC : DESKTOP_SRC;
  const poster = isMobile ? MOBILE_POSTER : DESKTOP_POSTER;

  return (
    <section
      aria-labelledby="showcase-video-heading"
      className="relative mx-auto w-full max-w-7xl px-4 pt-10 pb-4 sm:px-6 lg:pt-14 lg:pb-6 lg:px-8"
    >
      <Reveal duration={0.85} y={20}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-5">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#EA580C]/45 bg-[#EA580C]/10 px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-widest text-[#FF9B52]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C]" />
              <span>Full 5-Minute Tutorial</span>
            </div>
            <h2
              id="showcase-video-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-ink leading-[1.18]"
            >
              See Skillwick AI{" "}
              <span className="font-[family-name:var(--font-editorial)] italic font-normal text-[#F97316]">
                in action.
              </span>
            </h2>
            <p className="text-sm text-ink-secondary">
              Every page, panel &amp; AI tool — Matcher, Studio, 500+ Prompts, Story → Visuals, 1,540+ Skills &amp; 5 built-in tools.
            </p>
          </div>

          <Link
            href="/finder"
            className={buttonVariants({
              variant: "outline",
              size: "sm",
              className: "self-start sm:self-auto whitespace-nowrap",
            })}
          >
            Try Idea Matcher &rarr;
          </Link>
        </div>

        {/* Responsive Cinema Frame: 9:16 Short on mobile, 16:9 Widescreen on laptop/desktop */}
        <div
          className={cn(
            "relative mx-auto overflow-hidden rounded-2xl border border-border-strong bg-[#07090B] shadow-2xl shadow-black/60",
            isMobile === true
              ? "max-w-[340px] aspect-[9/16]"
              : isMobile === false
                ? "w-full aspect-video"
                : "max-w-[340px] aspect-[9/16] md:max-w-none md:w-full md:aspect-video"
          )}
        >
          {isMobile !== null && (
            <video
              key={src}
              ref={videoRef}
              src={src}
              poster={poster}
              playsInline
              preload="metadata"
              muted={muted}
              onClick={togglePlay}
              onEnded={() => setPlaying(false)}
              onTimeUpdate={(e) => {
                const v = e.currentTarget;
                if (v.duration > 0) {
                  setProgress((v.currentTime / v.duration) * 100);
                }
              }}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              className="h-full w-full object-cover cursor-pointer"
              aria-label="Skillwick AI 5-minute full animated tutorial video"
            />
          )}

          {/* Static poster before client hydration */}
          {isMobile === null && (
            <picture className="block h-full w-full">
              <source media="(max-width: 767px)" srcSet={MOBILE_POSTER} />
              <img
                src={DESKTOP_POSTER}
                alt="Skillwick AI 5-minute full animated tutorial"
                className="h-full w-full object-cover"
              />
            </picture>
          )}

          {/* Center Play Overlay (shown before play or when paused) */}
          {!playing && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label="Play Skillwick AI tour video with sound"
              className={cn(
                "group absolute inset-0 flex flex-col items-center gap-3 bg-black/15 transition-colors hover:bg-black/25 cursor-pointer",
                !hasStarted ? "justify-end pb-10 sm:pb-14" : "justify-center"
              )}
            >
              <span className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-[#EA580C] text-white shadow-[0_14px_40px_rgba(234,88,12,0.5)] transition-transform duration-200 group-hover:scale-105">
                <Play className="h-7 w-7 sm:h-8 sm:w-8 fill-current ml-1" />
              </span>
              <span className="rounded-full border border-white/15 bg-[#07090B]/85 px-3.5 py-1 text-xs font-medium text-ink backdrop-blur-sm">
                {hasStarted
                  ? "Resume tutorial"
                  : isMobile
                    ? "Watch with sound · 4:55"
                    : "Watch with sound · 4:54"}
              </span>
            </button>
          )}

          {/* Minimal Bottom Controls (shown once started) */}
          {hasStarted && (
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3.5 pb-3 pt-8 flex flex-col gap-2">
              <div
                onClick={handleSeek}
                role="slider"
                aria-label="Video progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progress)}
                tabIndex={0}
                className="h-1.5 w-full rounded-full bg-white/20 cursor-pointer overflow-hidden"
              >
                <div
                  className="h-full rounded-full bg-[#EA580C] transition-[width] duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={playing ? "Pause video" : "Play video"}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/55 text-white hover:bg-black/80 cursor-pointer"
                >
                  {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current ml-0.5" />}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={muted ? "Unmute sound" : "Mute sound"}
                    className="flex h-8 items-center gap-1.5 rounded-lg bg-black/55 px-2.5 text-xs font-medium text-white hover:bg-black/80 cursor-pointer"
                  >
                    {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    <span className="hidden sm:inline">{muted ? "Unmute" : "Sound On"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleFullscreen}
                    aria-label="Fullscreen"
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/55 text-white hover:bg-black/80 cursor-pointer"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
}
