export type Locale = "en" | "np";

export type ArticleStatus =
  | "draft"
  | "pending_review"
  | "scheduled"
  | "published"
  | "archived";

export type UserRole = "super_admin" | "editor" | "reporter";

export interface LocalizedText {
  en: string;
  np: string;
}

export interface Category {
  id: string;
  slug: string;
  name: LocalizedText;
  description: LocalizedText;
  displayOrder: number;
  featuredInNav: boolean;
}

export interface Author {
  id: string;
  slug: string;
  name: LocalizedText;
  roleTitle: LocalizedText;
  bio: LocalizedText;
  avatarUrl?: string;
  email?: string;
  socialLinks?: {
    x?: string;
    linkedin?: string;
  };
}

export interface MediaAsset {
  id: string;
  url: string;
  storageKey: string;
  mimeType: string;
  width?: number;
  height?: number;
  altText: LocalizedText;
  caption?: LocalizedText;
  credit?: string;
  createdAt: string;
}

export interface ArticleTranslation {
  locale: Locale;
  slug: string;
  headline: string;
  subheadline?: string;
  summary: string;
  bodyHtml: string;
  seoTitle?: string;
  seoDescription?: string;
  readingTimeMinutes: number;
  updatedAt: string;
}

export interface ArticleCorrection {
  id: string;
  note: LocalizedText;
  correctedAt: string;
}

export interface Article {
  id: string;
  categorySlug: string;
  tagSlugs: string[];
  authorId: string;
  editorId?: string;
  status: ArticleStatus;
  isBreaking: boolean;
  isFeatured: boolean;
  isSponsored: boolean;
  isSampleContent: boolean;
  featuredImage?: MediaAsset;
  videoUrl?: string;
  publishedAt?: string;
  updatedAt: string;
  scheduledAt?: string;
  viewCount: number;
  sourceReference?: string;
  corrections?: ArticleCorrection[];
  translations: Partial<Record<Locale, ArticleTranslation>>;
}

export interface VideoItem {
  id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  categorySlug: string;
  youtubeId?: string;
  directVideoUrl?: string;
  thumbnailUrl: string;
  durationSeconds: number;
  publishedAt: string;
  isFeatured: boolean;
  isSampleContent: boolean;
  viewCount: number;
}

export interface AdPlacement {
  id: string;
  slotKey:
    | "home_leaderboard"
    | "home_mid_feed"
    | "category_top"
    | "article_sidebar"
    | "article_inline"
    | "mobile_sticky";
  label: string;
  enabled: boolean;
  provider: "adsense" | "direct" | "house";
  unitId?: string;
  dimensions: string;
}

export interface SponsoredCampaign {
  id: string;
  advertiserName: string;
  campaignName: string;
  articleId?: string;
  bannerUrl?: string;
  destinationUrl: string;
  startsAt: string;
  endsAt: string;
  clickCount: number;
  status: "active" | "paused" | "scheduled" | "ended";
}
