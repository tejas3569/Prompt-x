import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo/site";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  const privateDisallow = ["/api/", "/dashboard", "/settings", "/auth/"];
  const publicAllow = [
    "/",
    "/studio",
    "/skills",
    "/prompts",
    "/pricing",
    "/favicon.ico",
    "/icon",
    "/icon.svg",
    "/icon-48.png",
    "/icon-96.png",
    "/icon-144.png",
    "/icon-192.png",
    "/icon-512.png",
    "/apple-icon",
    "/opengraph-image",
    "/manifest.webmanifest",
    "/llms.txt",
    "/llms-full.txt",
  ];

  return {
    rules: [
      {
        userAgent: "*",
        allow: publicAllow,
        disallow: privateDisallow,
      },
      {
        userAgent: [
          "Googlebot",
          "Googlebot-Image",
          "Bingbot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "GPTBot",
          "PerplexityBot",
          "ClaudeBot",
          "Applebot-Extended",
        ],
        allow: publicAllow,
        disallow: privateDisallow,
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
