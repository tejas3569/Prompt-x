"use client";

import dynamic from "next/dynamic";

const SkillwickPrismStage = dynamic(
  () => import("@/components/three/SkillwickPrismStage"),
  { ssr: false }
);

/**
 * Lazy-loaded desktop corner 3D prism floating subtly above the Hero FluxLines layer.
 */
export function HeroPrismClient() {
  return (
    <div
      aria-hidden="true"
      className="hidden lg:block pointer-events-auto absolute right-6 top-6 z-10 h-36 w-36 opacity-90"
    >
      <SkillwickPrismStage size="hero" className="h-full w-full" />
    </div>
  );
}
