import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/advertising/AdSlot";
import { SectionHeader } from "@/components/homepage/SectionHeader";
import { TrendingRail } from "@/components/homepage/TrendingRail";
import { VideoShowcase } from "@/components/homepage/VideoShowcase";
import { ArticleCard } from "@/components/news/ArticleCard";
import { NewsletterBox } from "@/components/news/NewsletterBox";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/MotionPrimitives";
import {
  getAdPlacement,
  getArticlesByCategory,
  getBreakingArticles,
  getCategories,
  getFeaturedArticles,
  getMostReadArticles,
  getPublishedArticles,
  getTrendingArticles,
  getVideos,
} from "@/features/articles/repository";
import { isValidLocale } from "@/features/translations/config";
import { getDictionary } from "@/features/translations/dictionary";
import { BreakingTicker } from "@/components/navigation/BreakingTicker";
import type { Locale } from "@/types/editorial";

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);

  const breaking = getBreakingArticles(locale);
  const featured = getFeaturedArticles(locale);
  const latest = getPublishedArticles(locale);
  const trending = getTrendingArticles(locale, 5);
  const mostRead = getMostReadArticles(locale, 5);
  const videos = getVideos();
  const categories = getCategories();

  const heroPrimary = featured[0] ?? latest[0];
  const heroSecondary = featured.slice(1, 3);
  const heroCompactList = latest.slice(0, 5);
  const latestGrid = latest.slice(1, 7);

  const nepalStories = getArticlesByCategory("nepal", locale, 3);
  const worldStories = getArticlesByCategory("world", locale, 3);
  const politicsStories = getArticlesByCategory("politics", locale, 2);
  const businessStories = getArticlesByCategory("business", locale, 3);
  const techStories = getArticlesByCategory("technology", locale, 3);
  const sportsStories = getArticlesByCategory("sports", locale, 3);
  const entertainmentStories = getArticlesByCategory("entertainment", locale, 3);
  const environmentStories = getArticlesByCategory("environment", locale, 2);
  const lifestyleStories = getArticlesByCategory("lifestyle", locale, 2);

  const tickerItems = breaking
    .map((art) => {
      const t = art.translations[locale];
      return t ? { id: art.id, slug: t.slug, headline: t.headline } : null;
    })
    .filter((v): v is { id: string; slug: string; headline: string } => v !== null);

  return (
    <>
      {/* C. Breaking News Ticker */}
      <BreakingTicker locale={locale} items={tickerItems} dict={dict.ticker} />

      {/* Top Responsive Ad Slot */}
      <Container size="wide" className="pt-5">
        <AdSlot
          placement={getAdPlacement("home_leaderboard")}
          locale={locale}
          dict={dict.ads}
          variant="leaderboard"
        />
      </Container>

      {/* D. Hero Editorial Section */}
      <section className="py-8 sm:py-10 border-b border-ek-line">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Primary Hero Story */}
            <div className="lg:col-span-6 xl:col-span-6">
              {heroPrimary && (
                <ArticleCard
                  article={heroPrimary}
                  locale={locale}
                  dict={dict.article}
                  variant="hero"
                  priority
                />
              )}
            </div>

            {/* Secondary Featured Stack */}
            <div className="lg:col-span-3 xl:col-span-3 flex flex-col gap-6 lg:border-x lg:border-ek-line lg:px-6">
              {heroSecondary.map((art) => (
                <ArticleCard
                  key={art.id}
                  article={art}
                  locale={locale}
                  dict={dict.article}
                  variant="featured"
                />
              ))}
            </div>

            {/* Latest Wire Rail */}
            <aside className="lg:col-span-3 xl:col-span-3 bg-ek-white border border-ek-line p-5">
              <SectionHeader
                title={dict.sections.latestNews}
                locale={locale}
                href={`/${locale}/latest`}
                viewAllLabel={dict.sections.viewAll}
                accent="red"
                className="mb-3 pb-2"
              />
              <div>
                {heroCompactList.map((art) => (
                  <ArticleCard
                    key={art.id}
                    article={art}
                    locale={locale}
                    dict={dict.article}
                    variant="compact"
                  />
                ))}
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* E. Latest News Grid + N/O Trending & Most Read Sidebar */}
      <section className="py-10 sm:py-14 bg-ek-white border-b border-ek-line">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <SectionHeader
                title={dict.sections.latestNews}
                locale={locale}
                href={`/${locale}/latest`}
                viewAllLabel={dict.sections.viewAll}
                accent="ink"
              />
              <Reveal>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {latestGrid.map((art) => (
                    <ArticleCard
                      key={art.id}
                      article={art}
                      locale={locale}
                      dict={dict.article}
                      variant="grid"
                    />
                  ))}
                </div>
              </Reveal>
            </div>

            <aside className="lg:col-span-4 flex flex-col gap-6">
              <TrendingRail
                locale={locale}
                trending={trending}
                mostRead={mostRead}
                dict={dict}
              />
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

      {/* F & G. Nepal & World Dual Editorial Band */}
      <section className="py-10 sm:py-14 border-b border-ek-line">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <SectionHeader
                title={dict.sections.nepal}
                locale={locale}
                href={`/${locale}/category/nepal`}
                viewAllLabel={dict.sections.viewAll}
                accent="red"
              />
              <div className="flex flex-col gap-5">
                {nepalStories.map((art) => (
                  <ArticleCard
                    key={art.id}
                    article={art}
                    locale={locale}
                    dict={dict.article}
                    variant="horizontal"
                  />
                ))}
              </div>
            </div>

            <div>
              <SectionHeader
                title={dict.sections.world}
                locale={locale}
                href={`/${locale}/category/world`}
                viewAllLabel={dict.sections.viewAll}
                accent="ink"
              />
              <div className="flex flex-col gap-5">
                {worldStories.map((art) => (
                  <ArticleCard
                    key={art.id}
                    article={art}
                    locale={locale}
                    dict={dict.article}
                    variant="horizontal"
                  />
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* M. Cinematic Video News Showcase */}
      <VideoShowcase locale={locale} videos={videos} dict={dict} />

      {/* H, I, J. Politics, Business & Technology */}
      <section className="py-10 sm:py-14 bg-ek-white border-b border-ek-line">
        <Container size="wide" className="flex flex-col gap-12">
          {/* Business & Economy */}
          <div>
            <SectionHeader
              title={dict.sections.business}
              locale={locale}
              href={`/${locale}/category/business`}
              viewAllLabel={dict.sections.viewAll}
              accent="gold"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[...businessStories, ...techStories.slice(0, Math.max(0, 3 - businessStories.length))].map((art) => (
                <ArticleCard
                  key={`biz-${art.id}`}
                  article={art}
                  locale={locale}
                  dict={dict.article}
                  variant="grid"
                />
              ))}
            </div>
          </div>

          {/* Mid-feed Ad Slot */}
          <AdSlot
            placement={getAdPlacement("home_mid_feed")}
            locale={locale}
            dict={dict.ads}
            variant="banner"
          />

          {/* Politics + Technology */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <SectionHeader
                title={dict.sections.politics}
                locale={locale}
                href={`/${locale}/category/politics`}
                viewAllLabel={dict.sections.viewAll}
                accent="red"
              />
              <div className="flex flex-col gap-5">
                {[...politicsStories, ...nepalStories.slice(0, 1)].map((art) => (
                  <ArticleCard
                    key={`pol-${art.id}`}
                    article={art}
                    locale={locale}
                    dict={dict.article}
                    variant="horizontal"
                  />
                ))}
              </div>
            </div>

            <div>
              <SectionHeader
                title={dict.sections.technology}
                locale={locale}
                href={`/${locale}/category/technology`}
                viewAllLabel={dict.sections.viewAll}
                accent="ink"
              />
              <div className="flex flex-col gap-5">
                {[...techStories, ...worldStories.slice(0, 1)].map((art) => (
                  <ArticleCard
                    key={`tech-${art.id}`}
                    article={art}
                    locale={locale}
                    dict={dict.article}
                    variant="horizontal"
                  />
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* K & L. Sports & Entertainment */}
      <section className="py-10 sm:py-14 border-b border-ek-line">
        <Container size="wide" className="flex flex-col gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <SectionHeader
                title={dict.sections.sports}
                locale={locale}
                href={`/${locale}/category/sports`}
                viewAllLabel={dict.sections.viewAll}
                accent="red"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[...sportsStories, ...environmentStories.slice(0, 1)].slice(0, 2).map((art) => (
                  <ArticleCard
                    key={`spt-${art.id}`}
                    article={art}
                    locale={locale}
                    dict={dict.article}
                    variant="grid"
                  />
                ))}
              </div>
            </div>

            <div>
              <SectionHeader
                title={dict.sections.entertainment}
                locale={locale}
                href={`/${locale}/category/entertainment`}
                viewAllLabel={dict.sections.viewAll}
                accent="gold"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[...entertainmentStories, ...lifestyleStories.slice(0, 1)].slice(0, 2).map((art) => (
                  <ArticleCard
                    key={`ent-${art.id}`}
                    article={art}
                    locale={locale}
                    dict={dict.article}
                    variant="grid"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* All Sections Directory Strip */}
          <div className="pt-6 border-t border-ek-line">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-ek-muted mb-4">
              {dict.sections.exploreCategories}
            </h2>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/${locale}/category/${cat.slug}`}
                  className="px-3.5 py-2 text-xs sm:text-sm font-medium bg-ek-white border border-ek-line hover:border-ek-red hover:text-ek-red transition-colors"
                >
                  {cat.name[locale]}
                </Link>
              ))}
              <Link
                href={`/${locale}/gallery`}
                className="px-3.5 py-2 text-xs sm:text-sm font-medium bg-ek-ink text-ek-cream border border-ek-ink hover:bg-ek-ink/90 transition-colors"
              >
                {dict.sections.photoGallery}
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Q. Newsletter */}
      <NewsletterBox locale={locale} dict={dict.newsletter} />
    </>
  );
}
