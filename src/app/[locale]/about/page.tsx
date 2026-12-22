import { notFound } from "next/navigation";
import { InfoPageLayout } from "@/components/shared/InfoPageLayout";
import { BRAND, isValidLocale } from "@/features/translations/config";

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const isNp = locale === "np";

  return (
    <InfoPageLayout
      locale={locale}
      activeKey="about"
      eyebrow={BRAND.domain}
      title={isNp ? "अर्थकथाबारे" : "About EarthKatha"}
      lead={BRAND.positioning[locale]}
    >
      <p>
        {isNp
          ? "अर्थकथा नेपालमा आधारित रही विश्वका प्रमुख घटनाक्रम, अर्थतन्त्र, प्रविधि, खेलकुद, संस्कृति र समाजका विषयलाई विश्वसनीय र सन्तुलित ढंगले प्रस्तुत गर्ने द्विभाषी डिजिटल समाचार माध्यम हो।"
          : "EarthKatha is built to bridge local context and global perspective. Rooted in Nepal and focused outward, our newsroom publishes bilingual reporting in English and Nepali with modern editorial rigor."}
      </p>
      <h2>{isNp ? "हाम्रो मूल लक्ष्य" : "Our Mission"}</h2>
      <ul>
        <li>{isNp ? "तथ्य र प्रमाणमा आधारित स्वतन्त्र पत्रकारिता।" : "Independent, fact-checked journalism free from sensationalism."}</li>
        <li>{isNp ? "अङ्ग्रेजी र नेपाली दुवै भाषामा समान सम्पादकीय गुणस्तर।" : "Equal editorial standards across English and Nepali editions."}</li>
        <li>{isNp ? "स्रोत, अद्यावधिक समय र सच्याइएका विवरणमा पूर्ण पारदर्शिता।" : "Transparent sourcing, clear update timestamps, and public correction notes."}</li>
      </ul>
    </InfoPageLayout>
  );
}
