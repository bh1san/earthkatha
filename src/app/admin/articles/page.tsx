import { Suspense } from "react";
import { ArticlesTableClient } from "@/components/admin/ArticlesTableClient";
import { DEMO_ADMIN_ARTICLES } from "@/features/admin/demo-store";

export default function AdminArticlesPage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-ek-muted">Loading articles…</div>}>
      <ArticlesTableClient initialArticles={DEMO_ADMIN_ARTICLES} />
    </Suspense>
  );
}
