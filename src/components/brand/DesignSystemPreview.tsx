"use client";

import { useState } from "react";
import {
  CheckCircle2,
  CircleDashed,
  Globe,
  MonitorSmartphone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { EarthKathaEmblem, EarthKathaLogo } from "@/components/brand/EarthKathaLogo";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialRule, Reveal } from "@/components/ui/MotionPrimitives";
import { BRAND, PRIMARY_NAV } from "@/features/translations/config";
import type { Locale } from "@/types/editorial";

const COLOR_TOKENS = [
  {
    name: "Midnight Ink",
    token: "--color-ek-ink",
    hex: "#142B35",
    textOn: "text-ek-cream",
    usage: "Primary dark surfaces, masthead, logo, strong CTAs",
  },
  {
    name: "Editorial Vermilion",
    token: "--color-ek-red",
    hex: "#B94B3A",
    textOn: "text-white",
    usage: "Breaking news ticker, critical highlights, active accents",
  },
  {
    name: "Newsprint Cream",
    token: "--color-ek-cream",
    hex: "#F5F1E8",
    textOn: "text-ek-ink",
    usage: "Primary light editorial background",
  },
  {
    name: "Heritage Gold",
    token: "--color-ek-gold",
    hex: "#D5B77A",
    textOn: "text-ek-ink",
    usage: "Used sparingly for hairline accents & sponsored tags",
  },
  {
    name: "Pure White",
    token: "--color-ek-white",
    hex: "#FFFFFF",
    textOn: "text-ek-text",
    usage: "Article cards & focused reading surfaces",
  },
  {
    name: "Charcoal Body",
    token: "--color-ek-text",
    hex: "#20282D",
    textOn: "text-white",
    usage: "Main body copy (high readability contrast)",
  },
  {
    name: "Muted Slate",
    token: "--color-ek-muted",
    hex: "#6B7479",
    textOn: "text-white",
    usage: "Bylines, timestamps, captions & metadata",
  },
] as const;

const ROADMAP = [
  { phase: "Phase 1", title: "Foundation, Branding, Typography & Design System", status: "complete" },
  { phase: "Phase 2", title: "Public Website, Homepage, 28 Routes & EN/NP Switching", status: "next" },
  { phase: "Phase 3", title: "Admin Dashboard UI & Bilingual Rich-Text Editor", status: "pending" },
  { phase: "Phase 4", title: "Supabase Database, Migrations, Auth & RLS", status: "pending" },
  { phase: "Phase 5", title: "Media Library, Cloudflare R2 & Video News", status: "pending" },
  { phase: "Phase 6", title: "AdSense Manager, Sponsored Content & Analytics", status: "pending" },
  { phase: "Phase 7", title: "SEO, News Sitemap, Accessibility & Security Hardening", status: "pending" },
  { phase: "Phase 8", title: "Testing, Documentation, GitHub & Vercel Preview", status: "pending" },
] as const;

export function DesignSystemPreview({ formattedDate }: { formattedDate: string }) {
  const [previewLocale, setPreviewLocale] = useState<Locale>("en");

  return (
    <div className="flex flex-col flex-1" data-locale={previewLocale}>
      {/* Top Utility Strip */}
      <div className="bg-ek-ink text-ek-cream/90 border-b border-ek-gold/25">
        <Container size="wide" className="flex flex-wrap items-center justify-between gap-2 py-2 text-xs">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex items-center gap-1.5 font-medium text-ek-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-ek-red" aria-hidden="true" />
              PHASE 1 FOUNDATION
            </span>
            <span className="hidden sm:inline text-ek-cream/60">|</span>
            <span className="hidden sm:inline truncate text-ek-cream/80">{formattedDate}</span>
          </div>

          <div className="flex items-center gap-2">
            <Globe className="h-3.5 w-3.5 text-ek-gold shrink-0" aria-hidden="true" />
            <div
              className="inline-flex border border-ek-cream/25"
              role="group"
              aria-label="Preview language switcher"
            >
              <button
                type="button"
                onClick={() => setPreviewLocale("en")}
                className={`px-2.5 py-0.5 text-[11px] font-semibold tracking-wider transition-colors cursor-pointer ${
                  previewLocale === "en"
                    ? "bg-ek-cream text-ek-ink"
                    : "text-ek-cream/80 hover:text-white"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setPreviewLocale("np")}
                className={`px-2.5 py-0.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                  previewLocale === "np"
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

      {/* Main Masthead */}
      <header className="sticky top-0 z-30 bg-ek-cream/95 backdrop-blur-sm border-b border-ek-line">
        <Container size="wide" className="flex items-center justify-between gap-4 py-4">
          <div className="flex flex-col gap-1">
            <EarthKathaLogo variant="wordmark" tone="light" size="md" />
            <p className="text-xs text-ek-muted hidden sm:block">
              {previewLocale === "en" ? BRAND.tagline.en : BRAND.tagline.np}
            </p>
          </div>
          <nav
            aria-label="Planned navigation taxonomy"
            className="hidden xl:flex items-center gap-5 text-[13px] font-medium text-ek-ink/85"
          >
            {PRIMARY_NAV.slice(0, 8).map((item) => (
              <span
                key={item.key}
                className="border-b-2 border-transparent py-1 text-ek-muted/90 whitespace-nowrap"
                title="Route ships in Phase 2"
              >
                {item.label[previewLocale]}
              </span>
            ))}
          </nav>
          <Badge variant="gold" className="shrink-0">
            {previewLocale === "en" ? "Design System v1" : "डिजाइन प्रणाली १"}
          </Badge>
        </Container>
      </header>

      <main id="main-content" className="flex-1">
        {/* Hero Banner */}
        <section className="py-12 sm:py-16 lg:py-20 border-b border-ek-line bg-ek-white">
          <Container>
            <Reveal>
              <div className="flex flex-wrap items-center gap-2.5 mb-5">
                <Badge variant="breaking">
                  {previewLocale === "en" ? "Brand Foundation" : "ब्रान्ड आधारशिला"}
                </Badge>
                <Badge variant="category">
                  {previewLocale === "en" ? "Nepal · Global" : "नेपाल · विश्व"}
                </Badge>
              </div>
              <h1
                className={`text-fluid-hero font-bold text-ek-ink max-w-4xl ${
                  previewLocale === "np" ? "font-np-display" : "font-editorial"
                }`}
              >
                {previewLocale === "en"
                  ? "Stories that connect our world."
                  : "विश्वका कथा, सत्यका आवाज।"}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-ek-muted max-w-2xl leading-relaxed">
                {previewLocale === "en"
                  ? BRAND.positioning.en
                  : BRAND.positioning.np}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#logo-system">
                  <Button variant="primary">
                    {previewLocale === "en" ? "Inspect Logo System" : "लोगो प्रणाली हेर्नुहोस्"}
                  </Button>
                </a>
                <a href="#typography">
                  <Button variant="outline">
                    {previewLocale === "en" ? "Bilingual Typography" : "द्विभाषी फन्टहरू"}
                  </Button>
                </a>
                <a href="#roadmap">
                  <Button variant="ghost">
                    {previewLocale === "en" ? "8-Phase Roadmap" : "८-चरण योजना"}
                  </Button>
                </a>
              </div>
            </Reveal>
          </Container>
        </section>

        {/* Logo System */}
        <section id="logo-system" className="py-14 sm:py-16 border-b border-ek-line">
          <Container>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ek-red">
                  01 · Brand Identity
                </p>
                <h2 className="mt-1 text-fluid-h2 font-editorial font-bold text-ek-ink">
                  Wordmark &amp; Monogram System
                </h2>
              </div>
              <p className="text-sm text-ek-muted max-w-md">
                Minimal editorial broadsheet identity without generic globe icons. Vector SVGs saved in{" "}
                <code className="text-xs bg-ek-surface-warm px-1.5 py-0.5 text-ek-ink">public/brand/</code>.
              </p>
            </div>
            <EditorialRule accent="red" className="mb-8" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* Light background */}
              <div className="bg-ek-white border border-ek-line p-8 flex flex-col justify-between gap-6">
                <div className="min-h-[4rem] flex items-center">
                  <EarthKathaLogo variant="wordmark" tone="light" size="md" />
                </div>
                <div className="flex items-center justify-between text-xs text-ek-muted border-t border-ek-line pt-3">
                  <span>Primary Horizontal (Light)</span>
                  <span className="font-mono">#142B35</span>
                </div>
              </div>

              {/* Dark background */}
              <div className="bg-ek-ink border border-ek-ink p-8 flex flex-col justify-between gap-6">
                <div className="min-h-[4rem] flex items-center">
                  <EarthKathaLogo variant="wordmark" tone="dark" size="md" />
                </div>
                <div className="flex items-center justify-between text-xs text-ek-cream/70 border-t border-ek-cream/15 pt-3">
                  <span>Primary Horizontal (Dark)</span>
                  <span className="font-mono">#F5F1E8</span>
                </div>
              </div>

              {/* Monochrome */}
              <div className="bg-ek-cream border border-ek-line-strong p-8 flex flex-col justify-between gap-6">
                <div className="min-h-[4rem] flex items-center">
                  <EarthKathaLogo variant="wordmark" tone="mono" size="md" />
                </div>
                <div className="flex items-center justify-between text-xs text-ek-muted border-t border-ek-line pt-3">
                  <span>Monochrome Print Variant</span>
                  <span className="font-mono">#20282D</span>
                </div>
              </div>

              {/* Compact */}
              <div className="bg-ek-white border border-ek-line p-8 flex flex-col justify-between gap-6">
                <div className="min-h-[4rem] flex items-center gap-6 flex-wrap">
                  <EarthKathaLogo variant="compact" tone="light" />
                </div>
                <div className="flex items-center justify-between text-xs text-ek-muted border-t border-ek-line pt-3">
                  <span>Compact Mobile / Sticky Header</span>
                  <span>216×48</span>
                </div>
              </div>

              {/* Emblems */}
              <div className="bg-ek-white border border-ek-line p-8 flex flex-col justify-between gap-6 md:col-span-2 lg:col-span-2">
                <div className="min-h-[4rem] flex items-center gap-6 sm:gap-8 flex-wrap">
                  <div className="flex flex-col items-center gap-2">
                    <EarthKathaEmblem tone="light" size="xl" />
                    <span className="text-[11px] text-ek-muted">Primary E</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 p-2 bg-ek-ink">
                    <EarthKathaEmblem tone="dark" size="xl" />
                    <span className="text-[11px] text-ek-cream/80">Inverted E</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <EarthKathaEmblem tone="mono" size="xl" className="text-ek-text" />
                    <span className="text-[11px] text-ek-muted">Mono E</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="h-16 w-16 flex items-center justify-center bg-ek-cream border border-ek-line">
                      <EarthKathaEmblem tone="light" size="sm" />
                    </div>
                    <span className="text-[11px] text-ek-muted">Favicon (32px)</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-ek-muted border-t border-ek-line pt-3">
                  <span>Standalone E Emblem &amp; Favicon System</span>
                  <span>Social · Video Watermark · App Icon</span>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Color Palette */}
        <section id="colors" className="py-14 sm:py-16 border-b border-ek-line bg-ek-white">
          <Container>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ek-red">
              02 · Palette Discipline
            </p>
            <h2 className="mt-1 text-fluid-h2 font-editorial font-bold text-ek-ink mb-6">
              Official Brand Colours
            </h2>
            <EditorialRule accent="gold" className="mb-8" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {COLOR_TOKENS.map((swatch) => (
                <div key={swatch.hex} className="border border-ek-line bg-ek-cream flex flex-col">
                  <div
                    className={`h-24 p-4 flex items-end justify-between ${swatch.textOn}`}
                    style={{ backgroundColor: swatch.hex }}
                  >
                    <span className="font-mono text-xs font-semibold">{swatch.hex}</span>
                    <span className="text-[10px] uppercase tracking-widest opacity-80">Token</span>
                  </div>
                  <div className="p-4 flex-1 flex flex-col gap-1.5 bg-ek-white">
                    <h3 className="text-sm font-semibold text-ek-ink">{swatch.name}</h3>
                    <code className="text-[11px] text-ek-red">{swatch.token}</code>
                    <p className="text-xs text-ek-muted leading-relaxed mt-1">{swatch.usage}</p>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Bilingual Typography */}
        <section id="typography" className="py-14 sm:py-16 border-b border-ek-line">
          <Container>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ek-red">
              03 · Bilingual Typography
            </p>
            <h2 className="mt-1 text-fluid-h2 font-editorial font-bold text-ek-ink mb-6">
              English &amp; Devanagari Pairing
            </h2>
            <EditorialRule accent="ink" className="mb-8" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* English Specimen */}
              <article className="bg-ek-white border border-ek-line p-6 sm:p-8 flex flex-col gap-4" data-locale="en">
                <div className="flex items-center justify-between gap-2 border-b border-ek-line pb-3">
                  <span className="text-xs font-semibold uppercase tracking-widest text-ek-ink">
                    English Editorial
                  </span>
                  <span className="text-[11px] text-ek-muted">Playfair Display + Inter</span>
                </div>
                <Badge variant="sample" className="self-start">
                  Sample Specimen — Not a Real Report
                </Badge>
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-ek-ink">
                  Himalayan Infrastructure Enters a New Era of Regional Trade
                </h3>
                <p className="editorial-prose text-ek-text/90">
                  Designed for long-form readability across phones, tablets, and ultrawide
                  monitors, maintaining a comfortable 68-character measure with generous vertical
                  rhythm and restrained contrast.
                </p>
                <p className="text-xs text-ek-muted">
                  By Editorial Design Desk · 4 min read · Kathmandu, Nepal
                </p>
              </article>

              {/* Nepali Specimen */}
              <article className="bg-ek-white border border-ek-line p-6 sm:p-8 flex flex-col gap-4" data-locale="np">
                <div className="flex items-center justify-between gap-2 border-b border-ek-line pb-3">
                  <span className="text-xs font-semibold uppercase tracking-widest text-ek-ink">
                    नेपाली सम्पादकीय
                  </span>
                  <span className="text-[11px] text-ek-muted">Noto Serif + Sans Devanagari</span>
                </div>
                <Badge variant="sample" className="self-start">
                  नमूना पाठ — वास्तविक समाचार होइन
                </Badge>
                <h3 className="font-np-display text-2xl sm:text-[1.75rem] font-bold text-ek-ink">
                  विश्वका कथा, सत्यका आवाज — स्पष्ट देवनागरी पठन अनुभव
                </h3>
                <p className="editorial-prose text-ek-text/90">
                  नेपाली भाषाका अक्षर र मात्राहरू साना मोबाइल स्क्रिनदेखि ठूला ४के मनिटरसम्म स्पष्ट,
                  सन्तुलित र आँखालाई आरामदायी हुने गरी तयार पारिएको छ।
                </p>
                <p className="text-xs text-ek-muted">
                  सम्पादकीय डिजाइन डेस्क · ४ मिनेट पढ्ने · काठमाडौं, नेपाल
                </p>
              </article>
            </div>
          </Container>
        </section>

        {/* UI Primitives & Architecture Check */}
        <section className="py-14 sm:py-16 border-b border-ek-line bg-ek-white">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ek-red">
                  04 · Core UI Primitives
                </p>
                <h2 className="mt-1 text-fluid-h2 font-editorial font-bold text-ek-ink mb-6">
                  Controls, Badges &amp; Disclosure Labels
                </h2>
                <div className="flex flex-wrap gap-3 mb-6">
                  <Button variant="primary">Primary Action</Button>
                  <Button variant="accent">Breaking Alert</Button>
                  <Button variant="outline">Secondary Action</Button>
                  <Button variant="ghost">Ghost Link</Button>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <Badge variant="breaking">Breaking</Badge>
                  <Badge variant="category">World</Badge>
                  <Badge variant="category">Nepal</Badge>
                  <Badge variant="gold">Featured</Badge>
                  <Badge variant="sponsored">Sponsored Content</Badge>
                  <Badge variant="sample">Sample Content</Badge>
                </div>
              </div>

              <div className="bg-ek-cream border border-ek-line p-6 flex flex-col gap-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-ek-ink flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-ek-red" />
                  Foundation Guarantees
                </h3>
                <ul className="space-y-2.5 text-sm text-ek-text/90">
                  <li className="flex items-start gap-2">
                    <MonitorSmartphone className="h-4 w-4 mt-0.5 text-ek-ink shrink-0" />
                    <span>Fluid 320px → 2560px+ layout with zero horizontal overflow.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Sparkles className="h-4 w-4 mt-0.5 text-ek-ink shrink-0" />
                    <span>Motion animations honoring <code className="text-xs">prefers-reduced-motion</code>.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ShieldCheck className="h-4 w-4 mt-0.5 text-ek-ink shrink-0" />
                    <span>Strict env isolation &amp; security headers active in <code className="text-xs">next.config.ts</code>.</span>
                  </li>
                </ul>
              </div>
            </div>
          </Container>
        </section>

        {/* Roadmap */}
        <section id="roadmap" className="py-14 sm:py-16">
          <Container>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ek-red">
              05 · Controlled Delivery
            </p>
            <h2 className="mt-1 text-fluid-h2 font-editorial font-bold text-ek-ink mb-6">
              Implementation Roadmap
            </h2>
            <EditorialRule accent="ink" className="mb-8" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {ROADMAP.map((item) => (
                <div
                  key={item.phase}
                  className={`flex items-start gap-3 p-4 border ${
                    item.status === "complete"
                      ? "bg-ek-ink text-ek-cream border-ek-ink"
                      : item.status === "next"
                        ? "bg-ek-white text-ek-ink border-ek-red"
                        : "bg-ek-white/70 text-ek-muted border-ek-line"
                  }`}
                >
                  {item.status === "complete" ? (
                    <CheckCircle2 className="h-5 w-5 text-ek-gold shrink-0 mt-0.5" />
                  ) : (
                    <CircleDashed
                      className={`h-5 w-5 shrink-0 mt-0.5 ${
                        item.status === "next" ? "text-ek-red" : "text-ek-muted/60"
                      }`}
                    />
                  )}
                  <div className="min-w-0">
                    <p
                      className={`text-[11px] font-semibold uppercase tracking-[0.1em] ${
                        item.status === "complete"
                          ? "text-ek-gold"
                          : item.status === "next"
                            ? "text-ek-red"
                            : "text-ek-muted"
                      }`}
                    >
                      {item.phase}{" "}
                      {item.status === "complete"
                        ? "· Active Foundation"
                        : item.status === "next"
                          ? "· Up Next"
                          : ""}
                    </p>
                    <p className="text-sm font-medium mt-0.5">{item.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-ek-ink text-ek-cream py-10 border-t border-ek-gold/30">
        <Container className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-2">
            <EarthKathaLogo variant="compact" tone="dark" />
            <p className="text-xs text-ek-cream/70">
              {BRAND.tagline.en} · {BRAND.tagline.np}
            </p>
          </div>
          <p className="text-xs text-ek-cream/60">
            © {new Date().getFullYear()} {BRAND.name} ({BRAND.domain}). Phase 1 Design System Foundation.
          </p>
        </Container>
      </footer>
    </div>
  );
}
