import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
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
    ];
  },
  async headers() {
    return [
      {
        source: "/video/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
          { key: "Accept-Ranges", value: "bytes" },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' data: https://fonts.gstatic.com",
              "img-src 'self' data: blob: https:",
              "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://api.github.com https://raw.githubusercontent.com",
              "worker-src 'self' blob:",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "object-src 'none'",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
