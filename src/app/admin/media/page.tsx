import Image from "next/image";
import { CloudUpload } from "lucide-react";
import { getGalleryItems } from "@/features/articles/repository";

export default function AdminMediaPage() {
  const assets = getGalleryItems();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-ek-red">Assets</p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-ek-ink mt-1">
            Media Library
          </h1>
        </div>
        <span className="inline-flex items-center gap-2 text-xs font-semibold border border-dashed border-ek-line-strong bg-ek-cream px-3.5 py-2 text-ek-muted">
          <CloudUpload className="h-4 w-4 text-ek-ink" />
          Cloudflare R2 Upload Connects in Phase 5
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {assets.map((asset) => (
          <div key={asset.id} className="bg-ek-white border border-ek-line overflow-hidden flex flex-col">
            <div className="relative aspect-[16/10] bg-ek-surface-warm">
              <Image
                src={asset.url}
                alt={asset.altText.en}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="p-4 flex flex-col gap-1">
              <p className="text-xs font-mono font-semibold text-ek-ink truncate">
                {asset.storageKey}
              </p>
              <p className="text-xs text-ek-muted line-clamp-2">{asset.altText.en}</p>
              <div className="flex items-center justify-between text-[11px] text-ek-muted pt-2 mt-1 border-t border-ek-line">
                <span>{asset.mimeType}</span>
                <span>{asset.credit}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
