import { DashboardCharts } from "@/components/admin/DashboardCharts";
import { DEMO_ADMIN_ARTICLES, getAdminStats } from "@/features/admin/demo-store";
import { getCategories } from "@/features/articles/repository";

export default function AdminAnalyticsPage() {
  const stats = getAdminStats();
  const categories = getCategories();

  const categoryMetrics = categories
    .map((cat) => ({
      name: cat.name.en.split(" ")[0] ?? cat.slug,
      views: DEMO_ADMIN_ARTICLES.filter((a) => a.categorySlug === cat.slug).reduce((s, a) => s + a.viewCount, 0),
      articles: DEMO_ADMIN_ARTICLES.filter((a) => a.categorySlug === cat.slug).length,
    }))
    .filter((c) => c.views > 0)
    .sort((a, b) => b.views - a.views);

  const statusBreakdown = [
    { name: "Published", value: stats.published },
    { name: "Drafts", value: stats.drafts },
    { name: "Pending", value: stats.pending },
    { name: "Scheduled", value: stats.scheduled },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-ek-gold/20 border-l-4 border-ek-gold px-4 py-3 text-xs text-ek-ink">
        <strong>Honest Preview Notice:</strong> Metrics shown below are computed from the illustrative sample dataset, not live production traffic. Real view tracking &amp; GA4 connect in Phases 4 &amp; 6.
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-ek-red">Insights</p>
        <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-ek-ink mt-1">
          Readership &amp; Publishing Analytics
        </h1>
      </div>
      <DashboardCharts categoryMetrics={categoryMetrics} statusBreakdown={statusBreakdown} />
    </div>
  );
}
