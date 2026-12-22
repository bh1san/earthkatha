import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Locale } from "@/types/editorial";

/** Merge Tailwind utility classes without conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Generate a clean URL slug suitable for Latin headlines. */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/['"`]+/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Estimate reading time in minutes (200 wpm EN, 165 wpm NP Devanagari). */
export function calculateReadingTime(text: string, locale: Locale = "en"): number {
  const words = text
    .replace(/<[^>]+>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const wpm = locale === "np" ? 165 : 200;
  return Math.max(1, Math.ceil(words / wpm));
}

export function formatReadingTime(minutes: number, locale: Locale): string {
  if (locale === "np") {
    return `${toDevanagariDigits(minutes)} मिनेट पढ्ने`;
  }
  return `${minutes} min read`;
}

const DEVANAGARI_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

export function toDevanagariDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => DEVANAGARI_DIGITS[Number(digit)] ?? digit);
}

/** Format an ISO timestamp in Nepal Standard Time (Asia/Kathmandu, UTC+05:45). */
export function formatNepalDateTime(isoOrDate: string | Date, locale: Locale): string {
  const date = typeof isoOrDate === "string" ? new Date(isoOrDate) : isoOrDate;
  if (Number.isNaN(date.getTime())) return "";

  const intlLocale = locale === "np" ? "ne-NP" : "en-US";
  return new Intl.DateTimeFormat(intlLocale, {
    timeZone: "Asia/Kathmandu",
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function formatNepalClock(date: Date, locale: Locale): string {
  const intlLocale = locale === "np" ? "ne-NP" : "en-US";
  const time = new Intl.DateTimeFormat(intlLocale, {
    timeZone: "Asia/Kathmandu",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);
  return locale === "np" ? `${time} ने.स.` : `${time} NST`;
}
