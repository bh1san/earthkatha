import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "accent" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-ek-ink text-ek-cream hover:bg-ek-ink/90 active:bg-ek-ink border border-ek-ink",
  accent:
    "bg-ek-red text-white hover:bg-[#9f3f30] active:bg-[#8d372a] border border-ek-red",
  outline:
    "bg-transparent text-ek-ink border border-ek-ink/25 hover:border-ek-ink hover:bg-ek-ink/5",
  ghost:
    "bg-transparent text-ek-ink hover:bg-ek-ink/5 border border-transparent",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs tracking-wide",
  md: "px-4 py-2.5 text-sm",
  lg: "px-6 py-3 text-sm sm:text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-medium transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
