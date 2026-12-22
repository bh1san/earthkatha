"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  FilePlus2,
  Pencil,
  Radio,
  Search,
  Star,
  Trash2,
} from "lucide-react";
import { useAdminUi } from "@/components/admin/ToastProvider";
import { getCategoryBySlug } from "@/features/articles/repository";
import { formatNepalDateTime } from "@/lib/utils";
import type { Article, ArticleStatus } from "@/types/editorial";

const STATUS_BADGE: Record<ArticleStatus, string> = {
  published: "bg-emerald-50 text-emerald-800 border-emerald-200",
  draft: "bg-slate-100 text-slate-700 border-slate-300",
  pending_review: "bg-amber-50 text-amber-800 border-amber-300",
  scheduled: "bg-sky-50 text-sky-800 border-sky-200",
  archived: "bg-zinc-100 text-zinc-600 border-zinc-200",
};

export function ArticlesTableClient({ initialArticles }: { initialArticles: Article[] }) {
  const sp = useSearchParams();
  const { notify, confirm } = useAdminUi();
  const [articles, setArticles] = useState(initialArticles);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>(sp.get("status") ?? "all");
  const flagFilter = sp.get("filter");

  const activeStatus = sp.get("status") ?? statusFilter;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return articles.filter((art) => {
      if (activeStatus !== "all" && art.status !== activeStatus) return false;
      if (flagFilter === "breaking" && !art.isBreaking) return false;
      if (flagFilter === "featured" && !art.isFeatured) return false;
      if (!q) return true;
      const hay = [
        art.translations.en?.headline ?? "",
        art.translations.np?.headline ?? "",
        art.categorySlug,
        ...art.tagSlugs,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [articles, search, activeStatus, flagFilter]);

  const handleDelete = (art: Article) => {
    confirm({
      title: "Delete Article (Demo Preview)?",
      description: `Remove "${art.translations.en?.headline ?? art.translations.np?.headline}" from the local preview table?`,
      confirmLabel: "Delete",
      destructive: true,
      onConfirm: () => {
        setArticles((prev) => prev.filter((item) => item.id !== art.id));
        notify("Article removed from preview list.", "info");
      },
    });
  };

  const title = flagFilter === "breaking"
    ? "Breaking News Queue"
    : flagFilter === "featured"
      ? "Featured Stories"
      : activeStatus !== "all"
        ? `${activeStatus.replace("_", " ")} Articles`
        : "All Articles";

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-ek-red">Editorial</p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-ek-ink mt-1 capitalize">
            {title}
          </h1>
        </div>
        <Link
          href="/admin/articles/new"
          className="inline-flex items-center gap-2 bg-ek-red text-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider hover:bg-[#9c3b2c] self-start"
        >
          <FilePlus2 className="h-4 w-4" />
          New Article
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-ek-white border border-ek-line p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-ek-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by headline, category, or tag…"
            className="w-full pl-9 pr-3 py-2 text-sm border border-ek-line-strong focus:outline-none focus:border-ek-red"
          />
        </div>
        <select
          value={activeStatus}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 text-sm border border-ek-line-strong bg-ek-white"
        >
          <option value="all">All Statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="pending_review">Pending Review</option>
          <option value="scheduled">Scheduled</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-ek-white border border-ek-line overflow-x-auto">
        <table className="w-full text-sm min-w-[720px]">
          <thead>
            <tr className="border-b border-ek-line bg-[#FAF9F7] text-left text-[11px] uppercase tracking-wider text-ek-muted">
              <th className="py-3 px-4">Headline</th>
              <th className="py-3 px-3">Section</th>
              <th className="py-3 px-3">Status</th>
              <th className="py-3 px-3">Languages</th>
              <th className="py-3 px-3">Updated</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ek-line">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-10 text-center text-sm text-ek-muted">
                  No articles match your current filter.
                </td>
              </tr>
            ) : (
              filtered.map((art) => {
                const cat = getCategoryBySlug(art.categorySlug);
                return (
                  <tr key={art.id} className="hover:bg-ek-cream/35">
                    <td className="py-3 px-4 max-w-md">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        {art.isBreaking && <Radio className="h-3.5 w-3.5 text-ek-red shrink-0" />}
                        {art.isFeatured && <Star className="h-3.5 w-3.5 text-ek-gold fill-ek-gold shrink-0" />}
                        <Link
                          href={`/admin/articles/${art.id}`}
                          className="font-semibold text-ek-ink hover:text-ek-red line-clamp-1"
                        >
                          {art.translations.en?.headline ?? art.translations.np?.headline}
                        </Link>
                      </div>
                      {art.translations.np?.headline && (
                        <p className="text-xs text-ek-muted line-clamp-1">
                          {art.translations.np.headline}
                        </p>
                      )}
                    </td>
                    <td className="py-3 px-3 text-xs text-ek-muted whitespace-nowrap">
                      {cat?.name.en}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <span
                        className={`inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider border ${STATUS_BADGE[art.status]}`}
                      >
                        {art.status.replace("_", " ")}
                      </span>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap text-[10px] font-bold">
                      {art.translations.en && (
                        <span className="px-1.5 py-0.5 bg-ek-ink/10 text-ek-ink mr-1">EN</span>
                      )}
                      {art.translations.np && (
                        <span className="px-1.5 py-0.5 bg-ek-gold/30 text-ek-ink">NP</span>
                      )}
                    </td>
                    <td className="py-3 px-3 text-xs text-ek-muted whitespace-nowrap">
                      {formatNepalDateTime(art.updatedAt, "en")}
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          href={`/admin/articles/${art.id}`}
                          aria-label="Edit article"
                          className="p-1.5 border border-ek-line hover:border-ek-ink text-ek-ink"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(art)}
                          aria-label="Delete article"
                          className="p-1.5 border border-ek-line hover:border-ek-red hover:text-ek-red text-ek-muted cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
