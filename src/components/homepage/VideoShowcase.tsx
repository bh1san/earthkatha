import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { SectionHeader } from "@/components/homepage/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { formatDuration, getCategoryBySlug } from "@/features/articles/repository";
import type { UiDictionary } from "@/features/translations/dictionary";
import type { Locale, VideoItem } from "@/types/editorial";

interface VideoShowcaseProps {
  locale: Locale;
  videos: VideoItem[];
  dict: UiDictionary;
}

export function VideoShowcase({ locale, videos, dict }: VideoShowcaseProps) {
  const featured = videos[0];
  const rest = videos.slice(1, 4);
  if (!featured) return null;

  const featuredCat = getCategoryBySlug(featured.categorySlug);

  return (
    <section className="bg-ek-ink text-ek-cream py-12 sm:py-16 border-y border-ek-gold/30">
      <Container size="wide">
        <SectionHeader
          title={dict.sections.videos}
          locale={locale}
          href={`/${locale}/videos`}
          viewAllLabel={dict.video.allVideos}
          accent="gold"
          tone="dark"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Primary Featured Video */}
          <Link
            href={`/${locale}/videos/${featured.slug}`}
            className="lg:col-span-7 group flex flex-col gap-4"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-black/40 border border-ek-cream/10">
              <Image
                src={featured.thumbnailUrl}
                alt={featured.title[locale]}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03] opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ek-ink/80 via-transparent to-transparent" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-ek-red text-white flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110">
                  <Play className="h-6 w-6 fill-white ml-0.5" aria-hidden="true" />
                </span>
              </span>
              <span className="absolute bottom-3 right-3 bg-ek-ink/90 text-ek-cream px-2 py-0.5 text-[11px] font-mono">
                {formatDuration(featured.durationSeconds)}
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2.5">
                <Badge variant="gold">{featuredCat?.name[locale]}</Badge>
                <span className="text-[11px] uppercase tracking-wider text-ek-cream/65">
                  {dict.video.featuredVideo}
                </span>
              </div>
              <h3
                className={`text-xl sm:text-2xl font-bold text-white group-hover:text-ek-gold transition-colors ${
                  locale === "np" ? "font-np-display" : "font-editorial"
                }`}
              >
                {featured.title[locale]}
              </h3>
              <p className="text-sm text-ek-cream/75 leading-relaxed max-w-2xl">
                {featured.description[locale]}
              </p>
            </div>
          </Link>

          {/* Secondary Video List */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-ek-cream/15">
            {rest.map((video) => {
              const cat = getCategoryBySlug(video.categorySlug);
              return (
                <Link
                  key={video.id}
                  href={`/${locale}/videos/${video.slug}`}
                  className="group grid grid-cols-12 gap-4 py-4 first:pt-0 items-center"
                >
                  <div className="col-span-5 relative aspect-video overflow-hidden bg-black/30 border border-ek-cream/10">
                    <Image
                      src={video.thumbnailUrl}
                      alt={video.title[locale]}
                      fill
                      sizes="(max-width: 1024px) 40vw, 220px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-90"
                    />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="h-9 w-9 rounded-full bg-ek-red/90 text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="h-4 w-4 fill-white ml-0.5" aria-hidden="true" />
                      </span>
                    </span>
                    <span className="absolute bottom-1.5 right-1.5 bg-ek-ink/90 text-[10px] font-mono px-1.5 py-0.5 text-ek-cream">
                      {formatDuration(video.durationSeconds)}
                    </span>
                  </div>
                  <div className="col-span-7 min-w-0 flex flex-col gap-1">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ek-gold">
                      {cat?.name[locale]}
                    </span>
                    <h4
                      className={`text-sm sm:text-[15px] font-bold text-ek-cream leading-snug group-hover:text-ek-gold transition-colors line-clamp-2 ${
                        locale === "np" ? "font-np-display" : "font-editorial"
                      }`}
                    >
                      {video.title[locale]}
                    </h4>
                  </div>
                </Link>
              );
            })}
            <p className="pt-4 text-[11px] text-ek-cream/55">{dict.video.demoNote}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
