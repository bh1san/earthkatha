"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { ArticleCard } from "@/components/news/ArticleCard";
import { Button } from "@/components/ui/Button";
import type { UiDictionary } from "@/features/translations/dictionary";
import type { Article, Category, Locale } from "@/types/editorial";

interface SearchClientProps {
  locale: Locale;
  dict: UiDictionary;
  categories: Category[];
  initialQuery: string;
  initialCategory: string;
  initialDays: string;
  initialLang: string;
  results: Article[];
}

const SUGGESTIONS: Record<Locale, string[]> = {
  en: ["Nepal", "Climate", "AI", "Cricket", "Economy", "Tea"],
  np: ["नेपाल", "जलवायु", "एआई", "क्रिकेट", "अर्थतन्त्र", "चिया"],
};

export function SearchClient({
  locale,
  dict,
  categories,
  initialQuery,
  initialCategory,
  initialDays,
  initialLang,
  results,
}: SearchClientProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [days, setDays] = useState(initialDays);
  const [lang, setLang] = useState(initialLang);

  const applySearch = (overrides?: {
    q?: string;
    category?: string;
    days?: string;
    lang?: string;
  }) => {
    const params = new URLSearchParams();
    const qVal = (overrides?.q ?? query).trim();
    const cVal = overrides?.category ?? category;
    const dVal = overrides?.days ?? days;
    const lVal = overrides?.lang ?? lang;

    if (qVal) params.set("q", qVal);
    if (cVal && cVal !== "all") params.set("category", cVal);
    if (dVal && dVal !== "0") params.set("days", dVal);
    if (lVal && lVal !== locale) params.set("lang", lVal);

    const qs = params.toString();
    router.push(qs ? `/${locale}/search?${qs}` : `/${locale}/search`);
  };

  return (
    <div className="flex flex-col gap-8">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          applySearch();
        }}
        className="bg-ek-white border border-ek-line p-5 sm:p-6 flex flex-col gap-4"
      >
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-ek-muted absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={dict.search.placeholder}
              className="w-full pl-10 pr-4 py-3 text-sm bg-ek-cream/50 border border-ek-line-strong text-ek-ink focus:outline-none focus:border-ek-red"
            />
          </div>
          <Button type="submit" variant="primary" size="md">
            {dict.search.submit}
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              applySearch({ category: e.target.value });
            }}
            aria-label={dict.search.allCategories}
            className="px-3 py-2 text-xs sm:text-sm bg-ek-white border border-ek-line-strong text-ek-ink"
          >
            <option value="all">{dict.search.allCategories}</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.slug}>
                {cat.name[locale]}
              </option>
            ))}
          </select>

          <select
            value={lang}
            onChange={(e) => {
              setLang(e.target.value);
              applySearch({ lang: e.target.value });
            }}
            aria-label={dict.search.allLanguages}
            className="px-3 py-2 text-xs sm:text-sm bg-ek-white border border-ek-line-strong text-ek-ink"
          >
            <option value={locale}>{locale === "en" ? "English" : "नेपाली"}</option>
            <option value="all">{dict.search.allLanguages}</option>
            <option value={locale === "en" ? "np" : "en"}>
              {locale === "en" ? "नेपाली" : "English"}
            </option>
          </select>

          <select
            value={days}
            onChange={(e) => {
              setDays(e.target.value);
              applySearch({ days: e.target.value });
            }}
            aria-label={dict.search.allDates}
            className="px-3 py-2 text-xs sm:text-sm bg-ek-white border border-ek-line-strong text-ek-ink"
          >
            <option value="0">{dict.search.allDates}</option>
            <option value="1">{dict.search.last24h}</option>
            <option value="7">{dict.search.last7d}</option>
            <option value="30">{dict.search.last30d}</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-ek-muted">
            {dict.search.suggestions}:
          </span>
          {SUGGESTIONS[locale].map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => {
                setQuery(term);
                applySearch({ q: term });
              }}
              className="px-2.5 py-1 text-xs border border-ek-line bg-ek-cream hover:border-ek-red hover:text-ek-red transition-colors cursor-pointer"
            >
              {term}
            </button>
          ))}
        </div>
      </form>

      <div className="flex items-center justify-between border-b border-ek-line pb-3">
        <p className="text-sm text-ek-muted">
          {initialQuery ? (
            <>
              {dict.search.resultsFor}{" "}
              <strong className="text-ek-ink">&ldquo;{initialQuery}&rdquo;</strong> —{" "}
            </>
          ) : null}
          <strong className="text-ek-ink">{results.length}</strong> {dict.search.matchesFound}
        </p>
      </div>

      {results.length === 0 ? (
        <div className="bg-ek-white border border-ek-line p-10 text-center flex flex-col items-center gap-2">
          <Search className="h-8 w-8 text-ek-muted/60" />
          <h2 className="text-lg font-bold text-ek-ink">{dict.search.noResultsTitle}</h2>
          <p className="text-sm text-ek-muted max-w-md">{dict.search.noResultsBody}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((article) => {
            const cardLocale: Locale = article.translations[locale]
              ? locale
              : article.translations.en
                ? "en"
                : "np";
            return (
              <ArticleCard
                key={article.id}
                article={article}
                locale={cardLocale}
                dict={dict.article}
                variant="grid"
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
