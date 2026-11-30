import React from "react";

export function JsonLd({ data }: { data: unknown }) {
  // Escape '<' so JSON-LD cannot break out of script context
  const safeJson = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJson }}
    />
  );
}
