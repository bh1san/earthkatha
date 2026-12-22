import Link from "next/link";
import type { UiDictionary } from "@/features/translations/dictionary";
import type { AdPlacement, Locale } from "@/types/editorial";
import { cn } from "@/lib/utils";

interface AdSlotProps {
  placement?: AdPlacement;
  locale: Locale;
  dict: UiDictionary["ads"];
  variant?: "leaderboard" | "banner" | "sidebar";
  className?: string;
}

export function AdSlot({
  placement,
  locale,
  dict,
  variant = "leaderboard",
  className,
}: AdSlotProps) {
  if (!placement || !placement.enabled) return null;

  return (
    <aside
      aria-label={dict.label}
      className={cn(
        "border border-ek-line bg-ek-surface-warm/65 flex flex-col items-center justify-center text-center px-4",
        variant === "leaderboard" && "py-5 min-h-[5.5rem]",
        variant === "banner" && "py-8 min-h-[8rem]",
        variant === "sidebar" && "py-10 min-h-[15rem]",
        className,
      )}
    >
      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ek-muted mb-1.5">
        {dict.label}
      </span>
      <p className="text-xs sm:text-sm font-semibold text-ek-ink">
        {dict.placeholderTitle}
      </p>
      <p className="text-[11px] text-ek-muted mt-1 max-w-md">
        {dict.placeholderDesc} ({placement.dimensions})
      </p>
      <Link
        href={`/${locale}/advertise`}
        className="mt-2 text-[11px] font-semibold text-ek-red hover:underline underline-offset-4"
      >
        {locale === "np" ? "विज्ञापन जानकारी →" : "Partner with EarthKatha →"}
      </Link>
    </aside>
  );
}
