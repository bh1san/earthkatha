import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/editorial";

interface SectionHeaderProps {
  title: string;
  locale: Locale;
  href?: string;
  viewAllLabel?: string;
  accent?: "red" | "ink" | "gold";
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeader({
  title,
  locale,
  href,
  viewAllLabel,
  accent = "red",
  tone = "light",
  className,
}: SectionHeaderProps) {
  const barColor =
    accent === "red"
      ? "bg-ek-red"
      : accent === "gold"
        ? "bg-ek-gold"
        : tone === "dark"
          ? "bg-ek-cream"
          : "bg-ek-ink";

  return (
    <div
      className={cn(
        "flex items-end justify-between gap-4 pb-3 mb-6 border-b",
        tone === "dark" ? "border-ek-cream/20" : "border-ek-line-strong",
        className,
      )}
    >
      <div className="flex items-center gap-3 min-w-0">
        <span className={cn("h-6 w-1 shrink-0", barColor)} aria-hidden="true" />
        <h2
          className={cn(
            "text-xl sm:text-2xl font-bold truncate",
            tone === "dark" ? "text-ek-cream" : "text-ek-ink",
            locale === "np" ? "font-np-display" : "font-editorial",
          )}
        >
          {title}
        </h2>
      </div>

      {href && viewAllLabel && (
        <Link
          href={href}
          className={cn(
            "inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors",
            tone === "dark"
              ? "text-ek-gold hover:text-white"
              : "text-ek-red hover:text-ek-ink",
          )}
        >
          <span>{viewAllLabel}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
