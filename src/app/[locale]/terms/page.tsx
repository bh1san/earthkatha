import { notFound } from "next/navigation";
import { InfoPageLayout } from "@/components/shared/InfoPageLayout";
import { isValidLocale } from "@/features/translations/config";

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const isNp = locale === "np";

  return (
    <InfoPageLayout
      locale={locale}
      activeKey="terms"
      eyebrow={isNp ? "कानुनी" : "Legal"}
      title={isNp ? "नियम तथा सर्तहरू" : "Terms & Conditions"}
      lead={
        isNp
          ? "अर्थकथा वेबसाइट प्रयोग गर्दा लागू हुने सामान्य नियम तथा प्रतिलिपि अधिकारसम्बन्धी जानकारी।"
          : "Standard terms governing access to EarthKatha digital content, brand marks, and editorial services."
      }
    >
      <p>
        {isNp
          ? "अर्थकथाको लोगो, डिजाइन र प्रकाशित सामग्री अनुमतिबिना पुनर्प्रकाशन गर्न पाइने छैन।"
          : "All EarthKatha branding, original reporting, photographs, and multimedia are protected under applicable copyright law. Redistribution without written permission is prohibited."}
      </p>
    </InfoPageLayout>
  );
}
