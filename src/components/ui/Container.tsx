import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  size?: "default" | "narrow" | "wide";
  className?: string;
}

/**
 * Fluid editorial container supporting 320px phones through 2560px+ ultrawides
 * without awkward stretches or horizontal overflow.
 */
export function Container({
  children,
  size = "default",
  className,
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        size === "narrow" && "max-w-[46rem]",
        size === "default" && "max-w-[82rem]",
        size === "wide" && "max-w-[96rem]",
        className,
      )}
    >
      {children}
    </div>
  );
}
