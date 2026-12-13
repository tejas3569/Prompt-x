"use client";

import { useEffect, useState } from "react";

interface IntroWindow extends Window {
  __skillwickIntroDone?: boolean;
}

/**
 * Waits for the one-time opening LogoRevealIntro to complete (immediate on repeat visits),
 * and pauses heavy animations automatically whenever the target element is offscreen.
 */
export function useIntroAndView(
  ref: React.RefObject<HTMLElement | null>,
  rootMargin = "100px"
) {
  const [introReady, setIntroReady] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const win = window as IntroWindow;
    const markReady = () => setIntroReady(true);

    if (
      win.__skillwickIntroDone === true ||
      (win.__skillwickIntroDone !== false &&
        document.documentElement.getAttribute("data-intro-pending") !== "1")
    ) {
      const raf = requestAnimationFrame(markReady);
      return () => cancelAnimationFrame(raf);
    }

    const onDone = () => markReady();
    window.addEventListener("skillwick:intro-done", onDone, { once: true });
    // Safety cap so components never remain paused if intro short-circuits
    const safetyTimer = window.setTimeout(markReady, 2200);

    return () => {
      window.removeEventListener("skillwick:intro-done", onDone);
      window.clearTimeout(safetyTimer);
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      const raf = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return { introReady, inView };
}
