import { notFound } from "next/navigation";
import { Radio } from "lucide-react";
import { ArticleCard } from "@/components/news/ArticleCard";
import { Container } from "@/components/ui/Container";
import { getBreakingArticles, getPublishedArticles } from "@/features/articles/repository";
import { isValidLocale } from "@/features/translations/config";
import { getDictionary } from "@/features/translations/dictionary";
import type { Locale } from "@/types/editorial";

export default async function BreakingNewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);
  const breaking = getBreakingArticles(locale);
  const more = getPublishedArticles(locale).filter((a) => !a.isBreaking).slice(0, 4);

  return (
    <section className="py-10 sm:py-14">
      <Container size="wide">
        <div className="bg-ek-red text-white p-6 sm:p-8 mb-10 flex flex-col gap-2">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-ek-cream">
            <Radio className="h-4 w-4 text-ek-gold" aria-hidden="true" />
            {dict.ticker.label}
          </span>
          <h1
            className={`text-2xl sm:text-4xl font-bold ${
              locale === "np" ? "font-np-display" : "font-editorial"
            }`}
          >
            {locale === "np" ? "ताजा तथा प्रमुख घटनाक्रमहरू" : "Developing Stories & Urgent Dispatches"}
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {breaking.map((art) => (
            <ArticleCard
              key={art.id}
              article={art}
              locale={locale}
              dict={dict.article}
              variant="featured"
              priority
            />
          ))}
        </div>

        <h2
          className={`text-xl font-bold text-ek-ink pb-3 mb-6 border-b border-ek-line-strong ${
            locale === "np" ? "font-np-display" : "font-editorial"
          }`}
        >
          {dict.sections.latestNews}
        </h2>
        <div className="flex flex-col gap-5 max-w-4xl">
          {more.map((art) => (
            <ArticleCard
              key={art.id}
              article={art}
              locale={locale}
              dict={dict.article}
              variant="horizontal"
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
