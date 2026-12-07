import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    const legacyGuideSlugs = [
      ["promptx-for-chatgpt", "skillwick-for-chatgpt"],
      ["promptx-for-gemini", "skillwick-for-gemini"],
      ["promptx-for-claude", "skillwick-for-claude"],
      ["promptx-for-deepseek", "skillwick-for-deepseek"],
      ["promptx-for-copilot", "skillwick-for-copilot"],
      ["promptx-developer-prompts", "skillwick-developer-prompts"],
      ["promptx-business-prompts", "skillwick-business-prompts"],
      ["promptx-academic-prompts", "skillwick-academic-prompts"],
      ["promptx-creative-prompts", "skillwick-creative-prompts"],
    ];

    return [
      ...legacyGuideSlugs.map(([oldSlug, newSlug]) => ({
        source: `/prompts/${oldSlug}`,
        destination: `/guides/${newSlug}`,
        statusCode: 301 as const,
      })),
      {
        source: "/prompts",
        destination: "/guides",
        statusCode: 301 as const,
      },
      {
        source: "/prompts/:path*",
        destination: "/guides/:path*",
        statusCode: 301 as const,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
