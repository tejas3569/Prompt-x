"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, Boxes, Home, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { buttonVariants } from "@/components/ui/button-variants";
import { FloatingWindow } from "@/components/ui/MotionPrimitives";

export default function RouteErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (error) {
      console.error("[Skillwick ErrorBoundary]", error.message, error.digest ?? "");
    }
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-10rem)] w-full max-w-2xl items-center justify-center px-4 py-12">
      <FloatingWindow
        highlighted
        showDots
        animateIn={false}
        title="Skillwick Recovery Guard"
        className="w-full"
      >
        <div className="p-6 sm:p-8 text-center space-y-5">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#CC5500]/50 bg-[#CC5500]/15 text-[#CC5500]">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <div className="space-y-2">
            <h1 className="text-xl sm:text-2xl font-bold text-ink">
              Something went wrong on this panel
            </h1>
            <p className="text-sm text-ink-secondary max-w-md mx-auto leading-relaxed">
              We caught an unexpected error safely so your session stays intact. Try reloading this view or return to the homepage.
            </p>
            {error?.digest && (
              <p className="font-mono text-[11px] text-ink-muted">
                Reference ID: {error.digest}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <Button onClick={() => reset()}>
              <RefreshCw className="h-4 w-4" />
              Try Again
            </Button>
            <Link href="/skills" className={buttonVariants({ variant: "outline" })}>
              <Boxes className="h-4 w-4 text-[#CC5500]" />
              Open Skills Hub
            </Link>
            <Link href="/" className={buttonVariants({ variant: "ghost" })}>
              <Home className="h-4 w-4" />
              Go Home
            </Link>
          </div>
        </div>
      </FloatingWindow>
    </div>
  );
}
