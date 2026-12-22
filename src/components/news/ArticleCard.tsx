import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { getAuthorById, getCategoryBySlug } from "@/features/articles/repository";
import type { UiDictionary } from "@/features/translations/dictionary";
import { cn, formatNepalDateTime, formatReadingTime } from "@/lib/utils";
import type { Article, Locale } from "@/types/editorial";

interface ArticleCardProps {
  article: Article;
  locale: Locale;
  dict: UiDictionary["article"];
  variant?: "hero" | "featured" | "grid" | "horizontal" | "compact" | "ranked";
  rank?: number;
  priority?: boolean;
  className?: string;
}

export function ArticleCard({
  article,
  locale,
  dict,
  variant = "grid",
  rank,
  priority = false,
  className,
}: ArticleCardProps) {
  const translation = article.translations[locale];
  if (!translation) return null;

  const category = getCategoryBySlug(article.categorySlug);
  const author = getAuthorById(article.authorId);
  const href = `/${locale}/news/${translation.slug}`;
  const published = article.publishedAt
    ? formatNepalDateTime(article.publishedAt, locale)
    : "";
  const readTime = formatReadingTime(translation.readingTimeMinutes, locale);
  const isNp = locale === "np";

  if (variant === "ranked") {
    return (
      <Link
        href={href}
        className={cn(
          "group flex items-start gap-4 py-3.5 border-b border-ek-line last:border-b-0",
          className,
        )}
      >
        <span className="font-editorial text-2xl sm:text-3xl font-bold text-ek-red/75 leading-none tabular-nums w-8 shrink-0">
          {String(rank ?? 1).padStart(2, "0")}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ek-red">
              {category?.name[locale]}
            </span>
            {article.isSampleContent && (
              <span className="text-[10px] text-ek-muted uppercase tracking-wider">
                · {locale === "np" ? "नमूना" : "Sample"}
              </span>
            )}
          </div>
          <h3
            className={cn(
              "text-sm sm:text-[15px] font-bold text-ek-ink leading-snug group-hover:text-ek-red transition-colors",
              isNp ? "font-np-display" : "font-editorial",
            )}
          >
            {translation.headline}
          </h3>
          <p className="mt-1 text-[11px] text-ek-muted">{readTime}</p>
        </div>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link
        href={href}
        className={cn(
          "group block py-3.5 border-b border-ek-line last:border-b-0",
          className,
        )}
      >
        <div className="flex items-center gap-2 mb-1">
          {article.isBreaking ? (
            <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-ek-red">
              {dict.breakingBadge}
            </span>
          ) : (
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ek-muted">
              {category?.name[locale]}
            </span>
          )}
          <span className="text-[10px] text-ek-muted/70">· {published}</span>
        </div>
        <h3
          className={cn(
            "text-[15px] font-bold text-ek-ink leading-snug group-hover:text-ek-red transition-colors",
            isNp ? "font-np-display" : "font-editorial",
          )}
        >
          {translation.headline}
        </h3>
      </Link>
    );
  }

  if (variant === "horizontal") {
    return (
      <article className={cn("group border-b border-ek-line pb-5 last:border-b-0", className)}>
        <Link href={href} className="grid grid-cols-12 gap-4 items-start">
          <div className="col-span-5 sm:col-span-4 relative aspect-[16/10] bg-ek-surface-warm overflow-hidden">
            {article.featuredImage && (
              <Image
                src={article.featuredImage.url}
                alt={article.featuredImage.altText[locale]}
                fill
                sizes="(max-width: 640px) 40vw, 240px"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            )}
          </div>
          <div className="col-span-7 sm:col-span-8 min-w-0 flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ek-red">
                {category?.name[locale]}
              </span>
              {article.isSponsored && (
                <Badge variant="sponsored">{dict.sponsoredBadge}</Badge>
              )}
              {article.isSampleContent && (
                <span className="text-[10px] uppercase tracking-wider text-ek-muted border border-ek-line px-1.5 py-0.5">
                  {locale === "np" ? "नमूना" : "Sample"}
                </span>
              )}
            </div>
            <h3
              className={cn(
                "text-base sm:text-lg font-bold text-ek-ink leading-snug group-hover:text-ek-red transition-colors",
                isNp ? "font-np-display" : "font-editorial",
              )}
            >
              {translation.headline}
            </h3>
            <p className="hidden sm:block text-sm text-ek-muted line-clamp-2 leading-relaxed">
              {translation.summary}
            </p>
            <div className="flex items-center gap-2 text-[11px] text-ek-muted pt-0.5">
              {published && <span>{published}</span>}
              <span>· {readTime}</span>
            </div>
          </div>
        </Link>
      </article>
    );
  }

  if (variant === "hero") {
    return (
      <article className={cn("group flex flex-col", className)}>
        <Link href={href} className="block">
          <div className="relative aspect-[16/10] w-full bg-ek-ink overflow-hidden">
            {article.featuredImage && (
              <Image
                src={article.featuredImage.url}
                alt={article.featuredImage.altText[locale]}
                fill
                priority={priority}
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
              />
            )}
            <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
              {article.isBreaking && <Badge variant="breaking">{dict.breakingBadge}</Badge>}
              {article.isSampleContent && (
                <Badge variant="sample" className="bg-ek-white/92 backdrop-blur-xs">
                  {dict.sampleBadge}
                </Badge>
              )}
            </div>
          </div>

          <div className="pt-5 flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-ek-red">
                {category?.name[locale]}
              </span>
              {article.isSponsored && <Badge variant="sponsored">{dict.sponsoredBadge}</Badge>}
            </div>

            <h1
              className={cn(
                "text-2xl sm:text-3xl lg:text-[2.35rem] font-bold text-ek-ink leading-[1.15] group-hover:text-ek-red transition-colors",
                isNp ? "font-np-display leading-[1.3]" : "font-editorial",
              )}
            >
              {translation.headline}
            </h1>

            <p className="text-sm sm:text-base text-ek-muted leading-relaxed max-w-2xl">
              {translation.summary}
            </p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ek-muted pt-1 border-t border-ek-line">
              {author && (
                <span className="font-semibold text-ek-ink">
                  {author.name[locale]}
                </span>
              )}
              {published && <span>{published}</span>}
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {readTime}
              </span>
            </div>
          </div>
        </Link>
      </article>
    );
  }

  // Default: "grid" or "featured"
  return (
    <article
      className={cn(
        "group flex flex-col h-full bg-ek-white border border-ek-line hover:border-ek-ink/30 transition-colors",
        className,
      )}
    >
      <Link href={href} className="flex flex-col h-full">
        <div className="relative aspect-[16/10] w-full bg-ek-surface-warm overflow-hidden">
          {article.featuredImage && (
            <Image
              src={article.featuredImage.url}
              alt={article.featuredImage.altText[locale]}
              fill
              priority={priority}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          )}
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
            {article.isBreaking && <Badge variant="breaking">{dict.breakingBadge}</Badge>}
            {article.isSponsored && <Badge variant="sponsored">{dict.sponsoredBadge}</Badge>}
          </div>
        </div>

        <div className="p-4 sm:p-5 flex-1 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.09em] text-ek-red">
              {category?.name[locale]}
            </span>
            {article.isSampleContent && (
              <span className="text-[10px] font-medium uppercase tracking-wider text-ek-muted border border-dashed border-ek-line-strong px-1.5 py-0.5">
                {locale === "np" ? "नमूना" : "Sample"}
              </span>
            )}
          </div>

          <h3
            className={cn(
              "font-bold text-ek-ink leading-snug group-hover:text-ek-red transition-colors",
              variant === "featured" ? "text-lg sm:text-xl" : "text-base sm:text-[17px]",
              isNp ? "font-np-display leading-[1.35]" : "font-editorial",
            )}
          >
            {translation.headline}
          </h3>

          <p className="text-xs sm:text-sm text-ek-muted line-clamp-2 leading-relaxed">
            {translation.summary}
          </p>

          <div className="mt-auto pt-3 border-t border-ek-line flex flex-wrap items-center justify-between gap-2 text-[11px] text-ek-muted">
            <span className="truncate font-medium text-ek-text/80">
              {author?.name[locale] ?? ""}
            </span>
            <span className="whitespace-nowrap">
              {published} · {readTime}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
