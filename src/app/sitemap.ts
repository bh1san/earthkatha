import type { MetadataRoute } from "next";
import { getCategories, getPublishedArticles, getVideos } from "@/features/articles/repository";
import { INFO_NAV, SUPPORTED_LOCALES } from "@/features/translations/config";
import { publicEnv } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = publicEnv.siteUrl.replace(/\/$/, "");
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of SUPPORTED_LOCALES) {
    entries.push({
      url: `${baseUrl}/${locale}`,
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 1,
    });

    for (const staticPath of ["/latest", "/breaking", "/videos", "/gallery", "/search"]) {
      entries.push({
        url: `${baseUrl}/${locale}${staticPath}`,
        lastModified: new Date(),
        changeFrequency: "hourly",
        priority: 0.8,
      });
    }

    for (const info of INFO_NAV) {
      entries.push({
        url: `${baseUrl}/${locale}${info.href}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.5,
      });
    }

    for (const cat of getCategories()) {
      entries.push({
        url: `${baseUrl}/${locale}/category/${cat.slug}`,
        lastModified: new Date(),
        changeFrequency: "hourly",
        priority: 0.85,
      });
    }

    for (const art of getPublishedArticles(locale)) {
      const t = art.translations[locale];
      if (!t) continue;
      entries.push({
        url: `${baseUrl}/${locale}/news/${t.slug}`,
        lastModified: new Date(art.updatedAt),
        changeFrequency: "daily",
        priority: 0.9,
      });
    }

    for (const vid of getVideos()) {
      entries.push({
        url: `${baseUrl}/${locale}/videos/${vid.slug}`,
        lastModified: new Date(vid.publishedAt),
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  }

  return entries;
}
