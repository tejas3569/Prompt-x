import React from "react";
import Link from "next/link";
import { Boxes, Compass, Home, Sparkles } from "lucide-react";
import { TOTAL_SKILLS_LABEL } from "@/lib/constants/site-stats";
import { buttonVariants } from "@/components/ui/button-variants";
import { FloatingWindow } from "@/components/ui/MotionPrimitives";

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100dvh-10rem)] w-full max-w-2xl items-center justify-center px-4 py-12">
      <FloatingWindow
        highlighted
        showDots
        animateIn={false}
        title="404 · Page Not Found"
        className="w-full"
      >
        <div className="p-6 sm:p-8 text-center space-y-5">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#CC5500]/50 bg-[#CC5500]/15 text-[#CC5500]">
            <Compass className="h-6 w-6" />
          </div>
          <div className="space-y-2">
            <h1 className="text-xl sm:text-2xl font-bold text-ink">
              We couldn&apos;t find that page
            </h1>
            <p className="text-sm text-ink-secondary max-w-md mx-auto leading-relaxed">
              The link may have moved or the saved item is no longer available. Jump back into Prompt Studio or explore {TOTAL_SKILLS_LABEL} curated skills.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <Link href="/" className={buttonVariants()}>
              <Home className="h-4 w-4" />
              Back to Home
            </Link>
            <Link href="/skills" className={buttonVariants({ variant: "outline" })}>
              <Boxes className="h-4 w-4 text-[#CC5500]" />
              Skills Hub
            </Link>
            <Link href="/studio" className={buttonVariants({ variant: "ghost" })}>
              <Sparkles className="h-4 w-4 text-[#FFC63E]" />
              Prompt Studio
            </Link>
          </div>
        </div>
      </FloatingWindow>
    </div>
  );
}
