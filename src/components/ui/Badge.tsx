import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant =
  | "category"
  | "breaking"
  | "gold"
  | "sample"
  | "sponsored"
  | "neutral";

interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}

const badgeStyles: Record<BadgeVariant, string> = {
  category: "bg-ek-ink/6 text-ek-ink border border-ek-ink/12",
  breaking: "bg-ek-red text-white border border-ek-red",
  gold: "bg-ek-gold/25 text-ek-ink border border-ek-gold/60",
  sample: "bg-ek-cream text-ek-muted border border-ek-ink/20 border-dashed",
  sponsored: "bg-ek-gold/20 text-ek-ink border border-ek-gold/70",
  neutral: "bg-white text-ek-muted border border-ek-line",
};

export function Badge({
  variant = "category",
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] leading-tight whitespace-nowrap",
        badgeStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
