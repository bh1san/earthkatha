import { notFound } from "next/navigation";
import { InfoPageLayout } from "@/components/shared/InfoPageLayout";
import { isValidLocale } from "@/features/translations/config";

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const isNp = locale === "np";

  return (
    <InfoPageLayout
      locale={locale}
      activeKey="privacy"
      eyebrow={isNp ? "कानुनी" : "Legal"}
      title={isNp ? "गोपनीयता नीति" : "Privacy Policy"}
      lead={
        isNp
          ? "हामी पाठकको गोपनीयता र डेटा सुरक्षाको सम्मान गर्दछौं।"
          : "EarthKatha respects reader privacy and limits data collection strictly to essential publication operations."
      }
    >
      <p>
        {isNp
          ? "भाषा छनोट सुरक्षित राख्न सामान्य कुकी (ek_locale) प्रयोग गरिन्छ। यो डेमो पूर्वावलोकन संस्करणमा कुनै व्यक्तिगत डेटा बाह्य सर्भरमा पठाइँदैन।"
          : "A minimal preference cookie (`ek_locale`) remembers your English or Nepali edition choice. In this demo preview, newsletter and contact forms do not store or transmit personal data externally."}
      </p>
      <p>
        {isNp
          ? "उत्पादन संस्करणमा Google Analytics र विज्ञापन सेवा सक्रिय गर्दा पूर्ण सहमति र अद्यावधिक गोपनीयता विवरण प्रकाशित गरिनेछ।"
          : "Prior to production launch with analytics, newsletter delivery, or Google AdSense, this policy will reflect exact processors, retention periods, and reader opt-out rights."}
      </p>
    </InfoPageLayout>
  );
}
