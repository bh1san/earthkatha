import type { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/navigation/SiteFooter";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { getCategories } from "@/features/articles/repository";
import {
  BRAND,
  isValidLocale,
  SUPPORTED_LOCALES,
} from "@/features/translations/config";
import { getDictionary } from "@/features/translations/dictionary";
import { formatNepalDateTime } from "@/lib/utils";
import type { Locale } from "@/types/editorial";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "en";
  return {
    title: {
      default: `${BRAND.name} — ${BRAND.tagline[locale]}`,
      template: `%s | ${BRAND.name}`,
    },
    description: BRAND.positioning[locale],
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        ne: "/np",
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) notFound();

  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);
  const categories = getCategories();
  const initialDateText = formatNepalDateTime(new Date(), locale);

  return (
    <div data-locale={locale} lang={locale} className="min-h-screen flex flex-col bg-ek-cream">
      <SiteHeader locale={locale} dict={dict} initialDateText={initialDateText} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter locale={locale} dict={dict} categories={categories} />
    </div>
  );
}
