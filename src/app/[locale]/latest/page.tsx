import { notFound } from "next/navigation";
import { SectionHeader } from "@/components/homepage/SectionHeader";
import { ArticleCard } from "@/components/news/ArticleCard";
import { NewsletterBox } from "@/components/news/NewsletterBox";
import { Container } from "@/components/ui/Container";
import { getPublishedArticles } from "@/features/articles/repository";
import { isValidLocale } from "@/features/translations/config";
import { getDictionary } from "@/features/translations/dictionary";
import type { Locale } from "@/types/editorial";

export default async function LatestNewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);
  const articles = getPublishedArticles(locale);

  return (
    <>
      <section className="py-10 sm:py-14">
        <Container size="wide">
          <SectionHeader
            title={dict.sections.latestNews}
            locale={locale}
            accent="ink"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, idx) => (
              <ArticleCard
                key={article.id}
                article={article}
                locale={locale}
                dict={dict.article}
                variant="grid"
                priority={idx < 3}
              />
            ))}
          </div>
        </Container>
      </section>
      <NewsletterBox locale={locale} dict={dict.newsletter} />
    </>
  );
}
