import React, { Suspense } from "react";
import { PromptStudio } from "@/components/studio/PromptStudio";
import { Skeleton } from "@/components/ui/Skeleton";

export const metadata = {
  title: "Prompt Studio — PromptX AI",
  description:
    "Engineer, refine, compare, and export high-precision AI prompts.",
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
    <Suspense fallback={<StudioFallback />}>
      <PromptStudio />
    </Suspense>
  );
}
