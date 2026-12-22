import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Play } from "lucide-react";
import { SectionHeader } from "@/components/homepage/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import {
  formatDuration,
  getCategoryBySlug,
  getVideos,
} from "@/features/articles/repository";
import { isValidLocale } from "@/features/translations/config";
import { getDictionary } from "@/features/translations/dictionary";
import type { Locale } from "@/types/editorial";

export default async function VideosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);
  const videos = getVideos();
  const featured = videos[0];

  return (
    <section className="py-10 sm:py-14">
      <Container size="wide">
        <SectionHeader
          title={dict.sections.videos}
          locale={locale}
          accent="red"
        />

        {featured && (
          <Link
            href={`/${locale}/videos/${featured.slug}`}
            className="group block bg-ek-ink text-ek-cream border border-ek-ink overflow-hidden mb-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-8 relative aspect-video bg-black overflow-hidden">
                <Image
                  src={featured.thumbnailUrl}
                  alt={featured.title[locale]}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02] opacity-90"
                />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="h-16 w-16 rounded-full bg-ek-red text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="h-7 w-7 fill-white ml-0.5" />
                  </span>
                </span>
                <span className="absolute bottom-3 right-3 bg-ek-ink/90 text-xs font-mono px-2 py-0.5 text-white">
                  {formatDuration(featured.durationSeconds)}
                </span>
              </div>
              <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-center gap-3">
                <Badge variant="gold" className="self-start">
                  {dict.video.featuredVideo}
                </Badge>
                <h2
                  className={`text-xl sm:text-2xl font-bold text-white group-hover:text-ek-gold transition-colors ${
                    locale === "np" ? "font-np-display" : "font-editorial"
                  }`}
                >
                  {featured.title[locale]}
                </h2>
                <p className="text-sm text-ek-cream/75 leading-relaxed">
                  {featured.description[locale]}
                </p>
                <p className="text-[11px] text-ek-cream/55 pt-2 border-t border-ek-cream/15">
                  {dict.video.demoNote}
                </p>
              </div>
            </div>
          </Link>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => {
            const cat = getCategoryBySlug(video.categorySlug);
            return (
              <Link
                key={video.id}
                href={`/${locale}/videos/${video.slug}`}
                className="group bg-ek-white border border-ek-line hover:border-ek-ink/40 transition-colors flex flex-col"
              >
                <div className="relative aspect-video bg-ek-ink overflow-hidden">
                  <Image
                    src={video.thumbnailUrl}
                    alt={video.title[locale]}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03] opacity-95"
                  />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="h-11 w-11 rounded-full bg-ek-red/90 text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="h-5 w-5 fill-white ml-0.5" />
                    </span>
                  </span>
                  <span className="absolute bottom-2 right-2 bg-ek-ink/90 text-[11px] font-mono px-1.5 py-0.5 text-white">
                    {formatDuration(video.durationSeconds)}
                  </span>
                </div>
                <div className="p-5 flex flex-col gap-2 flex-1">
                  <span className="text-[11px] font-bold uppercase tracking-[0.09em] text-ek-red">
                    {cat?.name[locale]}
                  </span>
                  <h3
                    className={`text-base sm:text-lg font-bold text-ek-ink leading-snug group-hover:text-ek-red transition-colors ${
                      locale === "np" ? "font-np-display" : "font-editorial"
                    }`}
                  >
                    {video.title[locale]}
                  </h3>
                  <p className="text-xs sm:text-sm text-ek-muted line-clamp-2">
                    {video.description[locale]}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
