import { notFound } from "next/navigation";
import { InfoPageLayout } from "@/components/shared/InfoPageLayout";
import { isValidLocale } from "@/features/translations/config";

export default async function EditorialPolicyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const isNp = locale === "np";

  return (
    <InfoPageLayout
      locale={locale}
      activeKey="editorial-policy"
      eyebrow={isNp ? "पत्रकारिता आचारसंहिता" : "Standards"}
      title={isNp ? "सम्पादकीय नीति" : "Editorial Policy"}
      lead={
        isNp
          ? "सत्यता, निष्पक्षता र उत्तरदायित्व अर्थकथाको हरेक समाचारको आधार हो।"
          : "Accuracy, independence, and editorial accountability guide every headline published on EarthKatha."
      }
    >
      <h2>{isNp ? "१. तथ्य प्रमाणीकरण" : "1. Verification Before Publication"}</h2>
      <p>
        {isNp
          ? "प्रकाशित हुनुअघि हरेक समाचार दोस्रो स्रोत वा आधिकारिक कागजातबाट प्रमाणित गरिन्छ। अप्रामाणित स्वचालित अनुवाद प्रकाशित गरिँदैन।"
          : "Claims are verified through primary documents or independent corroboration before publication. Machine-translated editions are never published without editor review."}
      </p>
      <h2>{isNp ? "२. प्रायोजित सामग्रीको पृथकीकरण" : "2. Separation of Commercial Content"}</h2>
      <p>
        {isNp
          ? "प्रायोजित र विज्ञापन सामग्रीलाई स्वतन्त्र सम्पादकीय समाचारबाट स्पष्ट रूपमा अलग चिन्ह लगाइन्छ।"
          : "Paid partnerships and sponsored articles are visibly labeled and never disguised as independent editorial coverage."}
      </p>
    </InfoPageLayout>
  );
}
