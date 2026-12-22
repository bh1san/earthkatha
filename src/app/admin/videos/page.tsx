import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { formatDuration, getCategoryBySlug, getVideos } from "@/features/articles/repository";

export default function AdminVideosPage() {
  const videos = getVideos();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-ek-red">Multimedia</p>
        <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-ek-ink mt-1">
          Video Management
        </h1>
        <p className="text-xs text-ek-muted mt-1">
          YouTube embeds &amp; Cloudflare Stream / Mux integration wire in Phase 5.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {videos.map((v) => {
          const cat = getCategoryBySlug(v.categorySlug);
          return (
            <div key={v.id} className="bg-ek-white border border-ek-line flex flex-col sm:flex-row overflow-hidden">
              <div className="relative sm:w-48 aspect-video sm:aspect-auto bg-ek-ink shrink-0">
                <Image src={v.thumbnailUrl} alt={v.title.en} fill sizes="220px" className="object-cover" />
                <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                  <Play className="h-7 w-7 text-white fill-white" />
                </span>
              </div>
              <div className="p-4 flex flex-col gap-1.5 min-w-0 flex-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-ek-red">
                  {cat?.name.en} · {formatDuration(v.durationSeconds)}
                </span>
                <h2 className="text-sm font-bold text-ek-ink leading-snug">{v.title.en}</h2>
                <p className="text-xs text-ek-muted line-clamp-2">{v.description.en}</p>
                <div className="mt-auto pt-2 flex items-center justify-between text-[11px]">
                  <span className="text-ek-muted">{v.viewCount.toLocaleString()} sample views</span>
                  <Link href={`/en/videos/${v.slug}`} target="_blank" className="font-semibold text-ek-ink hover:text-ek-red">
                    View public →
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
