
"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/** Subtle editorial reveal that respects reduced-motion preferences. */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface RevealGroupProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
}

/** Coordinates staggered entrances for groups of editorial content. */
export function RevealGroup({
  children,
  className,
  delay = 0.08,
  stagger = 0.09,
}: RevealGroupProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: delay,
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Individual item inside a RevealGroup. */
export function RevealItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Animated hairline divider rule in EarthKatha editorial style. */
export function EditorialRule({
  accent = "ink",
  className = "",
}: {
  accent?: "ink" | "red" | "gold";
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  const barColor =
    accent === "red"
      ? "bg-ek-red"
      : accent === "gold"
        ? "bg-ek-gold"
        : "bg-ek-ink";

  return (
    <div
      className={`relative h-[1px] w-full bg-ek-line overflow-hidden ${className}`}
    >
      {prefersReduced ? (
        <span className={`block h-[2px] w-16 ${barColor}`} />
      ) : (
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`block h-[2px] w-16 origin-left ${barColor}`}
        />
      )}
    </div>
  );
}
