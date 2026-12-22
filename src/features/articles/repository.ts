import type {
  AdPlacement,
  Article,
  Author,
  Category,
  Locale,
  MediaAsset,
  VideoItem,
} from "@/types/editorial";
import {
  SAMPLE_AD_PLACEMENTS,
  SAMPLE_ARTICLES,
  SAMPLE_AUTHORS,
  SAMPLE_CATEGORIES,
  SAMPLE_GALLERY,
  SAMPLE_VIDEOS,
} from "./sample-data";

/**
 * Unified article/content repository.
 * Currently backed by the clearly labeled sample dataset for the Phase 2
 * Vercel demo. In Phase 4, these exact functions will read from Supabase
 * PostgreSQL when `isSupabaseConfigured()` is true.
 */

export function getCategories(): Category[] {
  return [...SAMPLE_CATEGORIES].sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return SAMPLE_CATEGORIES.find((cat) => cat.slug === slug);
}

export function getAuthorById(id: string): Author | undefined {
  return SAMPLE_AUTHORS.find((author) => author.id === id);
}

export function getAllAuthors(): Author[] {
  return [...SAMPLE_AUTHORS];
}

export function getPublishedArticles(locale?: Locale): Article[] {
  return SAMPLE_ARTICLES.filter(
    (art) =>
      art.status === "published" &&
      (locale ? Boolean(art.translations[locale]) : true),
  ).sort(
    (a, b) =>
      new Date(b.publishedAt ?? b.updatedAt).getTime() -
      new Date(a.publishedAt ?? a.updatedAt).getTime(),
  );
}

export function getBreakingArticles(locale: Locale): Article[] {
  return getPublishedArticles(locale).filter((art) => art.isBreaking);
}

export function getFeaturedArticles(locale: Locale): Article[] {
  return getPublishedArticles(locale).filter((art) => art.isFeatured);
}

export function getArticlesByCategory(
  categorySlug: string,
  locale: Locale,
  limit?: number,
): Article[] {
  const list = getPublishedArticles(locale).filter(
    (art) => art.categorySlug === categorySlug,
  );
  return typeof limit === "number" ? list.slice(0, limit) : list;
}

export function getArticleBySlug(slug: string): Article | undefined {
  return SAMPLE_ARTICLES.find(
    (art) =>
      art.status === "published" &&
      (art.translations.en?.slug === slug || art.translations.np?.slug === slug),
  );
}

export function getRelatedArticles(
  article: Article,
  locale: Locale,
  limit = 4,
): Article[] {
  const candidates = getPublishedArticles(locale).filter(
    (item) => item.id !== article.id,
  );
  const sameCategory = candidates.filter(
    (item) => item.categorySlug === article.categorySlug,
  );
  const others = candidates.filter(
    (item) => item.categorySlug !== article.categorySlug,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getAdjacentArticles(article: Article, locale: Locale) {
  const list = getPublishedArticles(locale);
  const index = list.findIndex((item) => item.id === article.id);
  return {
    previous: index > 0 ? list[index - 1] : undefined,
    next: index >= 0 && index < list.length - 1 ? list[index + 1] : undefined,
  };
}

export function getMostReadArticles(locale: Locale, limit = 5): Article[] {
  return getPublishedArticles(locale)
    .sort((a, b) => b.viewCount - a.viewCount)
    .slice(0, limit);
}

export function getTrendingArticles(locale: Locale, limit = 5): Article[] {
  return getPublishedArticles(locale)
    .sort((a, b) => {
      const scoreA = a.viewCount * (a.isBreaking ? 1.35 : a.isFeatured ? 1.2 : 1);
      const scoreB = b.viewCount * (b.isBreaking ? 1.35 : b.isFeatured ? 1.2 : 1);
      return scoreB - scoreA;
    })
    .slice(0, limit);
}

export function searchArticles(params: {
  query?: string;
  category?: string;
  locale?: Locale | "all";
  days?: number;
}): Article[] {
  const q = (params.query ?? "").trim().toLowerCase();
  const targetLocale = params.locale ?? "all";
  const now = Date.now();

  return getPublishedArticles().filter((article) => {
    if (params.category && params.category !== "all" && article.categorySlug !== params.category) {
      return false;
    }

    if (params.days && params.days > 0) {
      const publishedMs = new Date(article.publishedAt ?? article.updatedAt).getTime();
      if (now - publishedMs > params.days * 24 * 60 * 60 * 1000) {
        return false;
      }
    }

    const translationsToCheck =
      targetLocale === "all"
        ? [article.translations.en, article.translations.np].filter(Boolean)
        : [article.translations[targetLocale]].filter(Boolean);

    if (translationsToCheck.length === 0) return false;
    if (!q) return true;

    const category = getCategoryBySlug(article.categorySlug);
    const haystack = [
      category?.name.en ?? "",
      category?.name.np ?? "",
      ...article.tagSlugs,
      ...translationsToCheck.flatMap((t) => [
        t?.headline ?? "",
        t?.subheadline ?? "",
        t?.summary ?? "",
        t?.bodyHtml.replace(/<[^>]+>/g, " ") ?? "",
      ]),
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(q);
  });
}

export function getVideos(): VideoItem[] {
  return [...SAMPLE_VIDEOS].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export function getVideoBySlug(slug: string): VideoItem | undefined {
  return SAMPLE_VIDEOS.find((v) => v.slug === slug);
}

export function getGalleryItems(): MediaAsset[] {
  return [...SAMPLE_GALLERY];
}

export function getAdPlacement(slotKey: AdPlacement["slotKey"]): AdPlacement | undefined {
  return SAMPLE_AD_PLACEMENTS.find((ad) => ad.slotKey === slotKey && ad.enabled);
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${String(secs).padStart(2, "0")}`;
}
