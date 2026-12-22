import Link from "next/link";
import {
  Activity,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Eye,
  FileEdit,
  FilePlus2,
  FileText,
} from "lucide-react";
import { DashboardCharts } from "@/components/admin/DashboardCharts";
import {
  DEMO_ACTIVITY_LOGS,
  DEMO_ADMIN_ARTICLES,
  getAdminStats,
} from "@/features/admin/demo-store";
import { getCategories, getCategoryBySlug } from "@/features/articles/repository";
import { formatNepalDateTime } from "@/lib/utils";

export default function AdminDashboardPage() {
  const stats = getAdminStats();
  const categories = getCategories();

  const categoryMetrics = categories
    .map((cat) => {
      const catArticles = DEMO_ADMIN_ARTICLES.filter((a) => a.categorySlug === cat.slug);
      return {
        name: cat.name.en.split(" ")[0] ?? cat.slug,
        views: catArticles.reduce((s, a) => s + a.viewCount, 0),
        articles: catArticles.length,
      };
    })
    .filter((c) => c.views > 0)
    .sort((a, b) => b.views - a.views)
    .slice(0, 7);

  const statusBreakdown = [
    { name: "Published", value: stats.published },
    { name: "Drafts", value: stats.drafts },
    { name: "Pending", value: stats.pending },
    { name: "Scheduled", value: stats.scheduled },
  ];

  const mostRead = [...DEMO_ADMIN_ARTICLES]
    .filter((a) => a.status === "published")
    .sort((a, b) => b.viewCount - a.viewCount)
    .slice(0, 5);

  const statCards = [
    { label: "Total Articles", value: stats.total, icon: FileText, href: "/admin/articles", tone: "text-ek-ink" },
    { label: "Published", value: stats.published, icon: CheckCircle2, href: "/admin/articles?status=published", tone: "text-ek-ink" },
    { label: "Drafts", value: stats.drafts, icon: FileEdit, href: "/admin/articles?status=draft", tone: "text-ek-muted" },
    { label: "Pending Review", value: stats.pending, icon: ClipboardList, href: "/admin/articles?status=pending_review", tone: "text-ek-red" },
    { label: "Scheduled", value: stats.scheduled, icon: CalendarClock, href: "/admin/articles?status=scheduled", tone: "text-ek-ink" },
    { label: "Sample Views", value: stats.totalViews.toLocaleString(), icon: Eye, href: "/admin/analytics", tone: "text-ek-ink" },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-ek-red">
            Newsroom Overview
          </p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-ek-ink mt-1">
            Editorial Dashboard
          </h1>
        </div>
        <Link
          href="/admin/articles/new"
          className="inline-flex items-center gap-2 bg-ek-ink text-ek-cream px-4 py-2.5 text-xs font-semibold uppercase tracking-wider hover:bg-ek-ink/90 self-start"
        >
          <FilePlus2 className="h-4 w-4 text-ek-gold" />
          Create Bilingual Article
        </Link>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="bg-ek-white border border-ek-line p-4 hover:border-ek-ink/40 transition-colors flex flex-col gap-2"
            >
              <div className="flex items-center justify-between text-ek-muted">
                <span className="text-[11px] font-semibold uppercase tracking-wider">
                  {card.label}
                </span>
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              </div>
              <span className={`font-editorial text-2xl sm:text-3xl font-bold tabular-nums ${card.tone}`}>
                {card.value}
              </span>
            </Link>
          );
        })}
      </div>

      {/* Charts */}
      <DashboardCharts categoryMetrics={categoryMetrics} statusBreakdown={statusBreakdown} />

      {/* Bottom Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Most-Read Stories */}
        <div className="lg:col-span-7 bg-ek-white border border-ek-line">
          <div className="px-5 py-4 border-b border-ek-line flex items-center justify-between">
            <h2 className="text-sm font-bold text-ek-ink uppercase tracking-wider">
              Most-Read Articles (Sample)
            </h2>
            <Link href="/admin/articles" className="text-xs font-semibold text-ek-red hover:underline">
              Manage all →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-ek-line text-left text-[11px] uppercase tracking-wider text-ek-muted bg-[#FAF9F7]">
                  <th className="py-2.5 px-5">Headline</th>
                  <th className="py-2.5 px-3">Section</th>
                  <th className="py-2.5 px-3">Edition</th>
                  <th className="py-2.5 px-5 text-right">Views</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ek-line">
                {mostRead.map((art) => {
                  const cat = getCategoryBySlug(art.categorySlug);
                  return (
                    <tr key={art.id} className="hover:bg-ek-cream/40">
                      <td className="py-3 px-5 font-medium text-ek-ink">
                        <Link href={`/admin/articles/${art.id}`} className="hover:text-ek-red line-clamp-1">
                          {art.translations.en?.headline ?? art.translations.np?.headline}
                        </Link>
                      </td>
                      <td className="py-3 px-3 text-xs text-ek-muted whitespace-nowrap">
                        {cat?.name.en}
                      </td>
                      <td className="py-3 px-3 text-[11px] font-semibold whitespace-nowrap">
                        {art.translations.en && <span className="px-1.5 py-0.5 bg-ek-ink/10 text-ek-ink mr-1">EN</span>}
                        {art.translations.np && <span className="px-1.5 py-0.5 bg-ek-gold/30 text-ek-ink">NP</span>}
                      </td>
                      <td className="py-3 px-5 text-right font-mono text-xs font-semibold text-ek-ink tabular-nums">
                        {art.viewCount.toLocaleString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Activity Logs */}
        <div className="lg:col-span-5 bg-ek-white border border-ek-line flex flex-col">
          <div className="px-5 py-4 border-b border-ek-line flex items-center justify-between">
            <h2 className="text-sm font-bold text-ek-ink uppercase tracking-wider inline-flex items-center gap-2">
              <Activity className="h-4 w-4 text-ek-red" />
              Recent Activity
            </h2>
            <Link href="/admin/logs" className="text-xs font-semibold text-ek-red hover:underline">
              Full log →
            </Link>
          </div>
          <ul className="divide-y divide-ek-line">
            {DEMO_ACTIVITY_LOGS.map((log) => (
              <li key={log.id} className="px-5 py-3.5 text-xs">
                <p className="text-ek-ink">
                  <strong className="font-semibold">{log.actorName}</strong>{" "}
                  <span className="text-ek-muted">{log.action}:</span>{" "}
                  <span className="font-medium text-ek-ink">{log.targetLabel}</span>
                </p>
                <p className="text-[11px] text-ek-muted mt-1">
                  {log.actorRole.replace("_", " ")} · {formatNepalDateTime(log.timestamp, "en")}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
