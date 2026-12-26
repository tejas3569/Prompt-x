import React, { Suspense } from "react";
import type { Metadata } from "next";
import { IdeaFinderClient } from "@/components/finder/IdeaFinderClient";
import { Skeleton } from "@/components/ui/Skeleton";

export const metadata: Metadata = {
  title: "Idea Matcher — Find Your Best Skill & Prompt",
  description:
    "Describe any idea or project, answer a few smart follow-up questions, and get matching Skills and Prompts from Skillwick—or auto-generate a custom Skill + Prompt pack.",
  alternates: {
    canonical: "/finder",
  },
  openGraph: {
    title: "Idea Matcher — Skillwick AI",
    description:
      "Smart adaptive Q&A that matches existing Skills & Prompts for your idea or generates a custom tailored pair.",
    url: "/finder",
  },
};

function FinderFallback() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      <Skeleton className="h-12 w-72" />
      <Skeleton className="h-[380px] w-full rounded-2xl" />
    </div>
  );
}

export default function FinderPage() {
  return (
    <Suspense fallback={<FinderFallback />}>
      <IdeaFinderClient />
    </Suspense>
  );
}
