import { extractZipArchive, type ZipFileEntryInput } from "./zip.ts";

export const MAX_SKILL_CHAR_BUDGET = 48_000;
const FULL_READ_BYTE_LIMIT = 2 * 1024 * 1024; // 2 MB

export function formatByteSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

export function compactMarkdownSkillText(
  rawText: string,
  maxChars = MAX_SKILL_CHAR_BUDGET
): { text: string; wasCompacted: boolean } {
  const normalized = rawText
    .replace(/^\uFEFF/, "")
    .replace(/\r\n/g, "\n")
    // Strip massive embedded base64 data URIs that inflate files without adding skill rules
    .replace(/data:[a-z0-9+/=-]+;base64,[A-Za-z0-9+/=]{120,}/gi, "[base64-asset-omitted]")
    .replace(/[ \t]+$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  if (normalized.length <= maxChars) {
    return {
      text: normalized,
      wasCompacted: normalized.length < rawText.trim().length * 0.9,
    };
  }

  // Keep frontmatter + top sections + outline headings + trailing verification/summary cleanly
  const lines = normalized.split("\n");
  const headBudget = Math.floor(maxChars * 0.65);
  const tailBudget = Math.floor(maxChars * 0.2);
  const outlineBudget = maxChars - headBudget - tailBudget - 300;

  const headText = normalized.slice(0, headBudget).trimEnd();
  const tailText = normalized.slice(normalized.length - tailBudget).trimStart();

  const middleOutline: string[] = [];
  let outlineUsed = 0;
  for (let i = 0; i < lines.length; i += 1) {
    const t = lines[i].trim();
    if (/^#{1,3}\s+/.test(t) || /^[-*]\s+/.test(t)) {
      if (outlineUsed + t.length + 1 <= outlineBudget) {
        middleOutline.push(t);
        outlineUsed += t.length + 1;
      } else {
        break;
      }
    }
  }

  const notice =
    "\n\n<!-- Note: Large source file was automatically compressed & distilled by Skillwick to fit agent context bounds. -->\n\n";
  const outlineBlock =
    middleOutline.length > 0
      ? `## Extracted Key Headings & Rules Summary\n${middleOutline.join("\n")}\n\n`
      : "";

  const combined = `${headText}${notice}${outlineBlock}## Trailing Sections\n${tailText}`;
  return {
    text: combined.slice(0, maxChars),
    wasCompacted: true,
  };
}

async function readLargeBlobTextSafely(blob: Blob): Promise<string> {
  if (blob.size <= FULL_READ_BYTE_LIMIT) {
    return blob.text();
  }

  // Stream / slice large files (even 200MB+) without exhausting browser memory
  const headSlice = blob.slice(0, 750_000);
  const tailSlice = blob.slice(Math.max(0, blob.size - 250_000), blob.size);
  const midStart = Math.floor(blob.size * 0.45);
  const midSlice = blob.slice(midStart, Math.min(blob.size, midStart + 250_000));

  const [headText, midText, tailText] = await Promise.all([
    headSlice.text(),
    midSlice.text(),
    tailSlice.text(),
  ]);

  return `${headText}\n\n${midText}\n\n${tailText}`;
}

async function gzipStringToBase64(text: string): Promise<string | undefined> {
  if (typeof CompressionStream === "undefined") {
    return undefined;
  }

  const encoded = new TextEncoder().encode(text);
  const stream = new Blob([encoded])
    .stream()
    .pipeThrough(new CompressionStream("gzip"));
  const compressedBuffer = await new Response(stream).arrayBuffer();
  const bytes = new Uint8Array(compressedBuffer);

  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

export interface ExtractedZipSkill {
  id: string;
  name: string;
  filename: string;
  relPath: string;
  content: string;
  wordCount: number;
}

export interface PreparedSkillUpload {
  filename: string;
  content: string;
  compressedGzipBase64?: string;
  originalBytes: number;
  finalBytes: number;
  wasCompressed: boolean;
  statusMessage: string;
  extractedSkills?: ExtractedZipSkill[];
}

function rankZipEntry(path: string): number {
  const lower = path.toLowerCase();
  const base = lower.split("/").pop() ?? lower;
  if (base === "skill.md") return 0;
  if (base === "agents.md" || base === "claude.md") return 1;
  if (base.endsWith(".mdc") || base === ".cursorrules" || base === ".windsurfrules") return 2;
  if (base === "readme.md") return 3;
  if (base === "attribution.md" || base === "license.txt") return 8;
  if (/\.(md|markdown|txt)$/i.test(base)) return 4;
  return 6;
}

export function convertZipEntriesToMarkdown(
  zipFilename: string,
  entries: ZipFileEntryInput[]
): { filename: string; markdown: string; entryCount: number } {
  const sorted = [...entries]
    .filter((e) => !/^(attribution\.md|license(\.txt|\.md)?)$/i.test(e.path.split("/").pop() ?? ""))
    .sort((a, b) => rankZipEntry(a.path) - rankZipEntry(b.path));

  const primary = sorted[0] ?? entries[0];
  if (!primary) {
    throw new Error("No readable Markdown or text skill files found inside ZIP archive.");
  }

  const secondary = sorted
    .slice(1)
    .filter((e) => /\.(md|markdown|txt|mdc)$/i.test(e.path))
    .slice(0, 6);

  const combinedParts = [primary.content.trim()];
  for (const extra of secondary) {
    const cleanRel = extra.path.split("/").slice(-2).join("/");
    combinedParts.push(`\n\n## Reference: ${cleanRel}\n\n${extra.content.trim()}`);
  }

  const mdName =
    primary.path.split("/").pop()?.toLowerCase() === "skill.md"
      ? `${zipFilename.replace(/\.zip$/i, "")}-SKILL.md`
      : `${zipFilename.replace(/\.zip$/i, "")}.md`;

  return {
    filename: mdName,
    markdown: combinedParts.join("\n").trim(),
    entryCount: entries.length,
  };
}

function deriveRelevantSkillName(path: string, content: string): string {
  const fmMatch = /^---\r?\n[\s\S]*?\bname:\s*["']?([^"'\r\n]+)["']?/i.exec(content);
  if (fmMatch?.[1]?.trim()) return fmMatch[1].trim();

  const h1Match = /^#\s+(.+)$/m.exec(content);
  if (h1Match?.[1]?.trim()) return h1Match[1].trim().slice(0, 90);

  const parts = path.replace(/\\/g, "/").split("/").filter(Boolean);
  const base = parts[parts.length - 1] ?? "Imported Skill";
  const rawName =
    base.toLowerCase() === "skill.md" && parts.length >= 2
      ? parts[parts.length - 2]
      : base.replace(/\.(md|markdown|txt|mdc)$/i, "");

  return (
    rawName
      .replace(/[-_]+/g, " ")
      .trim()
      .replace(/\b\w/g, (c) => c.toUpperCase()) || "Imported Skill"
  );
}

function splitInlineSubSkills(
  baseRelPath: string,
  markdown: string
): ExtractedZipSkill[] {
  const lines = markdown.split(/\r?\n/);
  const matches: Array<{ title: string; startLine: number }> = [];

  for (let i = 0; i < lines.length; i += 1) {
    const m =
      /^#{2,3}\s+(?:(?:Style|Sub-?Skill|Mode|Look|Preset|Workflow)\s*(?:#?\d+)?\s*[:—-]\s*)?(.+)$/i.exec(
        lines[i].trim()
      );
    const rawLine = lines[i].trim();
    if (
      m &&
      /^#{2,3}\s+(Style|Sub-?Skill|Look|Preset)\b/i.test(rawLine)
    ) {
      const cleanTitle = m[1].trim();
      if (cleanTitle.length >= 3) {
        matches.push({ title: cleanTitle, startLine: i });
      }
    }
  }

  if (matches.length < 2) {
    return [];
  }

  const subSkills: ExtractedZipSkill[] = [];
  for (let idx = 0; idx < matches.length; idx += 1) {
    const start = matches[idx].startLine;
    const end =
      idx + 1 < matches.length ? matches[idx + 1].startLine : lines.length;
    const body = lines.slice(start, end).join("\n").trim();
    const words = body.split(/\s+/).filter(Boolean).length;
    if (words < 12) continue;

    const title = matches[idx].title.slice(0, 80);
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    const wrapped = `---\nname: "${title.replace(/"/g, '\\"')}"\n---\n\n# ${title}\n\n${body}`;

    subSkills.push({
      id: `sub-${idx}-${slug || idx}`,
      name: title,
      filename: `${slug || `subskill-${idx + 1}`}.md`,
      relPath: `${baseRelPath}#${slug || idx + 1}`,
      content: compactMarkdownSkillText(wrapped).text,
      wordCount: words,
    });
  }

  return subSkills;
}

export function extractIndividualSkillsFromZip(
  zipFilename: string,
  entries: ZipFileEntryInput[]
): ExtractedZipSkill[] {
  const mdEntries = entries.filter((e) => {
    const base = (e.path.split("/").pop() ?? "").toLowerCase();
    if (
      /^(attribution\.md|license(\.txt|\.md)?|changelog\.md|contributing\.md|code_of_conduct\.md)$/i.test(
        base
      )
    ) {
      return false;
    }
    return /\.(md|markdown|txt|mdc)$/i.test(base) && e.content.trim().length >= 25;
  });

  if (mdEntries.length === 0) return [];

  const hasDedicatedSkillFiles = mdEntries.some((e) => {
    const base = (e.path.split("/").pop() ?? "").toLowerCase();
    return base === "skill.md" || base === "agents.md" || base === "claude.md";
  });

  const skillCandidates = mdEntries.filter((e) => {
    const lower = e.path.toLowerCase();
    const base = lower.split("/").pop() ?? lower;
    if (hasDedicatedSkillFiles && base === "readme.md" && mdEntries.length > 1) {
      return false;
    }
    return true;
  });

  const extracted: ExtractedZipSkill[] = [];
  const usedNames = new Set<string>();

  for (let idx = 0; idx < skillCandidates.length; idx += 1) {
    const entry = skillCandidates[idx];
    let name = deriveRelevantSkillName(entry.path, entry.content);
    if (usedNames.has(name.toLowerCase())) {
      name = `${name} (${idx + 1})`;
    }
    usedNames.add(name.toLowerCase());

    const base = entry.path.split("/").pop() ?? "SKILL.md";
    const outFile = base.toLowerCase().endsWith(".md")
      ? base
      : `${base.replace(/\.(txt|mdc|markdown)$/i, "")}.md`;
    const words = entry.content.trim().split(/\s+/).filter(Boolean).length;

    extracted.push({
      id: `file-${idx}-${outFile}`,
      name,
      filename: outFile,
      relPath: entry.path,
      content: compactMarkdownSkillText(entry.content).text,
      wordCount: words,
    });

    // Also inspect primary SKILL.md for explicitly structured inline sub-styles/sub-skills
    if (base.toLowerCase() === "skill.md") {
      const inlineSubs = splitInlineSubSkills(entry.path, entry.content);
      for (const sub of inlineSubs) {
        if (!usedNames.has(sub.name.toLowerCase())) {
          usedNames.add(sub.name.toLowerCase());
          extracted.push(sub);
        }
      }
    }
  }

  if (extracted.length === 1 && extracted[0].name === "Imported Skill") {
    extracted[0].name = zipFilename
      .replace(/\.zip$/i, "")
      .replace(/[-_]+/g, " ")
      .trim();
  }

  return extracted;
}

export async function prepareSkillFileForUpload(
  file: File
): Promise<PreparedSkillUpload> {
  const originalBytes = file.size;
  let targetFilename = file.name;
  let rawText = "";
  let convertedFromZip = false;
  let zipEntryCount = 0;
  let extractedSkills: ExtractedZipSkill[] | undefined;

  if (file.name.toLowerCase().endsWith(".zip")) {
    const buf = new Uint8Array(await file.arrayBuffer());
    const entries = await extractZipArchive(buf);
    const converted = convertZipEntriesToMarkdown(file.name, entries);
    targetFilename = converted.filename;
    rawText = converted.markdown;
    convertedFromZip = true;
    zipEntryCount = converted.entryCount;
    const split = extractIndividualSkillsFromZip(file.name, entries);
    if (split.length > 0) {
      extractedSkills = split;
    }
  } else {
    rawText = await readLargeBlobTextSafely(file);
  }

  const { text, wasCompacted } = compactMarkdownSkillText(rawText);

  const needsCompression = originalBytes > 150_000 || wasCompacted;
  let compressedGzipBase64: string | undefined;
  if (needsCompression) {
    try {
      compressedGzipBase64 = await gzipStringToBase64(text);
    } catch {
      compressedGzipBase64 = undefined;
    }
  }

  const finalUtf8Bytes = new TextEncoder().encode(text).byteLength;
  const finalWireBytes = compressedGzipBase64
    ? Math.ceil((compressedGzipBase64.length * 3) / 4)
    : finalUtf8Bytes;

  const extraNote =
    extractedSkills && extractedSkills.length >= 2
      ? ` Found ${extractedSkills.length} separate sub-skills you can import individually.`
      : "";

  const statusMessage = convertedFromZip
    ? `Extracted ${zipEntryCount} file(s) from "${file.name}" and converted to "${targetFilename}" (${formatByteSize(finalWireBytes)}).${extraNote}`
    : needsCompression
      ? `Auto-compressed large file (${formatByteSize(originalBytes)} → ${formatByteSize(finalWireBytes)}) and ready to upload.`
      : `Loaded "${targetFilename}" (${formatByteSize(originalBytes)}).`;

  return {
    filename: targetFilename,
    content: text,
    compressedGzipBase64,
    originalBytes,
    finalBytes: finalWireBytes,
    wasCompressed: needsCompression || convertedFromZip,
    statusMessage,
    extractedSkills,
  };
}
