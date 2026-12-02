"use client";

import React from "react";
import { slugifySkillName } from "@/lib/skills/parser";
import { buildZipArchive } from "@/lib/skills/zip";
import type { SkillSupportingFile } from "@/types/skill";

export function downloadSkillMarkdownFile(name: string, skillMd: string) {
  const blob = new Blob([skillMd], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${slugifySkillName(name)}-SKILL.md`;
  a.click();
  URL.revokeObjectURL(url);
}

export function downloadSkillZipBundle(params: {
  name: string;
  slug?: string;
  skillMd: string;
  supportingFiles?: SkillSupportingFile[];
  attributionText?: string | null;
  originalLicense?: string | null;
  originalUrl?: string | null;
}) {
  const folder = params.slug?.trim() || slugifySkillName(params.name);
  const entries = [
    { path: `${folder}/SKILL.md`, content: params.skillMd },
    ...(params.supportingFiles ?? []).map((f) => ({
      path: `${folder}/${f.path.replace(/^\/+/, "")}`,
      content: f.content,
    })),
  ];

  if (params.attributionText || params.originalUrl) {
    entries.push({
      path: `${folder}/ATTRIBUTION.md`,
      content: [
        `# Attribution & Provenance`,
        "",
        params.attributionText ?? "Adapted in PromptX Skills Hub.",
        params.originalUrl ? `\n- Original Listing / Source: ${params.originalUrl}` : "",
        params.originalLicense ? `- Original License: ${params.originalLicense}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    });
  }

  if (params.originalLicense && params.originalLicense !== "Unspecified") {
    entries.push({
      path: `${folder}/LICENSE.txt`,
      content: `Original reference source license: ${params.originalLicense}\nTransformed original skill content packaged via PromptX Skills Hub.\n`,
    });
  }

  const zipBytes = buildZipArchive(entries);
  const copy = new Uint8Array(zipBytes.byteLength);
  copy.set(zipBytes);
  const blob = new Blob([copy.buffer], { type: "application/zip" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${folder}-skill-pack.zip`;
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * Safely renders untrusted SKILL.md markdown without dangerouslySetInnerHTML or HTML execution.
 */
export function SafeSkillMarkdownPreview({ content }: { content: string }) {
  const blocks: React.ReactNode[] = [];
  const lines = content.split(/\r?\n/);

  let i = 0;
  let keyCounter = 0;

  // Optional YAML frontmatter card
  if (lines[0]?.trim() === "---") {
    const fmLines: string[] = [];
    i = 1;
    while (i < lines.length && lines[i].trim() !== "---") {
      fmLines.push(lines[i]);
      i += 1;
    }
    if (i < lines.length && lines[i].trim() === "---") {
      i += 1;
      blocks.push(
        <div
          key={`fm-${keyCounter++}`}
          className="mb-4 rounded-xl border border-[#2b332d] bg-[#121713] p-3 font-mono text-xs text-ink-secondary"
        >
          <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#FFC63E]">
            Frontmatter Metadata
          </div>
          {fmLines.map((row, idx) => (
            <div key={idx} className="truncate">
              {row}
            </div>
          ))}
        </div>
      );
    } else {
      i = 0;
    }
  }

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim() || "text";
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1;
      blocks.push(
        <div
          key={`code-${keyCounter++}`}
          className="my-3 overflow-hidden rounded-xl border border-border-strong bg-[#0e120f]"
        >
          <div className="border-b border-border-subtle px-3 py-1 text-[10px] uppercase tracking-wider text-ink-muted">
            {lang}
          </div>
          <pre className="overflow-x-auto p-3 text-xs font-mono leading-relaxed text-[#EFF1F0]">
            <code>{codeLines.join("\n")}</code>
          </pre>
        </div>
      );
      continue;
    }

    if (trimmed.startsWith("# ")) {
      blocks.push(
        <h1
          key={`h1-${keyCounter++}`}
          className="mt-2 mb-3 text-lg font-bold tracking-tight text-ink"
        >
          {trimmed.slice(2)}
        </h1>
      );
      i += 1;
      continue;
    }

    if (trimmed.startsWith("## ")) {
      blocks.push(
        <h2
          key={`h2-${keyCounter++}`}
          className="mt-5 mb-2 border-b border-border-subtle pb-1.5 text-sm font-semibold text-[#FF7A2D]"
        >
          {trimmed.slice(3)}
        </h2>
      );
      i += 1;
      continue;
    }

    if (trimmed.startsWith("### ")) {
      blocks.push(
        <h3
          key={`h3-${keyCounter++}`}
          className="mt-3 mb-1.5 text-xs font-semibold uppercase tracking-wide text-ink"
        >
          {trimmed.slice(4)}
        </h3>
      );
      i += 1;
      continue;
    }

    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      const items: string[] = [];
      while (
        i < lines.length &&
        (lines[i].trim().startsWith("- ") || lines[i].trim().startsWith("* "))
      ) {
        items.push(lines[i].trim().slice(2));
        i += 1;
      }
      blocks.push(
        <ul key={`ul-${keyCounter++}`} className="my-2 space-y-1.5 pl-4 text-xs text-ink-secondary">
          {items.map((it, idx) => (
            <li key={idx} className="list-disc leading-relaxed">
              {it}
            </li>
          ))}
        </ul>
      );
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i += 1;
      }
      blocks.push(
        <ol key={`ol-${keyCounter++}`} className="my-2 space-y-1.5 pl-5 text-xs text-ink-secondary">
          {items.map((it, idx) => (
            <li key={idx} className="list-decimal leading-relaxed">
              {it}
            </li>
          ))}
        </ol>
      );
      continue;
    }

    blocks.push(
      <p key={`p-${keyCounter++}`} className="my-1.5 text-xs leading-relaxed text-ink-secondary">
        {trimmed}
      </p>
    );
    i += 1;
  }

  return <div className="space-y-1">{blocks}</div>;
}
