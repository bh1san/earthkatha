import { notFound } from "next/navigation";
import { InfoPageLayout } from "@/components/shared/InfoPageLayout";
import { getAllAuthors } from "@/features/articles/repository";
import { isValidLocale } from "@/features/translations/config";

export default async function TeamPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const isNp = locale === "np";
  const authors = getAllAuthors();

  return (
    <InfoPageLayout
      locale={locale}
      activeKey="team"
      eyebrow={isNp ? "सम्पादकीय टोली" : "Newsroom"}
      title={isNp ? "हाम्रो टोली" : "Our Team"}
      lead={
        isNp
          ? "स्वतन्त्र र उत्तरदायी पत्रकारिताका लागि समर्पित अर्थकथाका सम्पादक तथा संवाददाताहरू (नमूना प्रोफाइल)।"
          : "Editors, reporters, and correspondents shaping EarthKatha's bilingual coverage. (Sample profiles shown for demo preview.)"
      }
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 not-prose">
        {authors.map((author) => (
          <div key={author.id} className="bg-ek-cream border border-ek-line p-5 flex gap-4 items-start">
            <div className="h-12 w-12 rounded-full bg-ek-ink text-ek-cream flex items-center justify-center font-editorial font-bold shrink-0">
              {author.name.en.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h2 className="text-base font-bold text-ek-ink">{author.name[locale]}</h2>
              <p className="text-xs font-semibold text-ek-red mt-0.5">{author.roleTitle[locale]}</p>
              <p className="text-xs text-ek-muted mt-2 leading-relaxed">{author.bio[locale]}</p>
            </div>
          </div>
        ))}
      </div>
    </InfoPageLayout>
  );
}
