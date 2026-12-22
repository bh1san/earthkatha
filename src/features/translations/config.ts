import type { Locale, LocalizedText } from "@/types/editorial";

export const SUPPORTED_LOCALES: readonly Locale[] = ["en", "np"] as const;
export const DEFAULT_LOCALE: Locale = "en";

export const BRAND = {
  name: "EarthKatha",
  wordmark: "earthkatha",
  domain: "earthkatha.com",
  tagline: {
    en: "Stories that connect our world.",
    np: "विश्वका कथा, सत्यका आवाज।",
  } satisfies LocalizedText,
  positioning: {
    en: "Independent, Nepal-rooted, globally focused journalism bringing verified stories from Kathmandu to the world.",
    np: "नेपालमा आधारित र विश्वदृष्टि सहितको स्वतन्त्र डिजिटल समाचार माध्यम — काठमाडौंबाट विश्वभरिका विश्वसनीय कथाहरू।",
  } satisfies LocalizedText,
} as const;

export interface NavItem {
  key: string;
  href: string;
  label: LocalizedText;
}

export const PRIMARY_NAV: readonly NavItem[] = [
  { key: "home", href: "", label: { en: "Home", np: "गृहपृष्ठ" } },
  { key: "nepal", href: "/category/nepal", label: { en: "Nepal", np: "नेपाल" } },
  { key: "world", href: "/category/world", label: { en: "World", np: "विश्व" } },
  { key: "politics", href: "/category/politics", label: { en: "Politics", np: "राजनीति" } },
  { key: "business", href: "/category/business", label: { en: "Business", np: "अर्थतन्त्र" } },
  { key: "technology", href: "/category/technology", label: { en: "Technology", np: "प्रविधि" } },
  { key: "sports", href: "/category/sports", label: { en: "Sports", np: "खेलकुद" } },
  { key: "entertainment", href: "/category/entertainment", label: { en: "Entertainment", np: "मनोरञ्जन" } },
  { key: "lifestyle", href: "/category/lifestyle", label: { en: "Lifestyle", np: "जीवनशैली" } },
  { key: "videos", href: "/videos", label: { en: "Videos", np: "भिडियो" } },
] as const;

export const INFO_NAV: readonly NavItem[] = [
  { key: "about", href: "/about", label: { en: "About EarthKatha", np: "अर्थकथाबारे" } },
  { key: "team", href: "/team", label: { en: "Our Team", np: "हाम्रो टोली" } },
  { key: "editorial-policy", href: "/editorial-policy", label: { en: "Editorial Policy", np: "सम्पादकीय नीति" } },
  { key: "corrections", href: "/corrections", label: { en: "Corrections Policy", np: "सच्याउने नीति" } },
  { key: "advertise", href: "/advertise", label: { en: "Advertise With Us", np: "विज्ञापन" } },
  { key: "contact", href: "/contact", label: { en: "Contact Us", np: "सम्पर्क" } },
  { key: "privacy", href: "/privacy", label: { en: "Privacy Policy", np: "गोपनीयता नीति" } },
  { key: "terms", href: "/terms", label: { en: "Terms & Conditions", np: "नियम तथा सर्तहरू" } },
] as const;

export function isValidLocale(value: string): value is Locale {
  return value === "en" || value === "np";
}
