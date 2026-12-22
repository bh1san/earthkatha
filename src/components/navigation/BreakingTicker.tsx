"use client";

import { useState } from "react";
import Link from "next/link";
import { Pause, Play, Radio } from "lucide-react";
import { Container } from "@/components/ui/Container";
import type { UiDictionary } from "@/features/translations/dictionary";
import type { Locale } from "@/types/editorial";

interface TickerItem {
  id: string;
  slug: string;
  headline: string;
}

export function BreakingTicker({
  locale,
  items,
  dict,
}: {
  locale: Locale;
  items: TickerItem[];
  dict: UiDictionary["ticker"];
}) {
  const [paused, setPaused] = useState(false);

  if (items.length === 0) return null;

  // Duplicate list for seamless loop
  const looped = [...items, ...items];

  return (
    <div
      className="bg-ek-red text-white border-b border-[#98392a]"
      role="region"
      aria-label={dict.label}
    >
      <Container size="wide" className="flex items-center gap-3 py-2 min-w-0">
        <Link
          href={`/${locale}/breaking`}
          className="inline-flex items-center gap-1.5 bg-ek-ink text-ek-cream px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] shrink-0 hover:bg-ek-ink/90 transition-colors"
        >
          <Radio className="h-3 w-3 text-ek-gold shrink-0" aria-hidden="true" />
          <span>{dict.label}</span>
        </Link>

        <div className="flex-1 min-w-0 overflow-hidden">
          <div className="ek-ticker-track items-center gap-8" data-paused={paused}>
            {looped.map((item, idx) => (
              <Link
                key={`${item.id}-${idx}`}
                href={`/${locale}/news/${item.slug}`}
                className="text-xs sm:text-[13px] font-medium text-white/95 hover:text-white hover:underline underline-offset-4 whitespace-nowrap inline-flex items-center gap-3"
              >
                <span className="h-1 w-1 rounded-full bg-ek-gold shrink-0" aria-hidden="true" />
                <span>{item.headline}</span>
              </Link>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? dict.resume : dict.pause}
          title={paused ? dict.resume : dict.pause}
          className="p-1.5 text-white/90 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
        >
          {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
        </button>

        <Link
          href={`/${locale}/breaking`}
          className="hidden sm:inline-block text-[11px] font-semibold uppercase tracking-[0.08em] text-white/90 hover:text-white underline underline-offset-4 shrink-0 whitespace-nowrap"
        >
          {dict.viewAll}
        </Link>
      </Container>
    </div>
  );
}
