import type { MetadataRoute } from "next";
import { PUBLISHED_INSIGHTS } from "@/content/insights";
import { NAV_ITEMS, getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date("2026-12-11T00:00:00.000Z");

  const staticRoutes: MetadataRoute.Sitemap = NAV_ITEMS.map((item) => ({
    url: item.href === "/" ? siteUrl : `${siteUrl}${item.href}`,
    lastModified,
    changeFrequency: item.href === "/insights" ? "weekly" : "monthly",
    priority: item.href === "/" ? 1.0 : 0.8,
  }));

  const articleRoutes: MetadataRoute.Sitemap = PUBLISHED_INSIGHTS.map((article) => ({
    url: `${siteUrl}/insights/${article.slug}`,
    lastModified: new Date(article.publishedAt),
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...articleRoutes];
}
