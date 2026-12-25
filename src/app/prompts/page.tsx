import React, { Suspense } from "react";
import type { Metadata } from "next";
import { PromptsPageClient } from "@/components/studio/PromptsPageClient";
import { Skeleton } from "@/components/ui/Skeleton";

export const metadata: Metadata = {
  title: "Prompt Library — 229+ Curated Prompts for Claude, ChatGPT, Gemini & Every LLM",
  description:
    "Browse 229+ copy-ready AI prompts with live variable filling and one-click formatting for Claude, ChatGPT, Gemini, DeepSeek, Perplexity, Grok, Microsoft Copilot, and Llama.",
  alternates: {
    canonical: "/prompts",
  },
  openGraph: {
    title: "Skillwick Prompt Library — Multi-LLM Prompt Templates",
    description:
      "Curated coding, analysis, marketing, writing, startup, email, legal, study, design, image, data, and productivity prompts with live variables.",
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
