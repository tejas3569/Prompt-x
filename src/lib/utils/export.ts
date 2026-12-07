export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (!text) return false;
  try {
    if (navigator?.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function slugifyFilename(title: string): string {
  const cleaned = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return cleaned || "skillwick-enhanced-prompt";
}

export function downloadPromptFile(options: {
  title: string;
  originalInput?: string;
  enhancedPrompt: string;
  mode?: string;
  platform?: string;
  format: "txt" | "md";
}): void {
  const { title, originalInput, enhancedPrompt, mode, platform, format } =
    options;
  const slug = slugifyFilename(title);
  const filename = `${slug}.${format}`;

  let content = enhancedPrompt;
  if (format === "md") {
    const metaLines = [
      `# ${title}`,
      "",
      `- Generated with: **Skillwick AI**`,
      mode ? `- Mode: \`${mode}\`` : null,
      platform ? `- Target Platform: \`${platform}\`` : null,
      "",
      "## Enhanced Prompt",
      "",
      enhancedPrompt,
      originalInput ? `\n---\n\n### Original Idea\n\n${originalInput}\n` : "",
    ].filter((line) => line !== null);
    content = metaLines.join("\n");
  } else {
    content = `${title}\n${"=".repeat(Math.min(title.length, 60))}\nGenerated with Skillwick AI\n\n${enhancedPrompt}\n`;
  }

  const blob = new Blob([content], {
    type: format === "md" ? "text/markdown;charset=utf-8" : "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
