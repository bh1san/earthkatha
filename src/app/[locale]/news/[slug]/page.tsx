import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Globe,
  RefreshCw,
} from "lucide-react";
import { AdSlot } from "@/components/advertising/AdSlot";
import { ArticleCard } from "@/components/news/ArticleCard";
import { NewsletterBox } from "@/components/news/NewsletterBox";
import { ShareBar } from "@/components/news/ShareBar";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import {
  getAdjacentArticles,
  getAdPlacement,
  getArticleBySlug,
  getAuthorById,
  getCategoryBySlug,
  getMostReadArticles,
  getPublishedArticles,
  getRelatedArticles,
} from "@/features/articles/repository";
import { isValidLocale } from "@/features/translations/config";
import { getDictionary } from "@/features/translations/dictionary";
import { formatNepalDateTime, formatReadingTime } from "@/lib/utils";
import type { Locale } from "@/types/editorial";

export function generateStaticParams() {
  const articles = getPublishedArticles();
  const params: { locale: string; slug: string }[] = [];
  for (const art of articles) {
    if (art.translations.en) {
      params.push({ locale: "en", slug: art.translations.en.slug });
      // Also generate /np route so switching to a missing translation renders the honest fallback
      params.push({ locale: "np", slug: art.translations.en.slug });
    }
    if (art.translations.np && art.translations.np.slug !== art.translations.en?.slug) {
      params.push({ locale: "np", slug: art.translations.np.slug });
      params.push({ locale: "en", slug: art.translations.np.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const article = getArticleBySlug(slug);
  if (!article) return {};

  const translation = article.translations[locale] ?? article.translations.en ?? article.translations.np;
  if (!translation) return {};

  return {
    title: translation.seoTitle ?? translation.headline,
    description: translation.seoDescription ?? translation.summary,
    alternates: {
      canonical: `/${locale}/news/${translation.slug}`,
      languages: {
        ...(article.translations.en
          ? { en: `/en/news/${article.translations.en.slug}` }
          : {}),
        ...(article.translations.np
          ? { ne: `/np/news/${article.translations.np.slug}` }
          : {}),
      },
    },
    openGraph: {
      type: "article",
      title: translation.headline,
      description: translation.summary,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      images: article.featuredImage ? [{ url: article.featuredImage.url }] : [],
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isValidLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);

  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const exactTranslation = article.translations[locale];
  const fallbackLocale: Locale = locale === "en" ? "np" : "en";
  const translation = exactTranslation ?? article.translations[fallbackLocale];
  if (!translation) notFound();

  const isMissingTranslation = !exactTranslation;
  const effectiveLocale: Locale = exactTranslation ? locale : fallbackLocale;
  const category = getCategoryBySlug(article.categorySlug);
  const author = getAuthorById(article.authorId);
  const related = getRelatedArticles(article, locale, 3);
  const { previous, next } = getAdjacentArticles(article, locale);
  const mostRead = getMostReadArticles(locale, 5);
  const otherLangTranslation = article.translations[fallbackLocale];

  return (
    <>
      <article className="py-8 sm:py-12">
        <Container size="wide">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-ek-muted mb-6"
          >
            <Link href={`/${locale}`} className="hover:text-ek-ink">
              {locale === "np" ? "गृहपृष्ठ" : "Home"}
            </Link>
            <span>/</span>
            {category && (
              <Link
                href={`/${locale}/category/${category.slug}`}
                className="font-semibold text-ek-red hover:underline underline-offset-4"
              >
                {category.name[locale]}
              </Link>
            )}
          </nav>

          {/* Missing Translation Honest Fallback Banner */}
          {isMissingTranslation && (
            <div className="mb-8 bg-ek-gold/20 border-l-4 border-ek-gold p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-ek-ink shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-ek-ink">
                    {dict.article.translationMissingTitle}
                  </p>
                  <p className="text-xs sm:text-sm text-ek-text/80 mt-0.5">
                    {dict.article.translationMissingBody}
                  </p>
                </div>
              </div>
              <Link
                href={`/${fallbackLocale}/news/${translation.slug}`}
                className="inline-flex items-center gap-1.5 bg-ek-ink text-ek-cream px-4 py-2 text-xs font-semibold shrink-0 whitespace-nowrap"
              >
                <Globe className="h-3.5 w-3.5" />
                {dict.article.viewOriginal} ({fallbackLocale.toUpperCase()})
              </Link>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Main Reading Column */}
            <div className="lg:col-span-8 min-w-0">
              <header className="flex flex-col gap-4 mb-6">
                <div className="flex flex-wrap items-center gap-2">
                  {article.isBreaking && (
                    <Badge variant="breaking">{dict.article.breakingBadge}</Badge>
                  )}
                  {category && (
                    <Badge variant="category">{category.name[locale]}</Badge>
                  )}
                  {article.isSponsored && (
                    <Badge variant="sponsored">{dict.article.sponsoredBadge}</Badge>
                  )}
                  {article.isSampleContent && (
                    <Badge variant="sample">{dict.article.sampleBadge}</Badge>
                  )}
                </div>

                <h1
                  data-locale={effectiveLocale}
                  className={`text-2xl sm:text-4xl lg:text-[2.65rem] font-bold text-ek-ink leading-[1.15] ${
                    effectiveLocale === "np" ? "font-np-display leading-[1.3]" : "font-editorial"
                  }`}
                >
                  {translation.headline}
                </h1>

                {translation.subheadline && (
                  <p
                    data-locale={effectiveLocale}
                    className="text-base sm:text-xl text-ek-muted leading-relaxed"
                  >
                    {translation.subheadline}
                  </p>
                )}

                {/* Meta & Author Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-ek-line text-xs text-ek-muted">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-ek-ink text-ek-cream flex items-center justify-center font-editorial font-bold text-sm shrink-0">
                      {(author?.name[locale] ?? "EK").slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-semibold text-ek-ink">
                        {author?.name[locale] ?? "EarthKatha Desk"}
                      </p>
                      <p className="text-[11px] text-ek-muted">
                        {author?.roleTitle[locale]}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    {article.publishedAt && (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {dict.article.published}: {formatNepalDateTime(article.publishedAt, locale)}
                      </span>
                    )}
                    {article.updatedAt && article.updatedAt !== article.publishedAt && (
                      <span className="inline-flex items-center gap-1 text-ek-ink font-medium">
                        <RefreshCw className="h-3 w-3" aria-hidden="true" />
                        {dict.article.updated}: {formatNepalDateTime(article.updatedAt, locale)}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {formatReadingTime(translation.readingTimeMinutes, locale)}
                    </span>
                  </div>
                </div>

                {/* Counterpart Language Direct Link */}
                {otherLangTranslation && !isMissingTranslation && (
                  <Link
                    href={`/${fallbackLocale}/news/${otherLangTranslation.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-ek-red hover:underline underline-offset-4 self-start"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    {locale === "en"
                      ? "यो समाचार नेपालीमा पढ्नुहोस् →"
                      : "Read this story in English →"}
                  </Link>
                )}

                <ShareBar title={translation.headline} dict={dict.article} />
              </header>

              {/* Featured Image + Caption + Credit */}
              {article.featuredImage && (
                <figure className="mb-8">
                  <div className="relative aspect-[16/10] w-full bg-ek-surface-warm overflow-hidden border border-ek-line">
                    <Image
                      src={article.featuredImage.url}
                      alt={article.featuredImage.altText[locale]}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-ek-muted border-b border-ek-line pb-2.5">
                    <span>{article.featuredImage.caption?.[locale]}</span>
                    {article.featuredImage.credit && (
                      <span className="uppercase tracking-wider text-[10px]">
                        {article.featuredImage.credit}
                      </span>
                    )}
                  </figcaption>
                </figure>
              )}

              {/* Article Body */}
              <div
                data-locale={effectiveLocale}
                className="editorial-prose ek-article-body text-ek-text"
                dangerouslySetInnerHTML={{ __html: translation.bodyHtml }}
              />

              {/* Corrections / Update Notes */}
              {article.corrections && article.corrections.length > 0 && (
                <div className="mt-10 bg-ek-surface-warm border-l-4 border-ek-ink p-5">
                  <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-ek-ink mb-2">
                    {dict.article.correctionTitle}
                  </h2>
                  {article.corrections.map((cor) => (
                    <p key={cor.id} className="text-sm text-ek-text/90">
                      {cor.note[locale]}{" "}
                      <span className="text-xs text-ek-muted">
                        ({formatNepalDateTime(cor.correctedAt, locale)})
                      </span>
                    </p>
                  ))}
                </div>
              )}

              {article.sourceReference && (
                <p className="mt-6 text-xs text-ek-muted italic">
                  {dict.article.sourceLabel}: {article.sourceReference}
                </p>
              )}

              {/* Topics / Tags */}
              <div className="mt-8 pt-6 border-t border-ek-line flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-ek-muted mr-1">
                  {dict.article.tags}:
                </span>
                {article.tagSlugs.map((tag) => (
                  <Link
                    key={tag}
                    href={`/${locale}/search?q=${encodeURIComponent(tag)}`}
                    className="px-2.5 py-1 text-xs bg-ek-white border border-ek-line hover:border-ek-red hover:text-ek-red transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>

              {/* Previous / Next Navigation */}
              <nav
                aria-label="Adjacent stories"
                className="mt-10 pt-6 border-t border-ek-line-strong grid grid-cols-1 sm:grid-cols-2 gap-6"
              >
                <div>
                  {previous?.translations[locale] && (
                    <Link
                      href={`/${locale}/news/${previous.translations[locale]!.slug}`}
                      className="group flex flex-col gap-1"
                    >
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-ek-muted">
                        <ArrowLeft className="h-3.5 w-3.5" />
                        {dict.article.previous}
                      </span>
                      <span className="text-sm font-bold text-ek-ink group-hover:text-ek-red transition-colors">
                        {previous.translations[locale]!.headline}
                      </span>
                    </Link>
                  )}
                </div>
                <div className="sm:text-right">
                  {next?.translations[locale] && (
                    <Link
                      href={`/${locale}/news/${next.translations[locale]!.slug}`}
                      className="group inline-flex flex-col gap-1 sm:items-end"
                    >
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-ek-muted">
                        {dict.article.next}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-sm font-bold text-ek-ink group-hover:text-ek-red transition-colors">
                        {next.translations[locale]!.headline}
                      </span>
                    </Link>
                  )}
                </div>
              </nav>
            </div>

            {/* Desktop Sidebar */}
            <aside className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-28">
              <AdSlot
                placement={getAdPlacement("article_sidebar")}
                locale={locale}
                dict={dict.ads}
                variant="sidebar"
              />

              <div className="bg-ek-white border border-ek-line p-5">
                <h2
                  className={`text-lg font-bold text-ek-ink pb-3 mb-2 border-b border-ek-line-strong ${
                    locale === "np" ? "font-np-display" : "font-editorial"
                  }`}
                >
                  {dict.sections.mostRead}
                </h2>
                {mostRead.map((item, idx) => (
                  <ArticleCard
                    key={item.id}
                    article={item}
                    locale={locale}
                    dict={dict.article}
                    variant="ranked"
                    rank={idx + 1}
                  />
                ))}
              </div>
            </aside>
          </div>

          {/* Related Stories */}
          {related.length > 0 && (
            <section className="mt-14 pt-10 border-t border-ek-line-strong">
              <h2
                className={`text-2xl font-bold text-ek-ink mb-6 ${
                  locale === "np" ? "font-np-display" : "font-editorial"
                }`}
              >
                {dict.article.related}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((item) => (
                  <ArticleCard
                    key={item.id}
                    article={item}
                    locale={locale}
                    dict={dict.article}
                    variant="grid"
                  />
                ))}
              </div>
            </section>
          )}
        </Container>
      </article>

      <NewsletterBox locale={locale} dict={dict.newsletter} />
    </>
  );
}
