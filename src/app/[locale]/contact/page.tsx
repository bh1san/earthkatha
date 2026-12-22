import { notFound } from "next/navigation";
import { ContactForm } from "@/components/shared/ContactForm";
import { InfoPageLayout } from "@/components/shared/InfoPageLayout";
import { isValidLocale } from "@/features/translations/config";

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const isNp = locale === "np";

  return (
    <InfoPageLayout
      locale={locale}
      activeKey="contact"
      eyebrow={isNp ? "सम्पर्क" : "Newsroom Desk"}
      title={isNp ? "हामीलाई सम्पर्क गर्नुहोस्" : "Contact EarthKatha"}
      lead={
        isNp
          ? "समाचार सुझाव, सम्पादकीय प्रतिक्रिया वा विज्ञापन साझेदारीका लागि सिधै सम्पर्क गर्नुहोस्।"
          : "Reach our editorial desk for story tips, corrections, partnerships, or reader feedback."
      }
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 not-prose">
        <div className="bg-ek-cream border border-ek-line p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-ek-muted">Editorial Desk</p>
          <p className="text-sm font-semibold text-ek-ink mt-1">newsroom@earthkatha.com</p>
        </div>
        <div className="bg-ek-cream border border-ek-line p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-ek-muted">Advertising &amp; Partnerships</p>
          <p className="text-sm font-semibold text-ek-ink mt-1">partners@earthkatha.com</p>
        </div>
      </div>
      <div className="not-prose">
        <ContactForm locale={locale} />
      </div>
    </InfoPageLayout>
  );
}
