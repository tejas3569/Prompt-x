"use client";

/**
 * Shared client-side motion runtime:
 * - One passive window `scroll` listener dispatching idle/scrolling + scrollY
 * - One throttled window `resize` listener
 * - One `visibilitychange` signal so loops/animations pause when tab is hidden
 * - One shared `requestAnimationFrame` hub so independent animations stay VSYNC-locked
 */

type ScrollListener = (info: { scrollY: number; scrolling: boolean }) => void;
type ResizeListener = (info: { width: number; height: number }) => void;
type VisibilityListener = (visible: boolean) => void;
type RafListener = (now: number, dt: number) => void;

const scrollListeners = new Set<ScrollListener>();
const resizeListeners = new Set<ResizeListener>();
const visibilityListeners = new Set<VisibilityListener>();
const rafListeners = new Set<RafListener>();

let scrollBound = false;
let resizeBound = false;
let visBound = false;
let scrollIdleTimer = 0;
let scrollTicking = false;
let resizeTicking = false;
let isScrolling = false;
let rafId = 0;
let lastRafTime = 0;

function emitScroll(scrolling: boolean) {
  const y = typeof window !== "undefined" ? window.scrollY : 0;
  for (const cb of scrollListeners) {
    cb({ scrollY: y, scrolling });
  }
}

function onWindowScroll() {
  if (!isScrolling) {
    isScrolling = true;
    emitScroll(true);
  } else if (!scrollTicking) {
    scrollTicking = true;
    requestAnimationFrame(() => {
      scrollTicking = false;
      emitScroll(true);
    });
  }
  window.clearTimeout(scrollIdleTimer);
  scrollIdleTimer = window.setTimeout(() => {
    isScrolling = false;
    emitScroll(false);
  }, 140);
}

export function subscribeScroll(cb: ScrollListener): () => void {
  if (typeof window === "undefined") return () => {};
  if (!scrollBound) {
    scrollBound = true;
    window.addEventListener("scroll", onWindowScroll, { passive: true });
  }
  scrollListeners.add(cb);
  return () => {
    scrollListeners.delete(cb);
    if (scrollListeners.size === 0 && scrollBound) {
      window.removeEventListener("scroll", onWindowScroll);
      window.clearTimeout(scrollIdleTimer);
      scrollBound = false;
      isScrolling = false;
    }
  };
}

function onWindowResize() {
  if (resizeTicking) return;
  resizeTicking = true;
  requestAnimationFrame(() => {
    resizeTicking = false;
    const width = window.innerWidth;
    const height = window.innerHeight;
    for (const cb of resizeListeners) {
      cb({ width, height });
    }
  });
}

export function subscribeResize(cb: ResizeListener): () => void {
  if (typeof window === "undefined") return () => {};
  if (!resizeBound) {
    resizeBound = true;
    window.addEventListener("resize", onWindowResize, { passive: true });
  }
  resizeListeners.add(cb);
  return () => {
    resizeListeners.delete(cb);
    if (resizeListeners.size === 0 && resizeBound) {
      window.removeEventListener("resize", onWindowResize);
      resizeBound = false;
    }
  };
}

function onVisibilityChange() {
  const visible = !document.hidden;
  for (const cb of visibilityListeners) {
    cb(visible);
  }
  if (visible && rafListeners.size > 0 && rafId === 0) {
    lastRafTime = 0;
    rafId = requestAnimationFrame(stepSharedRaf);
  } else if (!visible && rafId !== 0) {
    cancelAnimationFrame(rafId);
    rafId = 0;
  }
}

export function isPageVisible(): boolean {
  return typeof document === "undefined" ? true : !document.hidden;
}

export function subscribeVisibility(cb: VisibilityListener): () => void {
  if (typeof document === "undefined") return () => {};
  if (!visBound) {
    visBound = true;
    document.addEventListener("visibilitychange", onVisibilityChange);
  }
  visibilityListeners.add(cb);
  return () => {
    visibilityListeners.delete(cb);
    if (visibilityListeners.size === 0 && visBound) {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      visBound = false;
    }
  };
}

function stepSharedRaf(now: number) {
  rafId = 0;
  if (typeof document !== "undefined" && document.hidden) return;
  const dt = lastRafTime ? Math.min(0.05, (now - lastRafTime) / 1000) : 1 / 60;
  lastRafTime = now;
  for (const cb of rafListeners) {
    cb(now, dt);
  }
  if (rafListeners.size > 0) {
    rafId = requestAnimationFrame(stepSharedRaf);
  } else {
    lastRafTime = 0;
  }
}

export function subscribeRaf(cb: RafListener): () => void {
  if (typeof window === "undefined") return () => {};
  if (!visBound && typeof document !== "undefined") {
    visBound = true;
    document.addEventListener("visibilitychange", onVisibilityChange);
  }
  rafListeners.add(cb);
  if (rafId === 0 && isPageVisible()) {
    lastRafTime = 0;
    rafId = requestAnimationFrame(stepSharedRaf);
  }
  return () => {
    rafListeners.delete(cb);
    if (rafListeners.size === 0 && rafId !== 0) {
      cancelAnimationFrame(rafId);
      rafId = 0;
      lastRafTime = 0;
    }
  };
}
