"use client";

import React, {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

const INTRO_SESSION_KEY = "skillwick_intro_seen_v1";

const BOLT_PATH =
  "M312 74C250 106 206 172 158 258H246C242 320 243 374 247 416C247.8 424.5 251.4 430 256 430C260.6 430 264.2 424.5 265 416C267 386 270 356 286 330C316 288 338 250 354 216H268C272 166 288 118 312 74Z";

const BASE_WIDTH = 96;
const BASE_HEIGHT = (96 * 394) / 204;
const TARGET_WIDTH = 6000;
const PULSE_DURATION_MS = 1050;
const REVEAL_DURATION_MS = 1250;
const HARD_STOP_MS = 3500;

const FULL_RECT_MASK_URI =
  'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'1\' height=\'1\'%3E%3Crect width=\'1\' height=\'1\' fill=\'%23000\'/%3E%3C/svg%3E")';

const emptySubscribe = () => () => {};
const getServerHydrated = () => false;
const getClientHydrated = () => true;

function sampleCubic(u: number, p1: number, p2: number): number {
  const inv = 1 - u;
  return 3 * inv * inv * u * p1 + 3 * inv * u * u * p2 + u * u * u;
}

function slopeCubic(u: number, p1: number, p2: number): number {
  const inv = 1 - u;
  return 3 * inv * inv * p1 + 6 * inv * u * (p2 - p1) + 3 * u * u * (1 - p2);
}

/** Smooth cubic-bezier(0.65, 0, 0.35, 1) curve paired with exponential zoom for uniform aperture pacing. */
function easeApertureReveal(x: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  let u = x;
  for (let i = 0; i < 6; i += 1) {
    const err = sampleCubic(u, 0.65, 0.35) - x;
    if (Math.abs(err) < 1e-6) break;
    const slope = slopeCubic(u, 0.65, 0.35);
    if (Math.abs(slope) < 1e-6) break;
    u = Math.max(0, Math.min(1, u - err / slope));
  }
  return sampleCubic(u, 0, 1);
}

function checkMaskCompositeSupport(): boolean {
  if (typeof CSS === "undefined" || typeof CSS.supports !== "function") {
    return false;
  }
  return (
    CSS.supports("mask-composite", "exclude") ||
    CSS.supports("-webkit-mask-composite", "xor")
  );
}

function consumeFirstVisitSessionFlag(): boolean {
  try {
    const pending =
      document.documentElement.getAttribute("data-intro-pending") === "1";
    const alreadySeen = Boolean(sessionStorage.getItem(INTRO_SESSION_KEY));
    if (alreadySeen && !pending) {
      return false;
    }
    sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    return true;
  } catch {
    return true;
  }
}

function LogoRevealIntroOverlay() {
  const gradId = useId();
  const [active, setActive] = useState<boolean>(() =>
    consumeFirstVisitSessionFlag()
  );

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const filledBoltRef = useRef<SVGSVGElement | null>(null);
  const outlineBoltRef = useRef<SVGSVGElement | null>(null);

  // Hand off seamlessly from Frame-0 CSS pre-cover (`data-intro-pending`) once React paints overlay.
  useLayoutEffect(() => {
    document.documentElement.removeAttribute("data-intro-pending");
  }, []);

  useEffect(() => {
    if (!active) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const restoreScroll = () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };

    const finishIntro = () => {
      restoreScroll();
      setActive(false);
    };

    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const overlayEl = overlayRef.current;
      if (!overlayEl || typeof overlayEl.animate !== "function") {
        const timer = window.setTimeout(finishIntro, 200);
        return () => {
          window.clearTimeout(timer);
          restoreScroll();
        };
      }
      const timer = window.setTimeout(finishIntro, 240);
      const fadeAnim = overlayEl.animate(
        [{ opacity: 1 }, { opacity: 0 }],
        { duration: 200, easing: "ease-out", fill: "forwards" }
      );
      fadeAnim.onfinish = () => {
        window.clearTimeout(timer);
        finishIntro();
      };
      return () => {
        window.clearTimeout(timer);
        fadeAnim.cancel();
        restoreScroll();
      };
    }

    let cancelled = false;
    let rafId = 0;
    let minPulseDone = false;
    let pageReady = document.readyState === "complete";
    let revealStarted = false;
    let pulseAnim: Animation | null = null;
    let fallbackFadeAnim: Animation | null = null;

    const supportsMask = checkMaskCompositeSupport();

    if (supportsMask) {
      const preload = new Image();
      preload.src = "/icon-mask.svg";
    }

    const startSimpleFadeFallback = () => {
      if (cancelled) return;
      const overlayEl = overlayRef.current;
      if (!overlayEl || typeof overlayEl.animate !== "function") {
        finishIntro();
        return;
      }
      const timer = window.setTimeout(() => {
        if (!cancelled) finishIntro();
      }, 340);
      fallbackFadeAnim = overlayEl.animate(
        [{ opacity: 1 }, { opacity: 0 }],
        { duration: 300, easing: "ease-out", fill: "forwards" }
      );
      fallbackFadeAnim.onfinish = () => {
        window.clearTimeout(timer);
        if (!cancelled) finishIntro();
      };
    };

    const startMaskReveal = () => {
      if (cancelled || revealStarted) return;
      revealStarted = true;

      if (!supportsMask) {
        startSimpleFadeFallback();
        return;
      }

      const overlayEl = overlayRef.current;
      const backdropEl = backdropRef.current;
      const filledEl = filledBoltRef.current;
      const outlineEl = outlineBoltRef.current;

      if (!overlayEl || !backdropEl || !filledEl || !outlineEl) {
        finishIntro();
        return;
      }

      const maskImages = `url("/icon-mask.svg"), ${FULL_RECT_MASK_URI}`;
      const maskPositions = "center, center";
      const maskRepeats = "no-repeat, no-repeat";
      const initialSizes = `${BASE_WIDTH}px ${BASE_HEIGHT.toFixed(2)}px, 100% 100%`;

      const style = backdropEl.style as CSSStyleDeclaration & {
        webkitMaskImage?: string;
        webkitMaskPosition?: string;
        webkitMaskRepeat?: string;
        webkitMaskComposite?: string;
        webkitMaskSize?: string;
      };

      style.webkitMaskImage = maskImages;
      style.maskImage = maskImages;
      style.webkitMaskPosition = maskPositions;
      style.maskPosition = maskPositions;
      style.webkitMaskRepeat = maskRepeats;
      style.maskRepeat = maskRepeats;
      style.webkitMaskComposite = "xor";
      style.maskComposite = "exclude";
      style.webkitMaskSize = initialSizes;
      style.maskSize = initialSizes;

      if (pulseAnim) {
        pulseAnim.cancel();
        pulseAnim = null;
      }

      const startTime = performance.now();
      const maxScale = TARGET_WIDTH / BASE_WIDTH;

      const tick = (now: number) => {
        if (cancelled) return;
        const rawProgress = Math.min(1, (now - startTime) / REVEAL_DURATION_MS);
        const eased = easeApertureReveal(rawProgress);

        // Exponential scale gives balanced, cinematic opening velocity across the screen
        const currentScale = Math.pow(maxScale, eased);
        const sizeStr = `${(BASE_WIDTH * currentScale).toFixed(2)}px ${(
          BASE_HEIGHT * currentScale
        ).toFixed(2)}px, 100% 100%`;

        style.webkitMaskSize = sizeStr;
        style.maskSize = sizeStr;

        const transformStr = `scale(${currentScale.toFixed(4)})`;
        outlineEl.style.transform = transformStr;

        // Smooth edge glow: ramp outline in over first 10%, then glide out by 85%
        const outlineAlpha =
          rawProgress < 0.1
            ? rawProgress / 0.1
            : Math.max(0, 1 - (rawProgress - 0.1) / 0.75);
        outlineEl.style.opacity = outlineAlpha.toFixed(4);

        // Dissolve filled gradient bolt softly into the transparent aperture over first 28%
        if (rawProgress < 0.28) {
          filledEl.style.transform = transformStr;
          const fillAlpha = 1 - Math.pow(rawProgress / 0.28, 1.4);
          filledEl.style.opacity = Math.max(0, fillAlpha).toFixed(4);
        } else {
          filledEl.style.opacity = "0";
        }

        // Gentle final safety veil taper across ultra-wide corners on the last 12%
        if (rawProgress > 0.88) {
          overlayEl.style.opacity = Math.max(
            0,
            1 - (rawProgress - 0.88) / 0.12
          ).toFixed(4);
        }

        if (rawProgress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          finishIntro();
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const tryStartReveal = () => {
      if (minPulseDone && pageReady && !revealStarted) {
        startMaskReveal();
      }
    };

    // Phase 1: Gentle pulse (0 to 1.05s)
    const filledEl = filledBoltRef.current;
    if (filledEl && typeof filledEl.animate === "function") {
      pulseAnim = filledEl.animate(
        [
          { opacity: 1, transform: "scale(1)" },
          { opacity: 0.7, transform: "scale(1.05)", offset: 0.5 },
          { opacity: 1, transform: "scale(1)" },
        ],
        {
          duration: PULSE_DURATION_MS,
          easing: "cubic-bezier(0.45, 0, 0.55, 1)",
          fill: "forwards",
        }
      );
    }

    const pulseTimer = window.setTimeout(() => {
      minPulseDone = true;
      tryStartReveal();
    }, PULSE_DURATION_MS);

    const hardStopTimer = window.setTimeout(() => {
      minPulseDone = true;
      pageReady = true;
      tryStartReveal();
    }, HARD_STOP_MS);

    const handleLoad = () => {
      pageReady = true;
      tryStartReveal();
    };

    if (!pageReady) {
      window.addEventListener("load", handleLoad, { once: true });
    }

    return () => {
      cancelled = true;
      window.clearTimeout(pulseTimer);
      window.clearTimeout(hardStopTimer);
      window.removeEventListener("load", handleLoad);
      if (rafId) cancelAnimationFrame(rafId);
      if (pulseAnim) pulseAnim.cancel();
      if (fallbackFadeAnim) fallbackFadeAnim.cancel();
      restoreScroll();
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      ref={overlayRef}
      role="presentation"
      aria-hidden="true"
      tabIndex={-1}
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden pointer-events-auto select-none"
    >
      <div ref={backdropRef} className="absolute inset-0 bg-[#020403]" />

      <svg
        ref={filledBoltRef}
        viewBox="154 40 204 394"
        fill="none"
        aria-hidden="true"
        style={{
          width: `${BASE_WIDTH}px`,
          height: `${BASE_HEIGHT.toFixed(2)}px`,
          transformOrigin: "center center",
          willChange: "transform, opacity",
        }}
        className="relative"
      >
        <defs>
          <linearGradient
            id={gradId}
            x1="256"
            y1="74"
            x2="256"
            y2="430"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFB020" />
            <stop offset="100%" stopColor="#FF6B1A" />
          </linearGradient>
        </defs>
        <path d={BOLT_PATH} fill={`url(#${gradId})`} />
      </svg>

      <svg
        ref={outlineBoltRef}
        viewBox="154 40 204 394"
        fill="none"
        aria-hidden="true"
        style={{
          width: `${BASE_WIDTH}px`,
          height: `${BASE_HEIGHT.toFixed(2)}px`,
          opacity: 0,
          transformOrigin: "center center",
          willChange: "transform, opacity",
        }}
        className="pointer-events-none absolute"
      >
        <path
          d={BOLT_PATH}
          fill="none"
          stroke="#FFB020"
          strokeWidth={2}
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

/**
 * First-visit-per-session logo reveal intro.
 * Uses useSyncExternalStore to stay absent from SSR HTML while taking over
 * seamlessly from the Frame-0 pre-hydration cover (`data-intro-pending`) on mount.
 */
export function LogoRevealIntro() {
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    getClientHydrated,
    getServerHydrated
  );
  if (!hydrated) return null;
  return <LogoRevealIntroOverlay />;
}
