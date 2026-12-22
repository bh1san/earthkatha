import { notFound } from "next/navigation";
import { InfoPageLayout } from "@/components/shared/InfoPageLayout";
import { isValidLocale } from "@/features/translations/config";

export default async function CorrectionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const isNp = locale === "np";

  return (
    <InfoPageLayout
      locale={locale}
      activeKey="corrections"
      eyebrow={isNp ? "पारदर्शिता" : "Accountability"}
      title={isNp ? "सच्याउने नीति" : "Corrections Policy"}
      lead={
        isNp
          ? "कुनै तथ्यात्मक त्रुटि भेटिएमा हामी समयमै सच्याउँछौं र पाठकलाई स्पष्ट जानकारी दिन्छौं।"
          : "When we make a factual error, we correct it promptly and note the change transparently."
      }
    >
      <p>
        {isNp
          ? "अर्थकथामा प्रकाशित समाचारमा कुनै गल्ती फेला परेमा कृपया corrections@earthkatha.com मा समाचारको लिङ्कसहित जानकारी पठाउनुहोस्। सच्याइएका हरेक लेखमा अद्यावधिक समय र संशोधन नोट स्पष्ट देखाइनेछ।"
          : "Every article displays both its original publication timestamp and last-updated timestamp. Readers can report potential errors to corrections@earthkatha.com with the article URL and supporting reference."}
      </p>
    </InfoPageLayout>
  );
}
