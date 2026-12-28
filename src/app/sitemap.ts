import type { MetadataRoute } from "next";
import { SKILLWICK_GUIDES } from "@/lib/seo/guides";
import { getSiteUrl } from "@/lib/seo/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${siteUrl}/finder`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${siteUrl}/studio`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${siteUrl}/prompts`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.93,
    },
    {
      url: `${siteUrl}/skills`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.92,
    },
    {
      url: `${siteUrl}/guides`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/pricing`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/docs`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${siteUrl}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${siteUrl}/legal`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.65,
    },
  ];

  const guideRoutes: MetadataRoute.Sitemap = SKILLWICK_GUIDES.map((guide) => ({
    url: `${siteUrl}/guides/${guide.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...coreRoutes, ...guideRoutes];
}
