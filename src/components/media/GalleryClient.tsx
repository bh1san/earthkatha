"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { UiDictionary } from "@/features/translations/dictionary";
import type { Locale, MediaAsset } from "@/types/editorial";

interface GalleryClientProps {
  items: MediaAsset[];
  locale: Locale;
  dict: UiDictionary["gallery"];
}

export function GalleryClient({ items, locale, dict }: GalleryClientProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const active = activeIndex !== null ? items[activeIndex] : undefined;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") setActiveIndex((i) => (i === null ? 0 : (i + 1) % items.length));
      if (e.key === "ArrowLeft")
        setActiveIndex((i) => (i === null ? 0 : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, items.length]);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group text-left bg-ek-white border border-ek-line overflow-hidden hover:border-ek-ink/40 transition-colors cursor-pointer"
          >
            <div className="relative aspect-[16/10] w-full bg-ek-surface-warm overflow-hidden">
              <Image
                src={item.url}
                alt={item.altText[locale]}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-4">
              <p className="text-sm font-medium text-ek-ink leading-snug">
                {item.caption?.[locale] ?? item.altText[locale]}
              </p>
              {item.credit && (
                <p className="mt-1.5 text-[11px] uppercase tracking-wider text-ek-muted">
                  {dict.credit}: {item.credit}
                </p>
              )}
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {active && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-ek-ink/95 text-ek-cream flex flex-col justify-between p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={active.altText[locale]}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-ek-gold">
                {activeIndex + 1} / {items.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label={dict.closeLightbox}
                className="p-2 border border-ek-cream/25 hover:border-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex-1 my-4 flex items-center justify-center min-h-0">
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex - 1 + items.length) % items.length)}
                aria-label={dict.previousPhoto}
                className="absolute left-0 z-10 p-2.5 bg-ek-ink/80 border border-ek-cream/25 hover:border-white cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="relative w-full max-w-5xl aspect-video">
                <Image
                  src={active.url}
                  alt={active.altText[locale]}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
                aria-label={dict.nextPhoto}
                className="absolute right-0 z-10 p-2.5 bg-ek-ink/80 border border-ek-cream/25 hover:border-white cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="max-w-3xl mx-auto text-center">
              <p className="text-sm sm:text-base text-white">
                {active.caption?.[locale] ?? active.altText[locale]}
              </p>
              {active.credit && (
                <p className="text-xs text-ek-gold mt-1">
                  {dict.credit}: {active.credit}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
