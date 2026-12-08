"use client";

import React, {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

const INTRO_SESSION_KEY = "skillwick_intro_seen_v3";

const BOLT_PATH =
  "M312 74C250 106 206 172 158 258H246C242 320 243 374 247 416C247.8 424.5 251.4 430 256 430C260.6 430 264.2 424.5 265 416C267 386 270 356 286 330C316 288 338 250 354 216H268C272 166 288 118 312 74Z";

const BASE_WIDTH = 96;
const BASE_HEIGHT = (96 * 394) / 204;
const TARGET_WIDTH = 7600;

const IGNITE_MS = 240;
const PULSE_MS = 600;
const MIN_HOLD_MS = IGNITE_MS + PULSE_MS;
const REVEAL_MS = 780;
const HARD_STOP_MS = 3000;

// Mirrors public/icon-mask.svg as an inline SVG data URI so CSS mask composition never stalls or blinks on network fetch
const BOLT_MASK_DATA_URI =
  'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'204\' height=\'394\' viewBox=\'154 40 204 394\' fill=\'none\'%3E%3Cpath d=\'M312 74C250 106 206 172 158 258H246C242 320 243 374 247 416C247.8 424.5 251.4 430 256 430C260.6 430 264.2 424.5 265 416C267 386 270 356 286 330C316 288 338 250 354 216H268C272 166 288 118 312 74Z\' fill=\'%23000\'/%3E%3C/svg%3E")';

const BOLT_MASK_DECODE_SRC =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='204' height='394' viewBox='154 40 204 394' fill='none'%3E%3Cpath d='M312 74C250 106 206 172 158 258H246C242 320 243 374 247 416C247.8 424.5 251.4 430 256 430C260.6 430 264.2 424.5 265 416C267 386 270 356 286 330C316 288 338 250 354 216H268C272 166 288 118 312 74Z' fill='%23000'/%3E%3C/svg%3E";

const FULL_RECT_MASK_URI =
  'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'1\' height=\'1\'%3E%3Crect width=\'1\' height=\'1\' fill=\'%23000\'/%3E%3C/svg%3E")';

const emptySubscribe = () => () => {};
const getServerHydrated = () => false;
const getClientHydrated = () => true;

type PrerenderDoc = Document & { prerendering?: boolean };

function isDocumentActuallyVisible(): boolean {
  const doc = document as PrerenderDoc;
  if (doc.prerendering) return false;
  if (doc.visibilityState === "hidden") return false;
  return true;
}

function sampleCubic(u: number, p1: number, p2: number): number {
  const inv = 1 - u;
  return 3 * inv * inv * u * p1 + 3 * inv * u * u * p2 + u * u * u;
}

function slopeCubic(u: number, p1: number, p2: number): number {
  const inv = 1 - u;
  return 3 * inv * inv * p1 + 6 * inv * u * (p2 - p1) + 3 * u * u * (1 - p2);
}

function solveCubicBezier(
  x: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number
): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  let u = x;
  for (let i = 0; i < 6; i += 1) {
    const err = sampleCubic(u, x1, x2) - x;
    if (Math.abs(err) < 1e-6) break;
    const slope = slopeCubic(u, x1, x2);
    if (Math.abs(slope) < 1e-6) break;
    u = Math.max(0, Math.min(1, u - err / slope));
  }
  return sampleCubic(u, y1, y2);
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

function shouldShowIntroOnMount(): boolean {
  try {
    const pending =
      document.documentElement.getAttribute("data-intro-pending") === "1";
    const alreadySeen = Boolean(sessionStorage.getItem(INTRO_SESSION_KEY));
    if (alreadySeen && !pending) {
      return false;
    }
    return true;
  } catch {
    return true;
  }
}

function markIntroSeen() {
  try {
    sessionStorage.setItem(INTRO_SESSION_KEY, "1");
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

function applyExcludeMask(
  backdropEl: HTMLDivElement,
  widthPx: number,
  heightPx: number
) {
  const maskImages = `${BOLT_MASK_DATA_URI}, ${FULL_RECT_MASK_URI}`;
  const maskPositions = "center, center";
  const maskRepeats = "no-repeat, no-repeat";
  const sizeStr = `${widthPx.toFixed(2)}px ${heightPx.toFixed(2)}px, 100% 100%`;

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
  style.webkitMaskSize = sizeStr;
  style.maskSize = sizeStr;
}

function LogoRevealIntroOverlay() {
  const gradId = useId();
  const [active, setActive] = useState<boolean>(() => shouldShowIntroOnMount());

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const solidCoverRef = useRef<HTMLDivElement | null>(null);
  const backingBoltRef = useRef<SVGSVGElement | null>(null);
  const filledBoltRef = useRef<SVGSVGElement | null>(null);
  const outlineBoltRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!active) {
      document.documentElement.removeAttribute("data-intro-pending");
      return;
    }

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const restoreScroll = () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };

    const finishIntro = () => {
      document.documentElement.removeAttribute("data-intro-pending");
      restoreScroll();
      setActive(false);
    };

    let cancelled = false;
    let pendingCleanupRaf = 0;
    let rafId = 0;
    let hardStopTimer = 0;
    let reducedHoldTimer = 0;
    let reducedFallbackTimer = 0;
    let reducedFadeAnim: Animation | null = null;
    let fallbackFadeAnim: Animation | null = null;
    let loadHandler: (() => void) | null = null;

    // Defer starting & marking sessionStorage while Chrome/Edge prerenders in the background
    const startWhenVisible = () => {
      if (cancelled) return;

      markIntroSeen();

      pendingCleanupRaf = requestAnimationFrame(() => {
        document.documentElement.removeAttribute("data-intro-pending");
      });

      const prefersReduced =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReduced) {
        if (filledBoltRef.current) {
          filledBoltRef.current.style.opacity = "1";
          filledBoltRef.current.style.transform = "scale(1)";
        }
        const overlayEl = overlayRef.current;
        if (!overlayEl || typeof overlayEl.animate !== "function") {
          reducedFallbackTimer = window.setTimeout(finishIntro, 350);
          return;
        }
        reducedHoldTimer = window.setTimeout(() => {
          if (cancelled) return;
          reducedFallbackTimer = window.setTimeout(() => {
            if (!cancelled) finishIntro();
          }, 240);
          reducedFadeAnim = overlayEl.animate(
            [{ opacity: 1 }, { opacity: 0 }],
            { duration: 200, easing: "ease-out", fill: "forwards" }
          );
          reducedFadeAnim.onfinish = () => {
            window.clearTimeout(reducedFallbackTimer);
            if (!cancelled) finishIntro();
          };
        }, 250);
        return;
      }

      let minHoldDone = false;
      let pageReady = document.readyState === "complete";
      let maskReady = false;
      let revealStarted = false;

      const supportsMask = checkMaskCompositeSupport();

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
        const solidCoverEl = solidCoverRef.current;
        const backingEl = backingBoltRef.current;
        const filledEl = filledBoltRef.current;
        const outlineEl = outlineBoltRef.current;

        if (
          !overlayEl ||
          !backdropEl ||
          !solidCoverEl ||
          !backingEl ||
          !filledEl ||
          !outlineEl
        ) {
          finishIntro();
          return;
        }

        solidCoverEl.style.display = "none";

        const style = backdropEl.style as CSSStyleDeclaration & {
          webkitMaskSize?: string;
        };

        const startTime = performance.now();
        const maxScale = TARGET_WIDTH / BASE_WIDTH;

        const tick = (now: number) => {
          if (cancelled) return;
          const rawProgress = Math.min(1, (now - startTime) / REVEAL_MS);

          const eased = solveCubicBezier(rawProgress, 0.82, 0, 0.22, 1);
          const currentScale = Math.pow(maxScale, eased);
          const sizeStr = `${(BASE_WIDTH * currentScale).toFixed(2)}px ${(
            BASE_HEIGHT * currentScale
          ).toFixed(2)}px, 100% 100%`;

          style.webkitMaskSize = sizeStr;
          style.maskSize = sizeStr;

          const transformStr = `scale(${currentScale.toFixed(4)})`;
          outlineEl.style.transform = transformStr;

          const outlineAlpha =
            rawProgress < 0.16
              ? 0.2 + (rawProgress / 0.16) * 0.8
              : Math.max(0, 1 - (rawProgress - 0.16) / 0.68);
          outlineEl.style.opacity = outlineAlpha.toFixed(4);

          if (rawProgress < 0.34) {
            const p = rawProgress / 0.34;
            backingEl.style.transform = transformStr;
            backingEl.style.opacity = Math.max(0, 1 - p).toFixed(4);

            filledEl.style.transform = transformStr;
            filledEl.style.opacity = Math.max(0, 1 - Math.pow(p, 1.25)).toFixed(4);
          } else {
            backingEl.style.opacity = "0";
            filledEl.style.opacity = "0";
          }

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
        if (minHoldDone && pageReady && maskReady && !revealStarted) {
          startMaskReveal();
        }
      };

      if (supportsMask && backdropRef.current) {
        applyExcludeMask(backdropRef.current, BASE_WIDTH, BASE_HEIGHT);
        const preload = new Image();
        preload.src = BOLT_MASK_DECODE_SRC;
        if (typeof preload.decode === "function") {
          preload
            .decode()
            .then(() => {
              maskReady = true;
              tryStartReveal();
            })
            .catch(() => {
              maskReady = true;
              tryStartReveal();
            });
        } else {
          maskReady = true;
        }
      } else {
        maskReady = true;
      }

      const phaseStart = performance.now();
      const runPreRevealLoop = (now: number) => {
        if (cancelled || revealStarted) return;
        const elapsed = now - phaseStart;
        const filledEl = filledBoltRef.current;
        const outlineEl = outlineBoltRef.current;

        if (!filledEl || !outlineEl) return;

        if (elapsed < IGNITE_MS) {
          const p = elapsed / IGNITE_MS;
          const easeOut = solveCubicBezier(p, 0.22, 1, 0.36, 1);
          const s = 0.9 + 0.1 * easeOut;
          filledEl.style.opacity = easeOut.toFixed(4);
          filledEl.style.transform = `scale(${s.toFixed(4)})`;

          outlineEl.style.opacity = (
            Math.sin(p * Math.PI) * 0.5 +
            easeOut * 0.2
          ).toFixed(4);
          outlineEl.style.transform = `scale(${s.toFixed(4)})`;
        } else {
          const pulseElapsed = Math.min(PULSE_MS, elapsed - IGNITE_MS);
          const p = pulseElapsed / PULSE_MS;
          const wave = 0.5 - 0.5 * Math.cos(p * Math.PI * 2);
          const s = 1 + 0.045 * wave;
          const op = 1 - 0.25 * wave;
          filledEl.style.opacity = op.toFixed(4);
          filledEl.style.transform = `scale(${s.toFixed(4)})`;

          outlineEl.style.opacity = (0.2 + 0.26 * wave).toFixed(4);
          outlineEl.style.transform = `scale(${s.toFixed(4)})`;
        }

        if (elapsed >= MIN_HOLD_MS) {
          minHoldDone = true;
          tryStartReveal();
          if (revealStarted) return;
        }

        rafId = requestAnimationFrame(runPreRevealLoop);
      };

      rafId = requestAnimationFrame(runPreRevealLoop);

      hardStopTimer = window.setTimeout(() => {
        minHoldDone = true;
        pageReady = true;
        maskReady = true;
        tryStartReveal();
      }, HARD_STOP_MS);

      loadHandler = () => {
        pageReady = true;
        tryStartReveal();
      };

      if (!pageReady) {
        window.addEventListener("load", loadHandler, { once: true });
      }
    };

    let prerenderHandler: (() => void) | null = null;
    let visHandler: (() => void) | null = null;

    if (isDocumentActuallyVisible()) {
      startWhenVisible();
    } else {
      const onBecomeVisible = () => {
        if (!cancelled && isDocumentActuallyVisible()) {
          if (prerenderHandler) {
            document.removeEventListener("prerenderingchange", prerenderHandler);
            prerenderHandler = null;
          }
          if (visHandler) {
            document.removeEventListener("visibilitychange", visHandler);
            visHandler = null;
          }
          startWhenVisible();
        }
      };
      prerenderHandler = onBecomeVisible;
      visHandler = onBecomeVisible;
      document.addEventListener("prerenderingchange", prerenderHandler);
      document.addEventListener("visibilitychange", visHandler);
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(pendingCleanupRaf);
      window.clearTimeout(hardStopTimer);
      window.clearTimeout(reducedHoldTimer);
      window.clearTimeout(reducedFallbackTimer);
      if (loadHandler) window.removeEventListener("load", loadHandler);
      if (prerenderHandler) {
        document.removeEventListener("prerenderingchange", prerenderHandler);
      }
      if (visHandler) {
        document.removeEventListener("visibilitychange", visHandler);
      }
      if (rafId) cancelAnimationFrame(rafId);
      if (reducedFadeAnim) reducedFadeAnim.cancel();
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
      style={{ zIndex: 2147483647 }}
      className="fixed inset-0 flex items-center justify-center overflow-hidden pointer-events-auto select-none"
    >
      {/* Pre-warmed masked obsidian layer */}
      <div ref={backdropRef} className="absolute inset-0 bg-[#020403]" />

      {/* Solid obsidian safety cover prevents any mask blink before expansion begins */}
      <div ref={solidCoverRef} className="absolute inset-0 bg-[#020403]" />

      {/* Solid center plug matches initial cutout aperture while gradient dissolves */}
      <svg
        ref={backingBoltRef}
        viewBox="154 40 204 394"
        fill="none"
        aria-hidden="true"
        style={{
          width: `${BASE_WIDTH}px`,
          height: `${BASE_HEIGHT.toFixed(2)}px`,
          transformOrigin: "center center",
          willChange: "transform, opacity",
        }}
        className="pointer-events-none absolute"
      >
        <path
          d={BOLT_PATH}
          fill="#020403"
          stroke="#020403"
          strokeWidth={4}
          strokeLinejoin="round"
        />
      </svg>

      {/* Gradient Skillwick bolt */}
      <svg
        ref={filledBoltRef}
        viewBox="154 40 204 394"
        fill="none"
        aria-hidden="true"
        style={{
          width: `${BASE_WIDTH}px`,
          height: `${BASE_HEIGHT.toFixed(2)}px`,
          opacity: 0,
          transform: "scale(0.9)",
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

      {/* Thin amber optical outline tracing the expanding bolt aperture */}
      <svg
        ref={outlineBoltRef}
        viewBox="154 40 204 394"
        fill="none"
        aria-hidden="true"
        style={{
          width: `${BASE_WIDTH}px`,
          height: `${BASE_HEIGHT.toFixed(2)}px`,
          opacity: 0,
          transform: "scale(0.9)",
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
 * seamlessly from the inline Frame-0 cover (`data-intro-pending`) on mount.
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
