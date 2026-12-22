import { cn } from "@/lib/utils";

export type LogoVariant = "wordmark" | "compact" | "emblem";
export type LogoTone = "light" | "dark" | "mono";

interface EarthKathaLogoProps {
  variant?: LogoVariant;
  tone?: LogoTone;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const emblemSizes = {
  sm: "h-7 w-7",
  md: "h-9 w-9",
  lg: "h-11 w-11",
  xl: "h-16 w-16",
} as const;

const wordmarkSizes = {
  sm: "text-xl",
  md: "text-2xl sm:text-[1.75rem]",
  lg: "text-3xl sm:text-4xl",
  xl: "text-4xl sm:text-5xl",
} as const;

/**
 * Geometric editorial "E" monogram representing EarthKatha's broadsheet
 * column discipline and vermilion breaking-story pulse. No generic globe icons.
 */
export function EarthKathaEmblem({
  tone = "light",
  size = "md",
  className,
}: Omit<EarthKathaLogoProps, "variant">) {
  const palette =
    tone === "dark"
      ? { bg: "#F5F1E8", fg: "#142B35", dot: "#B94B3A", frame: "#142B35" }
      : tone === "mono"
        ? { bg: "currentColor", fg: "#FFFFFF", dot: "#FFFFFF", frame: "transparent" }
        : { bg: "#142B35", fg: "#F5F1E8", dot: "#B94B3A", frame: "#D5B77A" };

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label="EarthKatha emblem"
      className={cn("shrink-0", emblemSizes[size], className)}
    >
      <rect width="64" height="64" fill={palette.bg} />
      {tone !== "mono" && (
        <rect
          x="4"
          y="4"
          width="56"
          height="56"
          stroke={palette.frame}
          strokeOpacity={tone === "light" ? 0.35 : 0.16}
          strokeWidth="1"
        />
      )}
      <path
        d="M19 15h26v6.5H26.2v8.2h14.5v6H26.2v7.8H45V50H19V15z"
        fill={palette.fg}
      />
      {tone !== "mono" && (
        <rect x="41.5" y="29.4" width="7" height="7" fill={palette.dot} />
      )}
    </svg>
  );
}

/**
 * Primary EarthKatha logo system.
 * Uses the loaded Playfair Display font for razor-sharp typography at all viewports.
 */
export function EarthKathaLogo({
  variant = "wordmark",
  tone = "light",
  size = "md",
  className,
}: EarthKathaLogoProps) {
  if (variant === "emblem") {
    return <EarthKathaEmblem tone={tone} size={size} className={className} />;
  }

  const textTone =
    tone === "dark"
      ? "text-ek-cream"
      : tone === "mono"
        ? "text-ek-text"
        : "text-ek-ink";

  const dotTone =
    tone === "dark"
      ? "bg-ek-gold"
      : tone === "mono"
        ? "bg-current"
        : "bg-ek-red";

  const emblemSize = variant === "compact" ? "sm" : size === "xl" ? "lg" : size;

  return (
    <span
      className={cn(
        "inline-flex items-center select-none leading-none",
        variant === "compact" ? "gap-2" : "gap-2.5 sm:gap-3",
        className,
      )}
      aria-label="earthkatha"
    >
      <EarthKathaEmblem tone={tone} size={emblemSize} aria-hidden="true" />
      <span
        className={cn(
          "font-display tracking-[-0.03em] leading-none whitespace-nowrap",
          variant === "compact" ? "text-xl font-bold" : wordmarkSizes[size],
          textTone,
        )}
      >
        <span className={variant === "compact" ? "font-bold" : "font-medium"}>
          earth
        </span>
        <span className="font-bold">katha</span>
        <span
          className={cn(
            "ml-[0.08em] inline-block align-baseline",
            variant === "compact" ? "h-1.5 w-1.5" : "h-[0.18em] w-[0.18em]",
            dotTone,
          )}
          aria-hidden="true"
        />
      </span>
    </span>
  );
}
