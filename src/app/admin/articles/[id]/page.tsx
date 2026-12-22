import { notFound } from "next/navigation";
import { ArticleEditorClient } from "@/components/admin/ArticleEditorClient";
import { DEMO_ADMIN_ARTICLES } from "@/features/admin/demo-store";

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const article = DEMO_ADMIN_ARTICLES.find((a) => a.id === id);
  if (!article) notFound();
  return <ArticleEditorClient initialArticle={article} draftKey={article.id} />;
}
