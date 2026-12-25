"use client";

import React, { useEffect, useState } from "react";
import { MetalBadge, MetalText } from "metal-fx";

class DesktopMetalErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function useIsDesktopClient(): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setReady(mq.matches);
    const id = window.setTimeout(sync, 180);
    mq.addEventListener("change", sync);
    return () => {
      window.clearTimeout(id);
      mq.removeEventListener("change", sync);
    };
  }, []);

  return ready;
}

/**
 * Desktop-only wrapper for Libraries.dev's `MetalBadge` (`metal-fx`).
 * Renders nothing on mobile/tablet so mobile layout remains completely unchanged.
 */
export function DesktopMetalBadge({
  label,
  scale = 0.86,
  className = "",
}: {
  label: string;
  scale?: number;
  className?: string;
}) {
  const isDesktop = useIsDesktopClient();
  const fallback = (
    <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
      {label}
    </span>
  );

  if (!isDesktop) return null;

  return (
    <span className={`hidden lg:inline-flex items-center shrink-0 ${className}`}>
      <DesktopMetalErrorBoundary fallback={fallback}>
        <MetalBadge theme="dark" scale={scale} strength={0.9}>
          {label}
        </MetalBadge>
      </DesktopMetalErrorBoundary>
    </span>
  );
}

/**
 * Desktop-only wrapper for Libraries.dev's `MetalText` (`metal-fx`).
 * Renders nothing on mobile/tablet so mobile layout remains completely unchanged.
 */
export function DesktopMetalText({
  label,
  font = "700 13px/1 Inter, ui-sans-serif, system-ui, sans-serif",
  color = "#F3F5F7",
  className = "",
}: {
  label: string;
  font?: string;
  color?: string;
  className?: string;
}) {
  const isDesktop = useIsDesktopClient();
  const fallback = <span className="font-bold text-[#F3F5F7]">{label}</span>;

  if (!isDesktop) return null;

  return (
    <span className={`hidden lg:inline-flex items-center shrink-0 ${className}`}>
      <DesktopMetalErrorBoundary fallback={fallback}>
        <MetalText font={font} color={color} theme="dark" strength={0.85}>
          {label}
        </MetalText>
      </DesktopMetalErrorBoundary>
    </span>
  );
}
