"use client";

import { useState } from "react";
import { useAdminUi } from "@/components/admin/ToastProvider";
import { INITIAL_AD_PLACEMENTS } from "@/features/admin/demo-store";

export default function AdminAdsPage() {
  const { notify } = useAdminUi();
  const [placements, setPlacements] = useState(INITIAL_AD_PLACEMENTS);

  const toggle = (id: string) => {
    setPlacements((prev) =>
      prev.map((p) => (p.id === id ? { ...p, enabled: !p.enabled } : p)),
    );
    notify("Ad placement state updated (demo session).", "info");
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-ek-red">Monetization</p>
        <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-ek-ink mt-1">
          Advertisement Manager
        </h1>
        <p className="text-xs text-ek-muted mt-1">
          Configure responsive Google AdSense or direct placements. Persists to Supabase in Phase 6.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {placements.map((slot) => (
          <div key={slot.id} className="bg-ek-white border border-ek-line p-5 flex items-start justify-between gap-4">
            <div>
              <h2 className="text-sm font-bold text-ek-ink">{slot.label}</h2>
              <p className="text-xs font-mono text-ek-red mt-1">{slot.slotKey}</p>
              <p className="text-xs text-ek-muted mt-1">Sizes: {slot.dimensions}</p>
              <p className="text-[11px] uppercase tracking-wider text-ek-muted mt-1">
                Provider: {slot.provider}
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggle(slot.id)}
              className={`px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                slot.enabled
                  ? "bg-ek-ink text-ek-cream"
                  : "bg-ek-cream text-ek-muted border border-ek-line-strong"
              }`}
            >
              {slot.enabled ? "Enabled" : "Disabled"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
