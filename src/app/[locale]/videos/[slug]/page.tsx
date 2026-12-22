import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Play } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import {
  formatDuration,
  getCategoryBySlug,
  getVideoBySlug,
  getVideos,
} from "@/features/articles/repository";
import { isValidLocale } from "@/features/translations/config";
import { getDictionary } from "@/features/translations/dictionary";
import { formatNepalDateTime } from "@/lib/utils";
import type { Locale } from "@/types/editorial";

export function generateStaticParams() {
  return getVideos().flatMap((v) => [
    { locale: "en", slug: v.slug },
    { locale: "np", slug: v.slug },
  ]);
}

export default async function VideoDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isValidLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);

  const video = getVideoBySlug(slug);
  if (!video) notFound();

  const cat = getCategoryBySlug(video.categorySlug);
  const others = getVideos().filter((v) => v.id !== video.id);

  return (
    <section className="py-8 sm:py-12">
      <Container size="wide">
        <Link
          href={`/${locale}/videos`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ek-muted hover:text-ek-ink mb-6"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {dict.video.allVideos}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 flex flex-col gap-5">
            {/* Responsive Video Player Frame */}
            <div className="relative aspect-video w-full bg-ek-ink border border-ek-ink overflow-hidden">
              {video.youtubeId ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                  title={video.title[locale]}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              ) : (
                <>
                  <Image
                    src={video.thumbnailUrl}
                    alt={video.title[locale]}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover opacity-75"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-ek-ink/50 text-white p-6 text-center gap-3">
                    <span className="h-16 w-16 rounded-full bg-ek-red flex items-center justify-center shadow-lg">
                      <Play className="h-7 w-7 fill-white ml-0.5" />
                    </span>
                    <p className="text-sm font-semibold max-w-md">{dict.video.demoNote}</p>
                    <span className="text-xs font-mono text-ek-gold">
                      {dict.video.durationLabel}: {formatDuration(video.durationSeconds)}
                    </span>
                  </div>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {cat && <Badge variant="category">{cat.name[locale]}</Badge>}
              {video.isSampleContent && <Badge variant="sample">{dict.article.sampleBadge}</Badge>}
              <span className="inline-flex items-center gap-1 text-xs text-ek-muted">
                <Clock className="h-3.5 w-3.5" />
                {formatDuration(video.durationSeconds)} · {formatNepalDateTime(video.publishedAt, locale)}
              </span>
            </div>

            <h1
              className={`text-2xl sm:text-3xl font-bold text-ek-ink ${
                locale === "np" ? "font-np-display" : "font-editorial"
              }`}
            >
              {video.title[locale]}
            </h1>

            <p className="editorial-prose text-ek-text/90">
              {video.description[locale]}
            </p>
          </div>

          <aside className="lg:col-span-4 bg-ek-white border border-ek-line p-5 flex flex-col gap-4">
            <h2
              className={`text-lg font-bold text-ek-ink pb-2 border-b border-ek-line-strong ${
                locale === "np" ? "font-np-display" : "font-editorial"
              }`}
            >
              {dict.video.latestVideos}
            </h2>
            {others.map((item) => (
              <Link
                key={item.id}
                href={`/${locale}/videos/${item.slug}`}
                className="group grid grid-cols-12 gap-3 items-center"
              >
                <div className="col-span-5 relative aspect-video bg-ek-ink overflow-hidden">
                  <Image
                    src={item.thumbnailUrl}
                    alt={item.title[locale]}
                    fill
                    sizes="180px"
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="col-span-7 min-w-0">
                  <h3 className="text-sm font-bold text-ek-ink leading-snug line-clamp-2 group-hover:text-ek-red transition-colors">
                    {item.title[locale]}
                  </h3>
                  <span className="text-[11px] font-mono text-ek-muted">
                    {formatDuration(item.durationSeconds)}
                  </span>
                </div>
              </Link>
            ))}
          </aside>
        </div>
      </Container>
    </section>
  );
}
