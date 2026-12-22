import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { INFO_NAV } from "@/features/translations/config";
import type { Locale } from "@/types/editorial";

interface InfoPageLayoutProps {
  locale: Locale;
  activeKey: string;
  eyebrow: string;
  title: string;
  lead: string;
  children: ReactNode;
}

export function InfoPageLayout({
  locale,
  activeKey,
  eyebrow,
  title,
  lead,
  children,
}: InfoPageLayoutProps) {
  return (
    <section className="py-10 sm:py-14">
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <aside className="lg:col-span-3 order-2 lg:order-1 bg-ek-white border border-ek-line p-5">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-ek-muted mb-3">
              {locale === "np" ? "प्रकाशन जानकारी" : "Publication"}
            </h2>
            <nav className="flex flex-col divide-y divide-ek-line" aria-label="Publication information">
              {INFO_NAV.map((item) => (
                <Link
                  key={item.key}
                  href={`/${locale}${item.href}`}
                  className={`py-2.5 text-sm font-medium transition-colors ${
                    item.key === activeKey
                      ? "text-ek-red font-semibold"
                      : "text-ek-ink hover:text-ek-red"
                  }`}
                >
                  {item.label[locale]}
                </Link>
              ))}
            </nav>
          </aside>

          <div className="lg:col-span-9 order-1 lg:order-2 bg-ek-white border border-ek-line p-6 sm:p-10">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-ek-red">
              {eyebrow}
            </span>
            <h1
              className={`mt-2 text-3xl sm:text-4xl font-bold text-ek-ink ${
                locale === "np" ? "font-np-display" : "font-editorial"
              }`}
            >
              {title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ek-muted leading-relaxed max-w-2xl pb-6 border-b border-ek-line">
              {lead}
            </p>
            <div className="mt-6 editorial-prose ek-article-body text-ek-text">
              {children}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
