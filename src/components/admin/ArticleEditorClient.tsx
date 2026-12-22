"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  Eye,
  Image as ImageIcon,
  Save,
  Send,
  Sparkles,
  X,
  Youtube,
} from "lucide-react";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { useAdminUi } from "@/components/admin/ToastProvider";
import { Badge } from "@/components/ui/Badge";
import { getAllAuthors, getCategories, getGalleryItems } from "@/features/articles/repository";
import { calculateReadingTime, formatReadingTime, slugify } from "@/lib/utils";
import type { Article, ArticleStatus, Locale } from "@/types/editorial";

interface TranslationFormState {
  headline: string;
  subheadline: string;
  summary: string;
  bodyHtml: string;
  slug: string;
  seoTitle: string;
  seoDescription: string;
}

export function ArticleEditorClient({
  initialArticle,
  draftKey,
}: {
  initialArticle?: Article;
  draftKey: string;
}) {
  const { notify, confirm } = useAdminUi();
  const categories = getCategories();
  const authors = getAllAuthors();
  const mediaLibrary = getGalleryItems();

  const [activeLocale, setActiveLocale] = useState<Locale>("en");
  const [previewLocale, setPreviewLocale] = useState<Locale>("en");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [mediaModalOpen, setMediaModalOpen] = useState(false);
  const [autosaveNote, setAutosaveNote] = useState("");

  const [en, setEn] = useState<TranslationFormState>(() => ({
    headline: initialArticle?.translations.en?.headline ?? "",
    subheadline: initialArticle?.translations.en?.subheadline ?? "",
    summary: initialArticle?.translations.en?.summary ?? "",
    bodyHtml: initialArticle?.translations.en?.bodyHtml ?? "",
    slug: initialArticle?.translations.en?.slug ?? "",
    seoTitle: initialArticle?.translations.en?.seoTitle ?? "",
    seoDescription: initialArticle?.translations.en?.seoDescription ?? "",
  }));

  const [np, setNp] = useState<TranslationFormState>(() => ({
    headline: initialArticle?.translations.np?.headline ?? "",
    subheadline: initialArticle?.translations.np?.subheadline ?? "",
    summary: initialArticle?.translations.np?.summary ?? "",
    bodyHtml: initialArticle?.translations.np?.bodyHtml ?? "",
    slug: initialArticle?.translations.np?.slug ?? "",
    seoTitle: initialArticle?.translations.np?.seoTitle ?? "",
    seoDescription: initialArticle?.translations.np?.seoDescription ?? "",
  }));

  const [categorySlug, setCategorySlug] = useState(initialArticle?.categorySlug ?? "nepal");
  const [authorId, setAuthorId] = useState(initialArticle?.authorId ?? authors[0]?.id ?? "auth-1");
  const [tagsText, setTagsText] = useState(initialArticle?.tagSlugs.join(", ") ?? "nepal, sample");
  const [status, setStatus] = useState<ArticleStatus>(initialArticle?.status ?? "draft");
  const [isBreaking, setIsBreaking] = useState(initialArticle?.isBreaking ?? false);
  const [isFeatured, setIsFeatured] = useState(initialArticle?.isFeatured ?? false);
  const [isSponsored, setIsSponsored] = useState(initialArticle?.isSponsored ?? false);
  const [scheduledAt, setScheduledAt] = useState(initialArticle?.scheduledAt?.slice(0, 16) ?? "");
  const [featuredImageUrl, setFeaturedImageUrl] = useState(initialArticle?.featuredImage?.url ?? "/demo/kathmandu-hero.jpg");
  const [imageCaption, setImageCaption] = useState(initialArticle?.featuredImage?.caption?.en ?? "");
  const [imageCredit, setImageCredit] = useState(initialArticle?.featuredImage?.credit ?? "EarthKatha Photo Desk");
  const [videoUrl, setVideoUrl] = useState(initialArticle?.videoUrl ?? "");

  // Autosave to localStorage every time content changes
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        localStorage.setItem(
          `ek_cms_draft_${draftKey}`,
          JSON.stringify({
            en,
            np,
            categorySlug,
            authorId,
            tagsText,
            isBreaking,
            isFeatured,
            isSponsored,
            featuredImageUrl,
            imageCaption,
            imageCredit,
            videoUrl,
            savedAt: new Date().toISOString(),
          }),
        );
        setAutosaveNote(`Autosaved ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`);
      } catch {
        // Storage unavailable
      }
    }, 900);
    return () => window.clearTimeout(timer);
  }, [
    draftKey,
    en,
    np,
    categorySlug,
    authorId,
    tagsText,
    isBreaking,
    isFeatured,
    isSponsored,
    featuredImageUrl,
    imageCaption,
    imageCredit,
    videoUrl,
  ]);

  const current = activeLocale === "en" ? en : np;
  const updateCurrent = (patch: Partial<TranslationFormState>) => {
    if (activeLocale === "en") setEn((prev) => ({ ...prev, ...patch }));
    else setNp((prev) => ({ ...prev, ...patch }));
  };

  const handleAction = (nextStatus: ArticleStatus, label: string) => {
    if (!en.headline.trim() && !np.headline.trim()) {
      notify("Add at least an English or Nepali headline first.", "error");
      return;
    }
    if (nextStatus === "published") {
      confirm({
        title: "Publish Article (Demo Preview)?",
        description:
          "In demo CMS mode, status updates locally in your browser. Connecting Supabase (Phase 4) persists publications live to earthkatha.com.",
        confirmLabel: "Publish Preview",
        onConfirm: () => {
          setStatus(nextStatus);
          notify(`Article marked as "${label}" (demo preview).`, "success");
        },
      });
      return;
    }
    setStatus(nextStatus);
    notify(`Article saved as "${label}".`, "success");
  };

  const previewData = previewLocale === "en" ? en : np;
  const selectedCategory = categories.find((c) => c.slug === categorySlug);
  const selectedAuthor = authors.find((a) => a.id === authorId);

  return (
    <div className="flex flex-col gap-6">
      {/* Top Action Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-ek-line">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/admin/articles"
            className="p-2 border border-ek-line bg-ek-white hover:border-ek-ink text-ek-ink shrink-0"
            aria-label="Back to articles"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div className="min-w-0">
            <h1 className="font-editorial text-xl sm:text-2xl font-bold text-ek-ink truncate">
              {initialArticle ? "Edit Bilingual Article" : "Create Bilingual Article"}
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-xs text-ek-muted mt-0.5">
              <span className="uppercase font-bold tracking-wider text-ek-ink">
                Status: {status.replace("_", " ")}
              </span>
              {autosaveNote && <span>· {autosaveNote}</span>}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setPreviewLocale(activeLocale);
              setPreviewOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold border border-ek-line-strong bg-ek-white text-ek-ink hover:border-ek-ink cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" />
            Preview
          </button>
          <button
            type="button"
            onClick={() => handleAction("draft", "Draft")}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold border border-ek-line-strong bg-ek-white text-ek-ink hover:border-ek-ink cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            Save Draft
          </button>
          <button
            type="button"
            onClick={() => handleAction("pending_review", "Pending Review")}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold border border-ek-gold bg-ek-gold/25 text-ek-ink hover:bg-ek-gold/40 cursor-pointer"
          >
            <Send className="h-3.5 w-3.5" />
            Submit for Review
          </button>
          <button
            type="button"
            onClick={() => handleAction("published", "Published")}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-ek-red text-white hover:bg-[#9c3b2c] cursor-pointer"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            Publish
          </button>
        </div>
      </div>

      {/* Main Two-Column Editor */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Bilingual Writing Area */}
        <div className="xl:col-span-8 flex flex-col gap-5">
          {/* Language Tabs */}
          <div className="flex border-b border-ek-line-strong bg-ek-white">
            <button
              type="button"
              onClick={() => setActiveLocale("en")}
              className={`flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors cursor-pointer ${
                activeLocale === "en"
                  ? "border-ek-red text-ek-red bg-ek-cream/40"
                  : "border-transparent text-ek-muted hover:text-ek-ink"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${en.headline.trim() ? "bg-emerald-600" : "bg-ek-line-strong"}`}
              />
              English Edition
            </button>
            <button
              type="button"
              onClick={() => setActiveLocale("np")}
              className={`flex items-center gap-2 px-5 py-3 text-xs font-bold border-b-2 transition-colors cursor-pointer ${
                activeLocale === "np"
                  ? "border-ek-red text-ek-red bg-ek-cream/40"
                  : "border-transparent text-ek-muted hover:text-ek-ink"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${np.headline.trim() ? "bg-emerald-600" : "bg-ek-line-strong"}`}
              />
              नेपाली संस्करण
            </button>
            <span className="ml-auto hidden sm:flex items-center pr-4 text-[11px] text-ek-muted">
              {formatReadingTime(calculateReadingTime(current.bodyHtml, activeLocale), activeLocale)}
            </span>
          </div>

          <div className="bg-ek-white border border-ek-line p-5 sm:p-6 flex flex-col gap-4" data-locale={activeLocale}>
            <label className="flex flex-col gap-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-ek-muted">
                {activeLocale === "np" ? "नेपाली शीर्षक *" : "Headline *"}
              </span>
              <input
                type="text"
                value={current.headline}
                onChange={(e) => updateCurrent({ headline: e.target.value })}
                placeholder={
                  activeLocale === "np"
                    ? "समाचारको प्रमुख शीर्षक लेख्नुहोस्…"
                    : "Enter a crisp, accurate editorial headline…"
                }
                className={`px-4 py-3 text-lg sm:text-xl font-bold border border-ek-line-strong focus:outline-none focus:border-ek-red ${
                  activeLocale === "np" ? "font-np-display" : "font-editorial"
                }`}
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-ek-muted">
                {activeLocale === "np" ? "उपशीर्षक" : "Subheadline"}
              </span>
              <input
                type="text"
                value={current.subheadline}
                onChange={(e) => updateCurrent({ subheadline: e.target.value })}
                placeholder={activeLocale === "np" ? "वैकल्पिक उपशीर्षक…" : "Optional deck / subheadline…"}
                className="px-3.5 py-2 text-sm border border-ek-line focus:outline-none focus:border-ek-red"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-ek-muted">
                {activeLocale === "np" ? "सारांश" : "Summary / Excerpt"}
              </span>
              <textarea
                rows={2}
                value={current.summary}
                onChange={(e) => updateCurrent({ summary: e.target.value })}
                placeholder={
                  activeLocale === "np"
                    ? "गृहपृष्ठ कार्ड र खोज नतिजामा देखिने छोटो सारांश…"
                    : "Concise summary shown on homepage cards and social previews…"
                }
                className="px-3.5 py-2 text-sm border border-ek-line focus:outline-none focus:border-ek-red resize-y"
              />
            </label>

            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-ek-muted">
                {activeLocale === "np" ? "समाचार सामग्री" : "Article Body"}
              </span>
              <RichTextEditor
                value={current.bodyHtml}
                onChange={(html) => updateCurrent({ bodyHtml: html })}
                locale={activeLocale}
                placeholder={
                  activeLocale === "np"
                    ? "पूर्ण समाचार यहाँ लेख्नुहोस्…"
                    : "Write your verified news report here…"
                }
              />
            </div>

            {/* URL Slug + SEO Panel */}
            <div className="pt-4 border-t border-ek-line grid grid-cols-1 gap-3.5">
              <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-ek-ink inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-ek-red" />
                {activeLocale === "np" ? "URL Slug र SEO विवरण" : "URL Slug & SEO Metadata"}
              </h2>

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={current.slug}
                  onChange={(e) => updateCurrent({ slug: e.target.value })}
                  placeholder="article-url-slug"
                  className="flex-1 px-3 py-2 text-xs font-mono border border-ek-line focus:outline-none focus:border-ek-red"
                />
                <button
                  type="button"
                  onClick={() =>
                    updateCurrent({
                      slug: slugify(en.headline || current.headline || "earthkatha-story"),
                    })
                  }
                  className="px-3 py-2 text-xs font-semibold border border-ek-line-strong bg-ek-cream hover:bg-ek-surface-warm cursor-pointer shrink-0"
                >
                  Auto-Slug
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={current.seoTitle}
                  onChange={(e) => updateCurrent({ seoTitle: e.target.value })}
                  placeholder={activeLocale === "np" ? "SEO शीर्षक" : "SEO Title (max ~60 chars)"}
                  className="px-3 py-2 text-xs border border-ek-line focus:outline-none focus:border-ek-red"
                />
                <input
                  type="text"
                  value={current.seoDescription}
                  onChange={(e) => updateCurrent({ seoDescription: e.target.value })}
                  placeholder={activeLocale === "np" ? "SEO विवरण" : "SEO Meta Description (max ~155 chars)"}
                  className="px-3 py-2 text-xs border border-ek-line focus:outline-none focus:border-ek-red"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Media & Publishing Settings */}
        <aside className="xl:col-span-4 flex flex-col gap-5">
          {/* Featured Image */}
          <div className="bg-ek-white border border-ek-line p-5 flex flex-col gap-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-ek-ink inline-flex items-center gap-2">
              <ImageIcon className="h-4 w-4 text-ek-red" />
              Featured Image
            </h2>
            <div className="relative aspect-[16/10] w-full bg-ek-surface-warm overflow-hidden border border-ek-line">
              <Image
                src={featuredImageUrl}
                alt="Selected featured image"
                fill
                sizes="360px"
                className="object-cover"
              />
            </div>
            <button
              type="button"
              onClick={() => setMediaModalOpen(true)}
              className="w-full py-2 text-xs font-semibold border border-ek-line-strong hover:border-ek-ink bg-ek-cream cursor-pointer"
            >
              Choose from Media Library
            </button>
            <input
              type="text"
              value={imageCaption}
              onChange={(e) => setImageCaption(e.target.value)}
              placeholder="Image caption"
              className="px-3 py-2 text-xs border border-ek-line focus:outline-none focus:border-ek-red"
            />
            <input
              type="text"
              value={imageCredit}
              onChange={(e) => setImageCredit(e.target.value)}
              placeholder="Photo credit / source"
              className="px-3 py-2 text-xs border border-ek-line focus:outline-none focus:border-ek-red"
            />
          </div>

          {/* YouTube Embed */}
          <div className="bg-ek-white border border-ek-line p-5 flex flex-col gap-2.5">
            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-ek-ink inline-flex items-center gap-2">
              <Youtube className="h-4 w-4 text-ek-red" />
              Video Attachment
            </h2>
            <input
              type="url"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="px-3 py-2 text-xs border border-ek-line focus:outline-none focus:border-ek-red"
            />
          </div>

          {/* Editorial Settings */}
          <div className="bg-ek-white border border-ek-line p-5 flex flex-col gap-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-ek-ink">
              Publishing Settings
            </h2>

            <label className="flex flex-col gap-1 text-xs font-semibold text-ek-muted">
              Category
              <select
                value={categorySlug}
                onChange={(e) => setCategorySlug(e.target.value)}
                className="px-3 py-2 text-sm font-normal text-ek-ink border border-ek-line-strong bg-ek-white"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.slug}>
                    {cat.name.en} ({cat.name.np})
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1 text-xs font-semibold text-ek-muted">
              Author
              <select
                value={authorId}
                onChange={(e) => setAuthorId(e.target.value)}
                className="px-3 py-2 text-sm font-normal text-ek-ink border border-ek-line-strong bg-ek-white"
              >
                {authors.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name.en}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1 text-xs font-semibold text-ek-muted">
              Tags (comma separated)
              <input
                type="text"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                className="px-3 py-2 text-xs font-normal text-ek-ink border border-ek-line-strong"
              />
            </label>

            <label className="flex flex-col gap-1 text-xs font-semibold text-ek-muted">
              <span className="inline-flex items-center gap-1.5">
                <CalendarClock className="h-3.5 w-3.5" />
                Schedule Date &amp; Time (NST)
              </span>
              <input
                type="datetime-local"
                value={scheduledAt}
                onChange={(e) => setScheduledAt(e.target.value)}
                className="px-3 py-2 text-xs font-normal text-ek-ink border border-ek-line-strong"
              />
            </label>

            {scheduledAt && (
              <button
                type="button"
                onClick={() => handleAction("scheduled", "Scheduled")}
                className="py-2 text-xs font-semibold bg-ek-ink text-ek-cream hover:bg-ek-ink/90 cursor-pointer"
              >
                Queue Scheduled Publish
              </button>
            )}

            <div className="pt-2 border-t border-ek-line flex flex-col gap-2.5 text-sm">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-ek-ink font-medium">Breaking News Ticker</span>
                <input
                  type="checkbox"
                  checked={isBreaking}
                  onChange={(e) => setIsBreaking(e.target.checked)}
                  className="accent-[#B94B3A] h-4 w-4"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-ek-ink font-medium">Featured Story</span>
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="accent-[#142B35] h-4 w-4"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-ek-ink font-medium">Sponsored Disclosure</span>
                <input
                  type="checkbox"
                  checked={isSponsored}
                  onChange={(e) => setIsSponsored(e.target.checked)}
                  className="accent-[#D5B77A] h-4 w-4"
                />
              </label>
            </div>
          </div>
        </aside>
      </div>

      {/* Media Picker Modal */}
      <AnimatePresence>
        {mediaModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-ek-ink/60"
              onClick={() => setMediaModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 bg-ek-white border border-ek-line-strong w-full max-w-3xl max-h-[85vh] overflow-y-auto p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-ek-line">
                <h2 className="font-editorial text-xl font-bold text-ek-ink">
                  Select Featured Image
                </h2>
                <button
                  type="button"
                  onClick={() => setMediaModalOpen(false)}
                  className="p-1.5 hover:bg-ek-cream cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {mediaLibrary.map((asset) => (
                  <button
                    key={asset.id}
                    type="button"
                    onClick={() => {
                      setFeaturedImageUrl(asset.url);
                      setImageCaption(asset.caption?.en ?? "");
                      setImageCredit(asset.credit ?? "EarthKatha");
                      setMediaModalOpen(false);
                      notify("Featured image updated.", "info");
                    }}
                    className={`group text-left border overflow-hidden cursor-pointer ${
                      featuredImageUrl === asset.url ? "border-ek-red ring-2 ring-ek-red/30" : "border-ek-line"
                    }`}
                  >
                    <div className="relative aspect-[16/10] bg-ek-surface-warm">
                      <Image src={asset.url} alt={asset.altText.en} fill sizes="240px" className="object-cover" />
                    </div>
                    <p className="p-2 text-[11px] font-medium text-ek-ink truncate">
                      {asset.storageKey}
                    </p>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Public-Parity Preview Modal */}
      <AnimatePresence>
        {previewOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-ek-ink/75"
              onClick={() => setPreviewOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="relative z-10 bg-ek-cream border border-ek-line-strong w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-2xl"
              data-locale={previewLocale}
            >
              <div className="sticky top-0 z-10 bg-ek-ink text-ek-cream px-5 py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-ek-gold">
                    Public Article Preview
                  </span>
                  <div className="inline-flex border border-ek-cream/30">
                    <button
                      type="button"
                      onClick={() => setPreviewLocale("en")}
                      className={`px-2.5 py-0.5 text-[11px] font-semibold cursor-pointer ${
                        previewLocale === "en" ? "bg-ek-cream text-ek-ink" : "text-ek-cream/80"
                      }`}
                    >
                      EN
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewLocale("np")}
                      className={`px-2.5 py-0.5 text-[11px] font-semibold cursor-pointer ${
                        previewLocale === "np" ? "bg-ek-cream text-ek-ink" : "text-ek-cream/80"
                      }`}
                    >
                      नेपाली
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  className="p-1 hover:text-ek-gold cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6 sm:p-10 bg-ek-white m-4 sm:m-6 border border-ek-line">
                <div className="flex flex-wrap gap-2 mb-4">
                  {isBreaking && <Badge variant="breaking">Breaking</Badge>}
                  {selectedCategory && <Badge variant="category">{selectedCategory.name[previewLocale]}</Badge>}
                  {isSponsored && <Badge variant="sponsored">Sponsored Content</Badge>}
                  <Badge variant="sample">Draft Preview</Badge>
                </div>

                <h1
                  className={`text-2xl sm:text-4xl font-bold text-ek-ink mb-3 ${
                    previewLocale === "np" ? "font-np-display" : "font-editorial"
                  }`}
                >
                  {previewData.headline || "(No headline entered for this language yet)"}
                </h1>
                {previewData.subheadline && (
                  <p className="text-base sm:text-lg text-ek-muted mb-5">{previewData.subheadline}</p>
                )}
                <p className="text-xs text-ek-muted pb-4 mb-6 border-b border-ek-line">
                  By <strong className="text-ek-ink">{selectedAuthor?.name[previewLocale]}</strong> ·{" "}
                  {formatReadingTime(calculateReadingTime(previewData.bodyHtml, previewLocale), previewLocale)}
                </p>
                <div className="relative aspect-[16/10] w-full mb-2 bg-ek-surface-warm">
                  <Image src={featuredImageUrl} alt={imageCaption || "Preview"} fill sizes="800px" className="object-cover" />
                </div>
                {imageCaption && (
                  <p className="text-xs text-ek-muted mb-6">
                    {imageCaption} {imageCredit ? `· ${imageCredit}` : ""}
                  </p>
                )}
                <div
                  className="editorial-prose ek-article-body text-ek-text"
                  dangerouslySetInnerHTML={{
                    __html: previewData.bodyHtml || "<p><em>No article body yet.</em></p>",
                  }}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
