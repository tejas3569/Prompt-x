import React, { Suspense } from "react";
import type { Metadata } from "next";
import { PromptsPageClient } from "@/components/studio/PromptsPageClient";
import { Skeleton } from "@/components/ui/Skeleton";

export const metadata: Metadata = {
  title: "Prompt Library — 500+ Ready Prompts for Images, Videos, Websites & Every AI",
  description:
    "Browse 500+ simple, copy-ready AI prompts across 16 topics (Images, Videos, Websites, UI Design, Coding, Writing, Marketing, Jobs & more) for ChatGPT, Gemini, Claude & AGY.",
  alternates: {
    canonical: "/prompts",
  },
  openGraph: {
    title: "Skillwick Prompt Library — Multi-LLM, Image & Video Prompt Templates",
    description:
      "Curated prompts for Claude, ChatGPT, Gemini, DeepSeek, Perplexity, Grok, Copilot, Llama, Midjourney/FLUX, and Veo/Sora/Runway.",
    url: "/prompts",
  },
};

function PromptsFallback() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-5">
      <Skeleton className="h-12 w-72" />
      <Skeleton className="h-44 w-full rounded-2xl" />
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <Skeleton key={idx} className="h-48 w-full rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

export default function PromptsPage() {
  return (
    <Suspense fallback={<PromptsFallback />}>
      <PromptsPageClient />
    </Suspense>
  );
}
