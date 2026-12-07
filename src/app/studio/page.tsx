import React, { Suspense } from "react";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { PromptStudio } from "@/components/studio/PromptStudio";
import { Skeleton } from "@/components/ui/Skeleton";
import { buildStudioJsonLd } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "Prompt Studio — AI Prompt Enhancer & Optimizer",
  description:
    "Engineer, audit, and refine structured AI prompts with 7 enhancement modes, 6 AI platform compatibility targets, improvement explanations, alternative versions, and Markdown/TXT export.",
  alternates: {
    canonical: "/studio",
  },
  openGraph: {
    title: "Prompt Studio — Skillwick AI",
    description:
      "Turn raw ideas or rough drafts into structured prompts for ChatGPT, Gemini, Claude, DeepSeek, Copilot, and Grok.",
    url: "/studio",
  },
};

function StudioFallback() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      <Skeleton className="h-10 w-64" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Skeleton className="lg:col-span-5 h-[520px] rounded-2xl" />
        <Skeleton className="lg:col-span-7 h-[520px] rounded-2xl" />
      </div>
    </div>
  );
}

export default function StudioPage() {
  return (
    <>
      <JsonLd data={buildStudioJsonLd()} />
      <Suspense fallback={<StudioFallback />}>
        <PromptStudio />
      </Suspense>
    </>
  );
}
