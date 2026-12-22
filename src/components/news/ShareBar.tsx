"use client";

import { useState } from "react";
import { Check, Link2, Mail, Share2 } from "lucide-react";
import type { UiDictionary } from "@/features/translations/dictionary";

interface ShareBarProps {
  title: string;
  dict: UiDictionary["article"];
}

export function ShareBar({ title, dict }: ShareBarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const openShare = (network: "x" | "facebook" | "linkedin" | "mail") => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(title);
    const targets = {
      x: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      mail: `mailto:?subject=${text}&body=${url}`,
    };
    window.open(targets[network], "_blank", "noopener,noreferrer");
  };

  return (
    <div className="flex flex-wrap items-center gap-2 py-3 border-y border-ek-line">
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-ek-muted mr-2">
        <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
        {dict.share}
      </span>
      <button
        type="button"
        onClick={() => openShare("x")}
        className="px-2.5 py-1 text-xs font-semibold border border-ek-line bg-ek-white hover:border-ek-ink transition-colors cursor-pointer"
      >
        X
      </button>
      <button
        type="button"
        onClick={() => openShare("facebook")}
        className="px-2.5 py-1 text-xs font-semibold border border-ek-line bg-ek-white hover:border-ek-ink transition-colors cursor-pointer"
      >
        Facebook
      </button>
      <button
        type="button"
        onClick={() => openShare("linkedin")}
        className="px-2.5 py-1 text-xs font-semibold border border-ek-line bg-ek-white hover:border-ek-ink transition-colors cursor-pointer"
      >
        LinkedIn
      </button>
      <button
        type="button"
        onClick={() => openShare("mail")}
        aria-label="Share by email"
        className="p-1.5 border border-ek-line bg-ek-white hover:border-ek-ink transition-colors cursor-pointer"
      >
        <Mail className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold border border-ek-line bg-ek-white hover:border-ek-red hover:text-ek-red transition-colors cursor-pointer ml-auto"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-ek-red" />
            {dict.linkCopied}
          </>
        ) : (
          <>
            <Link2 className="h-3.5 w-3.5" />
            {dict.copyLink}
          </>
        )}
      </button>
    </div>
  );
}
