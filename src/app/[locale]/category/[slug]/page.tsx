import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/advertising/AdSlot";
import { ArticleCard } from "@/components/news/ArticleCard";
import { NewsletterBox } from "@/components/news/NewsletterBox";
import { Container } from "@/components/ui/Container";
import {
  getAdPlacement,
  getArticlesByCategory,
  getCategories,
  getCategoryBySlug,
  getMostReadArticles,
} from "@/features/articles/repository";
import { isValidLocale } from "@/features/translations/config";
import { getDictionary } from "@/features/translations/dictionary";
import type { Locale } from "@/types/editorial";

export function generateStaticParams() {
  return getCategories().flatMap((cat) => [
    { locale: "en", slug: cat.slug },
    { locale: "np", slug: cat.slug },
  ]);
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isValidLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);

  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const stories = getArticlesByCategory(slug, locale);
  const lead = stories[0];
  const rest = stories.slice(1);
  const mostRead = getMostReadArticles(locale, 5);
  const allCategories = getCategories();

  return (
    <>
      <section className="bg-ek-white border-b border-ek-line py-10 sm:py-12">
        <Container size="wide">
          <div className="flex flex-col gap-2 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-ek-red">
              EarthKatha · {dict.utility.editionLabel}
            </span>
            <h1
              className={`text-3xl sm:text-4xl font-bold text-ek-ink ${
                locale === "np" ? "font-np-display" : "font-editorial"
              }`}
            >
              {category.name[locale]}
            </h1>
            <p className="text-sm sm:text-base text-ek-muted leading-relaxed">
              {category.description[locale]}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t border-ek-line">
            {allCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/${locale}/category/${cat.slug}`}
                className={`px-3 py-1.5 text-xs font-semibold border transition-colors ${
                  cat.slug === slug
                    ? "bg-ek-ink text-ek-cream border-ek-ink"
                    : "bg-ek-cream text-ek-ink border-ek-line hover:border-ek-red hover:text-ek-red"
                }`}
              >
                {cat.name[locale]}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-10 sm:py-12">
        <Container size="wide">
          <AdSlot
            placement={getAdPlacement("category_top")}
            locale={locale}
            dict={dict.ads}
            variant="leaderboard"
            className="mb-8"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 flex flex-col gap-8">
              {stories.length === 0 ? (
                <div className="bg-ek-white border border-ek-line p-10 text-center">
                  <p className="text-sm text-ek-muted">
                    {locale === "np"
                      ? "यस विधामा हाल नमूना समाचार उपलब्ध छैन।"
                      : "No sample stories published in this edition yet."}
                  </p>
                </div>
              ) : (
                <>
                  {lead && (
                    <ArticleCard
                      article={lead}
                      locale={locale}
                      dict={dict.article}
                      variant="hero"
                      priority
                    />
                  )}

                  {rest.length > 0 && (
                    <div className="flex flex-col gap-5 pt-4 border-t border-ek-line">
                      {rest.map((art) => (
                        <ArticleCard
                          key={art.id}
                          article={art}
                          locale={locale}
                          dict={dict.article}
                          variant="horizontal"
                        />
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>

            <aside className="lg:col-span-4 flex flex-col gap-6">
              <div className="bg-ek-white border border-ek-line p-5">
                <h2
                  className={`text-lg font-bold text-ek-ink pb-3 mb-2 border-b border-ek-line-strong ${
                    locale === "np" ? "font-np-display" : "font-editorial"
                  }`}
                >
                  {dict.sections.mostRead}
                </h2>
                {mostRead.map((art, i) => (
                  <ArticleCard
                    key={art.id}
                    article={art}
                    locale={locale}
                    dict={dict.article}
                    variant="ranked"
                    rank={i + 1}
                  />
                ))}
              </div>
              <AdSlot
                placement={getAdPlacement("article_sidebar")}
                locale={locale}
                dict={dict.ads}
                variant="sidebar"
              />
            </aside>
          </div>
        </Container>
      </section>

      <NewsletterBox locale={locale} dict={dict.newsletter} />
    </>
  );
}
