import { notFound } from "next/navigation";
import { InfoPageLayout } from "@/components/shared/InfoPageLayout";
import { isValidLocale } from "@/features/translations/config";

export default async function AdvertisePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const isNp = locale === "np";

  return (
    <InfoPageLayout
      locale={locale}
      activeKey="advertise"
      eyebrow={isNp ? "व्यावसायिक साझेदारी" : "Partnerships"}
      title={isNp ? "विज्ञापन तथा प्रायोजन" : "Advertise With Us"}
      lead={
        isNp
          ? "नेपाल र विश्वभरिका सचेत पाठकसमक्ष तपाईंको ब्रान्डलाई मर्यादित सम्पादकीय वातावरणमा पुर्याउनुहोस्।"
          : "Connect with an engaged bilingual audience across Nepal and the global diaspora through respectful, non-intrusive placements."
      }
    >
      <h2>{isNp ? "उपलब्ध स्थानहरू" : "Available Formats"}</h2>
      <ul>
        <li>Responsive Leaderboard &amp; Mid-Feed Display (Google AdSense or Direct)</li>
        <li>Category &amp; Article Sidebar Placements (300×250)</li>
        <li>Clearly Labeled Sponsored Features &amp; Partner Campaigns</li>
        <li>Video News Pre-Roll &amp; Channel Sponsorships</li>
      </ul>
      <p>
        {isNp
          ? "विस्तृत दर र अभियान विवरणका लागि: partners@earthkatha.com"
          : "Request our media kit at partners@earthkatha.com."}
      </p>
    </InfoPageLayout>
  );
}
