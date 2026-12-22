"use client";

import { useState } from "react";
import { useAdminUi } from "@/components/admin/ToastProvider";
import { BRAND } from "@/features/translations/config";

export default function AdminSettingsPage() {
  const { notify } = useAdminUi();
  const [siteName, setSiteName] = useState<string>(BRAND.name);
  const [taglineEn, setTaglineEn] = useState<string>(BRAND.tagline.en);
  const [taglineNp, setTaglineNp] = useState<string>(BRAND.tagline.np);
  const [defaultLocale, setDefaultLocale] = useState<"en" | "np">("en");

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-ek-red">System</p>
        <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-ek-ink mt-1">
          Site Settings
        </h1>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          notify("Settings saved for demo preview session.", "success");
        }}
        className="bg-ek-white border border-ek-line p-6 flex flex-col gap-4"
      >
        <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-ek-muted">
          Publication Name
          <input
            type="text"
            value={siteName}
            onChange={(e) => setSiteName(e.target.value)}
            className="px-3.5 py-2.5 text-sm font-normal normal-case text-ek-ink border border-ek-line-strong"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-ek-muted">
          English Tagline
          <input
            type="text"
            value={taglineEn}
            onChange={(e) => setTaglineEn(e.target.value)}
            className="px-3.5 py-2.5 text-sm font-normal normal-case text-ek-ink border border-ek-line-strong"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-ek-muted">
          Nepali Tagline
          <input
            type="text"
            value={taglineNp}
            onChange={(e) => setTaglineNp(e.target.value)}
            className="px-3.5 py-2.5 text-sm font-normal normal-case text-ek-ink border border-ek-line-strong"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-ek-muted">
          Default Public Edition
          <select
            value={defaultLocale}
            onChange={(e) => setDefaultLocale(e.target.value === "np" ? "np" : "en")}
            className="px-3.5 py-2.5 text-sm font-normal normal-case text-ek-ink border border-ek-line-strong bg-ek-white"
          >
            <option value="en">English (/en)</option>
            <option value="np">नेपाली (/np)</option>
          </select>
        </label>
        <button
          type="submit"
          className="self-start px-5 py-2.5 bg-ek-ink text-ek-cream text-xs font-semibold uppercase tracking-wider hover:bg-ek-ink/90 cursor-pointer"
        >
          Save Configuration
        </button>
      </form>
    </div>
  );
}
