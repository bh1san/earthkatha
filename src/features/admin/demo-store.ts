import type {
  AdPlacement,
  Article,
  SponsoredCampaign,
  UserRole,
} from "@/types/editorial";
import { SAMPLE_AD_PLACEMENTS, SAMPLE_ARTICLES } from "@/features/articles/sample-data";

export interface AdminUserRecord {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: "active" | "invited" | "suspended";
  lastActiveAt: string;
  isSample: boolean;
}

export interface ActivityLogEntry {
  id: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  targetType: "article" | "media" | "ad" | "user" | "settings" | "newsletter";
  targetLabel: string;
  timestamp: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  locale: "en" | "np";
  status: "subscribed" | "unsubscribed";
  subscribedAt: string;
}

export const DEMO_ADMIN_ARTICLES: Article[] = [
  ...SAMPLE_ARTICLES,
  {
    id: "art-draft-1",
    categorySlug: "business",
    tagSlugs: ["hydropower", "exports", "sample"],
    authorId: "auth-3",
    status: "draft",
    isBreaking: false,
    isFeatured: false,
    isSponsored: false,
    isSampleContent: true,
    featuredImage: SAMPLE_ARTICLES[2]?.featuredImage,
    updatedAt: "2026-12-22T10:20:00Z",
    viewCount: 0,
    translations: {
      en: {
        locale: "en",
        slug: "draft-energy-export-tariff-review",
        headline: "Draft: Clean Energy Export Tariff Models Under Review",
        summary: "Working draft illustrating the Drafts queue inside EarthKatha CMS.",
        readingTimeMinutes: 3,
        updatedAt: "2026-12-22T10:20:00Z",
        bodyHtml: "<p>Working draft content ready for reporter edits.</p>",
      },
    },
  },
  {
    id: "art-pending-1",
    categorySlug: "world",
    tagSlugs: ["diplomacy", "sample"],
    authorId: "auth-2",
    status: "pending_review",
    isBreaking: false,
    isFeatured: false,
    isSponsored: false,
    isSampleContent: true,
    featuredImage: SAMPLE_ARTICLES[1]?.featuredImage,
    updatedAt: "2026-12-22T09:40:00Z",
    viewCount: 0,
    translations: {
      en: {
        locale: "en",
        slug: "pending-regional-aviation-agreement",
        headline: "Pending Review: Regional Aviation Safety Accord Takes Shape",
        summary: "Submitted by correspondent for senior editor review and fact-checking.",
        readingTimeMinutes: 4,
        updatedAt: "2026-12-22T09:40:00Z",
        bodyHtml: "<p>Awaiting final editor sign-off and Nepali edition pairing.</p>",
      },
      np: {
        locale: "np",
        slug: "pending-regional-aviation-agreement",
        headline: "समीक्षामा: क्षेत्रीय उड्डयन सुरक्षा सहकार्यबारे नयाँ सहमति",
        summary: "वरिष्ठ सम्पादकको समीक्षाका लागि पठाइएको नमूना लेख।",
        readingTimeMinutes: 4,
        updatedAt: "2026-12-22T09:40:00Z",
        bodyHtml: "<p>सम्पादकीय प्रमाणीकरणको प्रतीक्षामा।</p>",
      },
    },
  },
  {
    id: "art-sched-1",
    categorySlug: "environment",
    tagSlugs: ["himalaya", "feature", "sample"],
    authorId: "auth-2",
    status: "scheduled",
    isBreaking: false,
    isFeatured: true,
    isSponsored: false,
    isSampleContent: true,
    featuredImage: SAMPLE_ARTICLES[7]?.featuredImage,
    scheduledAt: "2026-12-24T01:15:00Z",
    updatedAt: "2026-12-22T08:00:00Z",
    viewCount: 0,
    translations: {
      en: {
        locale: "en",
        slug: "scheduled-winter-snowpack-report",
        headline: "Scheduled: Winter Snowpack Monitoring Brief for High Basins",
        summary: "Demonstrates automated scheduling queue inside the CMS.",
        readingTimeMinutes: 5,
        updatedAt: "2026-12-22T08:00:00Z",
        bodyHtml: "<p>Queued for morning publication (NST).</p>",
      },
    },
  },
];

export const DEMO_USERS: AdminUserRecord[] = [
  {
    id: "usr-1",
    name: "Admin Preview Account",
    email: "admin@earthkatha.com",
    role: "super_admin",
    status: "active",
    lastActiveAt: "2026-12-22T15:30:00Z",
    isSample: true,
  },
  {
    id: "usr-2",
    name: "Ananya Shrestha (Sample)",
    email: "editor@earthkatha.com",
    role: "editor",
    status: "active",
    lastActiveAt: "2026-12-22T14:12:00Z",
    isSample: true,
  },
  {
    id: "usr-3",
    name: "Rohan Adhikari (Sample)",
    email: "rohan@earthkatha.com",
    role: "reporter",
    status: "active",
    lastActiveAt: "2026-12-22T11:45:00Z",
    isSample: true,
  },
  {
    id: "usr-4",
    name: "Meera Gurung (Sample)",
    email: "meera@earthkatha.com",
    role: "reporter",
    status: "invited",
    lastActiveAt: "2026-12-21T09:00:00Z",
    isSample: true,
  },
];

export const DEMO_SPONSORED_CAMPAIGNS: SponsoredCampaign[] = [
  {
    id: "camp-1",
    advertiserName: "Himalayan Artisan Cooperative (Demo)",
    campaignName: "Craft Heritage Showcase",
    articleId: "art-13",
    destinationUrl: "https://earthkatha.com/en/advertise",
    startsAt: "2026-12-15",
    endsAt: "2027-01-15",
    clickCount: 342,
    status: "active",
  },
  {
    id: "camp-2",
    advertiserName: "Clean Energy Forum (Demo)",
    campaignName: "Kathmandu Summit Banner",
    destinationUrl: "https://earthkatha.com/en/advertise",
    startsAt: "2027-01-05",
    endsAt: "2027-02-05",
    clickCount: 0,
    status: "scheduled",
  },
];

export const DEMO_ACTIVITY_LOGS: ActivityLogEntry[] = [
  {
    id: "log-1",
    actorName: "Ananya Shrestha (Sample)",
    actorRole: "editor",
    action: "Approved & published bilingual edition",
    targetType: "article",
    targetLabel: "Regional Connectivity Blueprint",
    timestamp: "2026-12-22T09:15:00Z",
  },
  {
    id: "log-2",
    actorName: "Rohan Adhikari (Sample)",
    actorRole: "reporter",
    action: "Submitted story for review",
    targetType: "article",
    targetLabel: "Regional Aviation Safety Accord",
    timestamp: "2026-12-22T09:40:00Z",
  },
  {
    id: "log-3",
    actorName: "Admin Preview Account",
    actorRole: "super_admin",
    action: "Updated responsive ad placement settings",
    targetType: "ad",
    targetLabel: "Homepage Leaderboard (Responsive)",
    timestamp: "2026-12-22T08:50:00Z",
  },
  {
    id: "log-4",
    actorName: "Meera Gurung (Sample)",
    actorRole: "reporter",
    action: "Uploaded editorial image metadata",
    targetType: "media",
    targetLabel: "business-economy.jpg",
    timestamp: "2026-12-22T04:45:00Z",
  },
  {
    id: "log-5",
    actorName: "Admin Preview Account",
    actorRole: "super_admin",
    action: "Reviewed brand typography & SEO defaults",
    targetType: "settings",
    targetLabel: "Global Site Configuration",
    timestamp: "2026-12-21T16:10:00Z",
  },
];

export const DEMO_SUBSCRIBERS: NewsletterSubscriber[] = [
  { id: "sub-1", email: "reader1@example.com", locale: "en", status: "subscribed", subscribedAt: "2026-12-20" },
  { id: "sub-2", email: "pathak@example.com", locale: "np", status: "subscribed", subscribedAt: "2026-12-21" },
  { id: "sub-3", email: "diaspora@example.com", locale: "en", status: "subscribed", subscribedAt: "2026-12-22" },
  { id: "sub-4", email: "former@example.com", locale: "en", status: "unsubscribed", subscribedAt: "2026-12-10" },
];

export const INITIAL_AD_PLACEMENTS: AdPlacement[] = SAMPLE_AD_PLACEMENTS;

export function getAllDemoTags(): { slug: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const art of DEMO_ADMIN_ARTICLES) {
    for (const tag of art.tagSlugs) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([slug, count]) => ({ slug, count }))
    .sort((a, b) => b.count - a.count);
}

export function getAdminStats() {
  const total = DEMO_ADMIN_ARTICLES.length;
  const published = DEMO_ADMIN_ARTICLES.filter((a) => a.status === "published").length;
  const drafts = DEMO_ADMIN_ARTICLES.filter((a) => a.status === "draft").length;
  const pending = DEMO_ADMIN_ARTICLES.filter((a) => a.status === "pending_review").length;
  const scheduled = DEMO_ADMIN_ARTICLES.filter((a) => a.status === "scheduled").length;
  const breaking = DEMO_ADMIN_ARTICLES.filter((a) => a.isBreaking).length;
  const featured = DEMO_ADMIN_ARTICLES.filter((a) => a.isFeatured).length;
  const totalViews = DEMO_ADMIN_ARTICLES.reduce((sum, a) => sum + a.viewCount, 0);

  return { total, published, drafts, pending, scheduled, breaking, featured, totalViews };
}
