"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  Camera,
  Clock,
  Globe,
  Menu,
  Search,
  Share2,
  X,
  Youtube,
} from "lucide-react";
import { EarthKathaLogo } from "@/components/brand/EarthKathaLogo";
import { Container } from "@/components/ui/Container";
import { BRAND, INFO_NAV, PRIMARY_NAV } from "@/features/translations/config";
import type { UiDictionary } from "@/features/translations/dictionary";
import { formatNepalClock, formatNepalDateTime } from "@/lib/utils";
import type { Locale } from "@/types/editorial";

interface SiteHeaderProps {
  locale: Locale;
  dict: UiDictionary;
  initialDateText: string;
}

export function SiteHeader({ locale, dict, initialDateText }: SiteHeaderProps) {
  const pathname = usePathname() ?? `/${locale}`;
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [nepalTime, setNepalTime] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateClock = () => setNepalTime(formatNepalClock(new Date(), locale));
    updateClock();
    const timer = window.setInterval(updateClock, 60_000);
    return () => window.clearInterval(timer);
  }, [locale]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when drawer open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Compute counterpart locale route preserving exact article/category path
  const switchLocaleHref = (target: Locale) => {
    if (pathname.startsWith(`/${locale}`)) {
      return pathname.replace(`/${locale}`, `/${target}`) || `/${target}`;
    }
    return `/${target}`;
  };

  const handleLocaleSwitch = (target: Locale) => {
    if (target === locale) return;
    document.cookie = `ek_locale=${target}; path=/; max-age=31536000; samesite=lax`;
    setMenuOpen(false);
    router.push(switchLocaleHref(target));
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    setMenuOpen(false);
    router.push(
      q ? `/${locale}/search?q=${encodeURIComponent(q)}` : `/${locale}/search`,
    );
  };

  const isActive = (href: string) => {
    const full = `/${locale}${href}`;
    if (href === "") return pathname === `/${locale}` || pathname === `/${locale}/`;
    return pathname === full || pathname.startsWith(`${full}/`);
  };

  const dateDisplay = formatNepalDateTime(new Date(), locale) || initialDateText;

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-ek-ink text-ek-cream/90 border-b border-ek-gold/25">
        <Container size="wide" className="flex items-center justify-between gap-3 py-1.5 text-[11px] sm:text-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="truncate font-medium text-ek-cream/90">{dateDisplay}</span>
            {nepalTime && (
              <span className="hidden sm:inline-flex items-center gap-1 text-ek-gold whitespace-nowrap">
                <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                {nepalTime}
              </span>
            )}
            <span className="hidden lg:inline text-ek-cream/35">|</span>
            <span className="hidden lg:inline text-ek-cream/65 truncate">
              {dict.utility.sampleNotice}
            </span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Social links */}
            <div className="hidden md:flex items-center gap-2.5 text-ek-cream/75">
              <Link
                href={`/${locale}/videos`}
                aria-label="EarthKatha Video Channel"
                className="hover:text-ek-gold transition-colors"
              >
                <Youtube className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={`/${locale}/gallery`}
                aria-label="EarthKatha Photo Gallery"
                className="hover:text-ek-gold transition-colors"
              >
                <Camera className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={`/${locale}/contact`}
                aria-label={dict.utility.followUs}
                className="hover:text-ek-gold transition-colors"
              >
                <Share2 className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Language Switcher */}
            <div
              className="inline-flex items-center border border-ek-cream/25 overflow-hidden"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => handleLocaleSwitch("en")}
                className={`px-2 py-0.5 text-[11px] font-semibold tracking-wider transition-colors cursor-pointer ${
                  locale === "en"
                    ? "bg-ek-cream text-ek-ink"
                    : "text-ek-cream/80 hover:text-white"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => handleLocaleSwitch("np")}
                className={`px-2 py-0.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                  locale === "np"
                    ? "bg-ek-cream text-ek-ink"
                    : "text-ek-cream/80 hover:text-white"
                }`}
              >
                नेपाली
              </button>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Masthead & Sticky Nav */}
      <header
        className={`sticky top-0 z-40 border-b transition-shadow duration-200 ${
          scrolled
            ? "bg-ek-cream/98 backdrop-blur-md border-ek-line-strong shadow-[0_6px_24px_-16px_rgba(20,43,53,0.35)]"
            : "bg-ek-cream border-ek-line"
        }`}
      >
        <Container size="wide" className="py-3 sm:py-3.5">
          <div className="flex items-center justify-between gap-3">
            {/* Logo + Tagline */}
            <Link
              href={`/${locale}`}
              className="inline-flex flex-col gap-0.5 group min-w-0"
              aria-label={`${BRAND.name} — ${BRAND.tagline[locale]}`}
            >
              <span className="sm:hidden">
                <EarthKathaLogo variant="compact" tone="light" />
              </span>
              <span className="hidden sm:inline-flex">
                <EarthKathaLogo
                  variant="wordmark"
                  tone="light"
                  size={scrolled ? "sm" : "md"}
                />
              </span>
              {!scrolled && (
                <span className="hidden sm:block text-[11px] tracking-[0.04em] text-ek-muted pl-0.5">
                  {BRAND.tagline[locale]}
                </span>
              )}
            </Link>

            {/* Right Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen((v) => !v)}
                aria-label={dict.utility.searchLabel}
                aria-expanded={searchOpen}
                className="inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-medium text-ek-ink border border-transparent hover:border-ek-line hover:bg-ek-white/80 transition-colors cursor-pointer"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span className="hidden md:inline">{dict.utility.searchLabel}</span>
              </button>

              <Link
                href={`/${locale}/latest`}
                className="hidden sm:inline-flex items-center px-3 py-2 text-xs font-semibold uppercase tracking-[0.08em] bg-ek-ink text-ek-cream hover:bg-ek-ink/90 transition-colors whitespace-nowrap"
              >
                {dict.sections.latestNews}
              </Link>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label={dict.utility.menuLabel}
                className="inline-flex items-center justify-center p-2 text-ek-ink border border-ek-line bg-ek-white/70 hover:bg-ek-white transition-colors lg:hidden cursor-pointer"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Desktop Horizontal Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center justify-between gap-4 mt-3 pt-2.5 border-t border-ek-line"
          >
            <div className="flex items-center gap-5 xl:gap-6 overflow-x-auto">
              {PRIMARY_NAV.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.key}
                    href={`/${locale}${item.href}`}
                    className={`relative py-1 text-[13px] font-semibold tracking-[0.01em] whitespace-nowrap transition-colors ${
                      active
                        ? "text-ek-red"
                        : "text-ek-ink hover:text-ek-red"
                    }`}
                  >
                    {item.label[locale]}
                    {active && (
                      <span
                        className="absolute inset-x-0 -bottom-[11px] h-[2px] bg-ek-red"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-4 text-xs font-medium text-ek-muted shrink-0">
              <Link
                href={`/${locale}/category/opinion`}
                className="hover:text-ek-ink transition-colors whitespace-nowrap"
              >
                {dict.sections.opinion}
              </Link>
              <Link
                href={`/${locale}/gallery`}
                className="hover:text-ek-ink transition-colors whitespace-nowrap"
              >
                {dict.sections.photoGallery}
              </Link>
            </div>
          </nav>
        </Container>

        {/* Expandable Inline Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-ek-line bg-ek-white"
            >
              <Container size="wide" className="py-3">
                <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
                  <Search className="h-4 w-4 text-ek-muted shrink-0" aria-hidden="true" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={dict.search.placeholder}
                    autoFocus
                    className="flex-1 bg-transparent py-1.5 text-sm text-ek-ink placeholder:text-ek-muted focus:outline-none min-w-0"
                  />
                  <button
                    type="submit"
                    className="bg-ek-ink text-ek-cream px-4 py-1.5 text-xs font-semibold uppercase tracking-wider hover:bg-ek-ink/90 cursor-pointer shrink-0"
                  >
                    {dict.search.submit}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    aria-label="Close search"
                    className="p-1.5 text-ek-muted hover:text-ek-ink cursor-pointer shrink-0"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </form>
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Slide-Out Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-ek-ink/60 backdrop-blur-[2px]"
              onClick={() => setMenuOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 bottom-0 w-[min(22rem,88vw)] bg-ek-cream text-ek-ink shadow-2xl flex flex-col overflow-y-auto"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-ek-line bg-ek-white">
                <EarthKathaLogo variant="compact" tone="light" />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label={dict.utility.closeMenu}
                  className="p-2 text-ek-ink hover:bg-ek-cream cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-5 flex-1 flex flex-col gap-6">
                <form onSubmit={handleSearchSubmit} className="flex border border-ek-line-strong bg-ek-white">
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={dict.search.placeholder}
                    className="flex-1 px-3 py-2.5 text-sm focus:outline-none min-w-0"
                  />
                  <button
                    type="submit"
                    aria-label={dict.search.submit}
                    className="px-3 bg-ek-ink text-ek-cream cursor-pointer"
                  >
                    <Search className="h-4 w-4" />
                  </button>
                </form>

                {/* Language Switch */}
                <div className="flex items-center justify-between border border-ek-line bg-ek-white p-2.5">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-ek-muted">
                    <Globe className="h-4 w-4 text-ek-ink" />
                    Language / भाषा
                  </span>
                  <div className="inline-flex border border-ek-line-strong">
                    <button
                      type="button"
                      onClick={() => handleLocaleSwitch("en")}
                      className={`px-3 py-1 text-xs font-semibold cursor-pointer ${
                        locale === "en" ? "bg-ek-ink text-ek-cream" : "text-ek-ink"
                      }`}
                    >
                      EN
                    </button>
                    <button
                      type="button"
                      onClick={() => handleLocaleSwitch("np")}
                      className={`px-3 py-1 text-xs font-semibold cursor-pointer ${
                        locale === "np" ? "bg-ek-ink text-ek-cream" : "text-ek-ink"
                      }`}
                    >
                      नेपाली
                    </button>
                  </div>
                </div>

                {/* Primary Nav Links */}
                <nav className="flex flex-col divide-y divide-ek-line" aria-label="Mobile navigation">
                  {PRIMARY_NAV.map((item) => (
                    <Link
                      key={item.key}
                      href={`/${locale}${item.href}`}
                      onClick={() => setMenuOpen(false)}
                      className={`py-3 text-base font-semibold transition-colors ${
                        isActive(item.href) ? "text-ek-red" : "text-ek-ink hover:text-ek-red"
                      }`}
                    >
                      {item.label[locale]}
                    </Link>
                  ))}
                  <Link
                    href={`/${locale}/latest`}
                    onClick={() => setMenuOpen(false)}
                    className="py-3 text-base font-semibold text-ek-ink hover:text-ek-red"
                  >
                    {dict.sections.latestNews}
                  </Link>
                  <Link
                    href={`/${locale}/breaking`}
                    onClick={() => setMenuOpen(false)}
                    className="py-3 text-base font-semibold text-ek-red"
                  >
                    {dict.ticker.label}
                  </Link>
                  <Link
                    href={`/${locale}/gallery`}
                    onClick={() => setMenuOpen(false)}
                    className="py-3 text-base font-semibold text-ek-ink hover:text-ek-red"
                  >
                    {dict.sections.photoGallery}
                  </Link>
                  <Link
                    href={`/${locale}/category/opinion`}
                    onClick={() => setMenuOpen(false)}
                    className="py-3 text-base font-semibold text-ek-ink hover:text-ek-red"
                  >
                    {dict.sections.opinion}
                  </Link>
                </nav>

                {/* Info Links */}
                <div className="pt-4 border-t border-ek-line grid grid-cols-2 gap-2 text-xs text-ek-muted">
                  {INFO_NAV.map((item) => (
                    <Link
                      key={item.key}
                      href={`/${locale}${item.href}`}
                      onClick={() => setMenuOpen(false)}
                      className="py-1 hover:text-ek-ink"
                    >
                      {item.label[locale]}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
