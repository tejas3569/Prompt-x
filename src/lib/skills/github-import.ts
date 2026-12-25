import type { ParsedSkillDocument } from "../../types/skill.ts";
import { parseSkillMarkdown } from "./parser.ts";
import type { ExtractedZipSkill } from "./file-compress.ts";

import { getSiteUrl } from "../seo/site.ts";

const TIMEOUT_MS = 10_000;
const getUserAgent = () => `Skillwick-SkillsHub/1.0 (+${getSiteUrl()})`;

interface GitHubRepoInfo {
  full_name?: string;
  description?: string;
  html_url?: string;
  default_branch?: string;
  license?: { spdx_id?: string; name?: string } | null;
  owner?: { login?: string };
  topics?: string[];
}

export interface GitHubImportResult {
  ok: boolean;
  error?: string;
  status?: number;
  rawContent?: string;
  parsed?: ParsedSkillDocument;
  sourceUrl?: string;
  repoUrl?: string;
  author?: string;
  license?: string;
  fetchedFilePath?: string;
  discoveredSkills?: ExtractedZipSkill[];
}

const ALLOWED_GITHUB_HOSTS = new Set([
  "github.com",
  "raw.githubusercontent.com",
  "api.github.com",
]);
const MAX_FETCH_BYTES = 2_000_000;

function isAllowedGitHubUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return (
      parsed.protocol === "https:" &&
      !parsed.username &&
      !parsed.password &&
      !parsed.port &&
      ALLOWED_GITHUB_HOSTS.has(parsed.hostname)
    );
  } catch {
    return false;
  }
}

async function fetchTextSafe(
  url: string,
  accept = "text/plain"
): Promise<{ ok: boolean; status: number; text: string }> {
  if (!isAllowedGitHubUrl(url)) {
    return { ok: false, status: 400, text: "" };
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      headers: {
        Accept: accept,
        "User-Agent": getUserAgent(),
      },
      redirect: "follow",
      signal: controller.signal,
    });
    if (res.url && !isAllowedGitHubUrl(res.url)) {
      return { ok: false, status: 403, text: "" };
    }
    const contentLength = Number.parseInt(res.headers.get("content-length") ?? "0", 10);
    if (Number.isFinite(contentLength) && contentLength > MAX_FETCH_BYTES) {
      return { ok: false, status: 413, text: "" };
    }
    const text = res.ok ? (await res.text()).slice(0, MAX_FETCH_BYTES) : "";
    return { ok: res.ok, status: res.status, text };
  } catch {
    return { ok: false, status: 503, text: "" };
  } finally {
    clearTimeout(timer);
  }
}

export async function importSkillFromGitHubUrl(
  inputUrl: string
): Promise<GitHubImportResult> {
  let parsedUrl: URL;
  try {
    parsedUrl = new URL(inputUrl.trim());
  } catch {
    return { ok: false, status: 400, error: "Invalid URL format." };
  }

  if (
    parsedUrl.protocol !== "https:" ||
    parsedUrl.username ||
    parsedUrl.password ||
    parsedUrl.port
  ) {
    return {
      ok: false,
      status: 400,
      error: "Only standard https://github.com or https://raw.githubusercontent.com URLs are supported.",
    };
  }

  // Raw file import (raw.githubusercontent.com/<owner>/<repo>/<branch>/<path>)
  if (parsedUrl.hostname === "raw.githubusercontent.com") {
    const parts = parsedUrl.pathname.split("/").filter(Boolean);
    if (parts.length < 4) {
      return {
        ok: false,
        status: 400,
        error: "Invalid raw.githubusercontent.com URL path.",
      };
    }
    const [owner, repo] = parts;
    const rawRes = await fetchTextSafe(parsedUrl.toString());
    if (!rawRes.ok || rawRes.text.trim().length < 10) {
      return {
        ok: false,
        status: rawRes.status === 404 ? 404 : 502,
        error: "Could not download raw Markdown content from GitHub.",
      };
    }

    const parsed = parseSkillMarkdown(rawRes.text, { name: repo });
    return {
      ok: true,
      rawContent: rawRes.text,
      parsed,
      sourceUrl: parsedUrl.toString(),
      repoUrl: `https://github.com/${owner}/${repo}`,
      author: owner,
      license: parsed.license,
      fetchedFilePath: parts.slice(3).join("/"),
    };
  }

  if (parsedUrl.hostname !== "github.com") {
    return {
      ok: false,
      status: 400,
      error: "Only public github.com or raw.githubusercontent.com URLs are supported.",
    };
  }

  const segments = parsedUrl.pathname.split("/").filter(Boolean);
  if (segments.length < 2) {
    return {
      ok: false,
      status: 400,
      error: "Provide a full GitHub repository URL like https://github.com/owner/repo.",
    };
  }

  const owner = segments[0];
  const repo = segments[1].replace(/\.git$/i, "");
  const canonicalRepoUrl = `https://github.com/${owner}/${repo}`;

  // Handle direct /blob/<branch>/<path...> or /tree/<branch>/<path...>
  if (segments.length >= 5 && (segments[2] === "blob" || segments[2] === "tree")) {
    const branch = segments[3];
    const relPath = segments.slice(4).join("/");
    const candidatePaths =
      segments[2] === "blob"
        ? [relPath]
        : [`${relPath}/SKILL.md`, `${relPath}/README.md`];

    for (const filePath of candidatePaths) {
      const rawUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${filePath}`;
      const rawRes = await fetchTextSafe(rawUrl);
      if (rawRes.ok && rawRes.text.trim().length >= 10) {
        const parsed = parseSkillMarkdown(rawRes.text, { name: repo });
        return {
          ok: true,
          rawContent: rawRes.text,
          parsed,
          sourceUrl: inputUrl.trim(),
          repoUrl: canonicalRepoUrl,
          author: owner,
          license: parsed.license,
          fetchedFilePath: filePath,
        };
      }
    }
  }

  // Query public GitHub repository metadata for default branch & license
  let defaultBranch = "main";
  let repoDescription = "";
  let repoLicense = "Unspecified";
  let topics: string[] = [];

  const repoMetaRes = await fetchTextSafe(
    `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
    "application/vnd.github+json"
  );

  if (repoMetaRes.status === 403 || repoMetaRes.status === 429) {
    return {
      ok: false,
      status: 429,
      error:
        "GitHub public API rate limit reached. Try pasting the raw.githubusercontent.com file URL or upload SKILL.md directly.",
    };
  }

  if (repoMetaRes.ok && repoMetaRes.text) {
    try {
      const meta = JSON.parse(repoMetaRes.text) as GitHubRepoInfo;
      defaultBranch = meta.default_branch || "main";
      repoDescription = meta.description || "";
      repoLicense = meta.license?.spdx_id || meta.license?.name || "Unspecified";
      topics = Array.isArray(meta.topics) ? meta.topics : [];
    } catch {
      // Fallback to default branch probe below
    }
  }

  const branchesToTry = Array.from(new Set([defaultBranch, "main", "master"]));
  const primarySkillFiles = [
    "SKILL.md",
    ".claude/SKILL.md",
    "skills/SKILL.md",
    "AGENTS.md",
  ];

  for (const branch of branchesToTry) {
    for (const filePath of primarySkillFiles) {
      const rawUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${filePath}`;
      const rawRes = await fetchTextSafe(rawUrl);
      if (rawRes.ok && rawRes.text.trim().length >= 15) {
        const parsed = parseSkillMarkdown(rawRes.text, {
          name: repo,
          description: repoDescription,
          license: repoLicense,
          tags: topics,
        });
        return {
          ok: true,
          rawContent: rawRes.text,
          parsed,
          sourceUrl: canonicalRepoUrl,
          repoUrl: canonicalRepoUrl,
          author: owner,
          license:
            parsed.license !== "Unspecified" ? parsed.license : repoLicense,
          fetchedFilePath: filePath,
        };
      }
    }
  }

  // Probe repository file tree for multi-skill packs (e.g., skills/<name>/SKILL.md)
  for (const branch of branchesToTry) {
    const treeRes = await fetchTextSafe(
      `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/git/trees/${encodeURIComponent(branch)}?recursive=1`,
      "application/vnd.github+json"
    );
    if (!treeRes.ok || !treeRes.text) continue;
    try {
      const treeJson = JSON.parse(treeRes.text) as {
        tree?: Array<{ path?: string; type?: string }>;
      };
      const skillPaths = (treeJson.tree ?? [])
        .filter(
          (entry) =>
            entry.type === "blob" &&
            typeof entry.path === "string" &&
            /(^|\/)SKILL\.md$/i.test(entry.path)
        )
        .map((entry) => entry.path as string)
        .slice(0, 20);

      if (skillPaths.length > 0) {
        const fetchedEntries = await Promise.all(
          skillPaths.map(async (filePath) => {
            const rawUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${filePath}`;
            const rawRes = await fetchTextSafe(rawUrl);
            if (!rawRes.ok || rawRes.text.trim().length < 15) return null;
            const folderParts = filePath.split("/");
            const fallbackSlug =
              folderParts.length >= 2
                ? folderParts[folderParts.length - 2]
                : repo;
            const parsed = parseSkillMarkdown(rawRes.text, {
              name: fallbackSlug,
              description: repoDescription,
              license: repoLicense,
              tags: topics,
            });
            return {
              filePath,
              rawText: rawRes.text,
              parsed,
              wordCount: rawRes.text.trim().split(/\s+/).length,
            };
          })
        );

        const valid = fetchedEntries.filter(
          (item): item is NonNullable<typeof item> => Boolean(item)
        );
        if (valid.length > 0) {
          const primary = valid[0];
          const discoveredSkills: ExtractedZipSkill[] = valid.map((item, idx) => ({
            id: `gh-${idx + 1}`,
            name: item.parsed.name || `Skill ${idx + 1}`,
            filename: item.filePath.split("/").pop() || "SKILL.md",
            relPath: item.filePath,
            content: item.rawText,
            wordCount: item.wordCount,
          }));
          return {
            ok: true,
            rawContent: primary.rawText,
            parsed: primary.parsed,
            sourceUrl: canonicalRepoUrl,
            repoUrl: canonicalRepoUrl,
            author: owner,
            license:
              primary.parsed.license !== "Unspecified"
                ? primary.parsed.license
                : repoLicense,
            fetchedFilePath: primary.filePath,
            discoveredSkills,
          };
        }
      }
    } catch {
      // Fallback to README probe below
    }
  }

  for (const branch of branchesToTry) {
    const rawUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/README.md`;
    const rawRes = await fetchTextSafe(rawUrl);
    if (rawRes.ok && rawRes.text.trim().length >= 15) {
      const parsed = parseSkillMarkdown(rawRes.text, {
        name: repo,
        description: repoDescription,
        license: repoLicense,
        tags: topics,
      });
      return {
        ok: true,
        rawContent: rawRes.text,
        parsed,
        sourceUrl: canonicalRepoUrl,
        repoUrl: canonicalRepoUrl,
        author: owner,
        license:
          parsed.license !== "Unspecified" ? parsed.license : repoLicense,
        fetchedFilePath: "README.md",
      };
    }
  }

  return {
    ok: false,
    status: 404,
    error:
      "No readable SKILL.md, AGENTS.md, or README.md was found in that public GitHub repository. If it uses a nested path, paste the exact GitHub file URL instead.",
  };
}
