import { notFound } from "next/navigation";
import { SectionHeader } from "@/components/homepage/SectionHeader";
import { GalleryClient } from "@/components/media/GalleryClient";
import { Container } from "@/components/ui/Container";
import { getGalleryItems } from "@/features/articles/repository";
import { isValidLocale } from "@/features/translations/config";
import { getDictionary } from "@/features/translations/dictionary";
import type { Locale } from "@/types/editorial";

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);
  const items = getGalleryItems();

  return (
    <section className="py-10 sm:py-14">
      <Container size="wide">
        <SectionHeader title={dict.gallery.title} locale={locale} accent="gold" />
        <p className="text-sm sm:text-base text-ek-muted max-w-2xl mb-8">
          {dict.gallery.subtitle}
        </p>
        <GalleryClient items={items} locale={locale} dict={dict.gallery} />
      </Container>
    </section>
  );
}
