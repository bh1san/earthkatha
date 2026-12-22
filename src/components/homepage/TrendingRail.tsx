"use client";

import { useState } from "react";
import { Flame, TrendingUp } from "lucide-react";
import { ArticleCard } from "@/components/news/ArticleCard";
import type { UiDictionary } from "@/features/translations/dictionary";
import type { Article, Locale } from "@/types/editorial";

interface TrendingRailProps {
  locale: Locale;
  trending: Article[];
  mostRead: Article[];
  dict: UiDictionary;
}

export function TrendingRail({
  locale,
  trending,
  mostRead,
  dict,
}: TrendingRailProps) {
  const [tab, setTab] = useState<"trending" | "mostRead">("trending");
  const [timeframe, setTimeframe] = useState<"today" | "week" | "month">("week");

  const items = tab === "trending" ? trending : mostRead;

  return (
    <div className="bg-ek-white border border-ek-line p-5">
      <div
        className="flex border-b border-ek-line mb-4"
        role="tablist"
        aria-label="Popular stories"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === "trending"}
          onClick={() => setTab("trending")}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] border-b-2 transition-colors cursor-pointer ${
            tab === "trending"
              ? "border-ek-red text-ek-red"
              : "border-transparent text-ek-muted hover:text-ek-ink"
          }`}
        >
          <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
          {dict.sections.trending}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "mostRead"}
          onClick={() => setTab("mostRead")}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] border-b-2 transition-colors cursor-pointer ${
            tab === "mostRead"
              ? "border-ek-red text-ek-red"
              : "border-transparent text-ek-muted hover:text-ek-ink"
          }`}
        >
          <Flame className="h-3.5 w-3.5" aria-hidden="true" />
          {dict.sections.mostRead}
        </button>
      </div>

      {tab === "mostRead" && (
        <div className="flex items-center gap-1 mb-3">
          {(["today", "week", "month"] as const).map((period) => (
            <button
              key={period}
              type="button"
              onClick={() => setTimeframe(period)}
              className={`px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                timeframe === period
                  ? "bg-ek-ink text-ek-cream"
                  : "bg-ek-cream text-ek-muted hover:text-ek-ink"
              }`}
            >
              {dict.timeframes[period]}
            </button>
          ))}
        </div>
      )}

      <div>
        {items.map((article, index) => (
          <ArticleCard
            key={article.id}
            article={article}
            locale={locale}
            dict={dict.article}
            variant="ranked"
            rank={index + 1}
          />
        ))}
      </div>
    </div>
  );
}
