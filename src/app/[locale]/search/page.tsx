import { notFound } from "next/navigation";
import { SectionHeader } from "@/components/homepage/SectionHeader";
import { SearchClient } from "@/components/news/SearchClient";
import { Container } from "@/components/ui/Container";
import { getCategories, searchArticles } from "@/features/articles/repository";
import { isValidLocale } from "@/features/translations/config";
import { getDictionary } from "@/features/translations/dictionary";
import type { Locale } from "@/types/editorial";

export default async function SearchPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string; category?: string; days?: string; lang?: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);

  const sp = await searchParams;
  const query = sp.q ?? "";
  const category = sp.category ?? "all";
  const daysStr = sp.days ?? "0";
  const langParam = sp.lang === "en" || sp.lang === "np" || sp.lang === "all" ? sp.lang : locale;

  const results = searchArticles({
    query,
    category,
    days: Number(daysStr) || 0,
    locale: langParam,
  });

  return (
    <section className="py-10 sm:py-14">
      <Container size="wide">
        <SectionHeader title={dict.search.title} locale={locale} accent="ink" />
        <SearchClient
          locale={locale}
          dict={dict}
          categories={getCategories()}
          initialQuery={query}
          initialCategory={category}
          initialDays={daysStr}
          initialLang={langParam}
          results={results}
        />
      </Container>
    </section>
  );
}
