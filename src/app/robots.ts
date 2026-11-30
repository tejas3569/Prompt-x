import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo/site";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  const privateDisallow = ["/api/", "/dashboard", "/settings", "/auth/"];

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/studio", "/pricing", "/llms.txt", "/llms-full.txt"],
        disallow: privateDisallow,
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "GPTBot",
          "PerplexityBot",
          "ClaudeBot",
          "Applebot-Extended",
        ],
        allow: ["/", "/studio", "/pricing", "/llms.txt", "/llms-full.txt"],
        disallow: privateDisallow,
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
