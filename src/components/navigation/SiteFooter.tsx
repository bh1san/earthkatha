import Link from "next/link";
import { Mail, MapPin, Youtube, Camera, Globe } from "lucide-react";
import { EarthKathaLogo } from "@/components/brand/EarthKathaLogo";
import { Container } from "@/components/ui/Container";
import { BRAND, INFO_NAV } from "@/features/translations/config";
import type { UiDictionary } from "@/features/translations/dictionary";
import type { Category, Locale } from "@/types/editorial";

interface SiteFooterProps {
  locale: Locale;
  dict: UiDictionary;
  categories: Category[];
}

export function SiteFooter({ locale, dict, categories }: SiteFooterProps) {
  return (
    <footer className="bg-ek-ink text-ek-cream border-t-2 border-ek-gold">
      <Container size="wide" className="py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <Link href={`/${locale}`} className="inline-flex">
              <EarthKathaLogo variant="wordmark" tone="dark" size="md" />
            </Link>
            <p className="text-sm font-medium text-ek-gold">
              {BRAND.tagline[locale]}
            </p>
            <p className="text-sm text-ek-cream/75 leading-relaxed max-w-sm">
              {BRAND.positioning[locale]}
            </p>
            <div className="flex items-center gap-2 text-xs text-ek-cream/70 pt-1">
              <MapPin className="h-3.5 w-3.5 text-ek-gold shrink-0" />
              <span>{dict.footer.location}</span>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <Link
                href={`/${locale}/videos`}
                aria-label="YouTube"
                className="p-2 border border-ek-cream/20 text-ek-cream/80 hover:border-ek-gold hover:text-ek-gold transition-colors"
              >
                <Youtube className="h-4 w-4" />
              </Link>
              <Link
                href={`/${locale}/gallery`}
                aria-label="Photo Gallery"
                className="p-2 border border-ek-cream/20 text-ek-cream/80 hover:border-ek-gold hover:text-ek-gold transition-colors"
              >
                <Camera className="h-4 w-4" />
              </Link>
              <Link
                href={`/${locale}/contact`}
                aria-label="Email Newsroom"
                className="p-2 border border-ek-cream/20 text-ek-cream/80 hover:border-ek-gold hover:text-ek-gold transition-colors"
              >
                <Mail className="h-4 w-4" />
              </Link>
              <Link
                href={locale === "en" ? "/np" : "/en"}
                aria-label="Switch edition language"
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-ek-cream/20 text-xs font-semibold text-ek-cream/90 hover:border-ek-gold hover:text-ek-gold transition-colors"
              >
                <Globe className="h-3.5 w-3.5" />
                {locale === "en" ? "नेपाली" : "English"}
              </Link>
            </div>
          </div>

          {/* Categories */}
          <div className="lg:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-ek-gold mb-4">
              {dict.footer.sections}
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-ek-cream/80">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/${locale}/category/${cat.slug}`}
                    className="hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {cat.name[locale]}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={`/${locale}/videos`}
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  {dict.sections.videos}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/gallery`}
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  {dict.sections.photoGallery}
                </Link>
              </li>
            </ul>
          </div>

          {/* Publication Links */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-ek-gold mb-4">
              {dict.footer.publication}
            </h2>
            <ul className="flex flex-col gap-2.5 text-sm text-ek-cream/80">
              {INFO_NAV.map((item) => (
                <li key={item.key}>
                  <Link
                    href={`/${locale}${item.href}`}
                    className="hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {item.label[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect / Editorial */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-ek-gold mb-4">
              {dict.footer.connect}
            </h2>
            <div className="flex flex-col gap-2.5 text-sm text-ek-cream/80">
              <Link href={`/${locale}/latest`} className="hover:text-white">
                {dict.sections.latestNews}
              </Link>
              <Link href={`/${locale}/breaking`} className="hover:text-white">
                {dict.ticker.label}
              </Link>
              <Link href={`/${locale}/search`} className="hover:text-white">
                {dict.utility.searchLabel}
              </Link>
              <a href="mailto:newsroom@earthkatha.com" className="hover:text-white break-all">
                newsroom@earthkatha.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar + Transparency Notice */}
        <div className="mt-12 pt-6 border-t border-ek-cream/15 flex flex-col gap-4">
          <div className="bg-ek-cream/5 border border-ek-gold/30 px-4 py-3 text-xs text-ek-cream/80 leading-relaxed">
            {dict.footer.demoDisclaimer}
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-ek-cream/60">
            <p>
              © {new Date().getFullYear()} {BRAND.name} ({BRAND.domain}). {dict.footer.rights}
            </p>
            <div className="flex items-center gap-4">
              <Link href={`/${locale}/privacy`} className="hover:text-ek-cream">
                Privacy
              </Link>
              <Link href={`/${locale}/terms`} className="hover:text-ek-cream">
                Terms
              </Link>
              <Link href={`/${locale}/corrections`} className="hover:text-ek-cream">
                Corrections
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
