import { DEMO_SPONSORED_CAMPAIGNS } from "@/features/admin/demo-store";

export default function AdminSponsoredPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-ek-red">Monetization</p>
        <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-ek-ink mt-1">
          Sponsored Content Campaigns
        </h1>
        <p className="text-xs text-ek-muted mt-1">
          All sponsored stories display mandatory public disclosure labels.
        </p>
      </div>

      <div className="bg-ek-white border border-ek-line overflow-x-auto">
        <table className="w-full text-sm min-w-[680px]">
          <thead>
            <tr className="border-b border-ek-line bg-[#FAF9F7] text-left text-[11px] uppercase tracking-wider text-ek-muted">
              <th className="py-3 px-4">Campaign</th>
              <th className="py-3 px-4">Advertiser</th>
              <th className="py-3 px-4">Schedule</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Sample Clicks</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ek-line">
            {DEMO_SPONSORED_CAMPAIGNS.map((c) => (
              <tr key={c.id}>
                <td className="py-3 px-4 font-semibold text-ek-ink">{c.campaignName}</td>
                <td className="py-3 px-4 text-xs text-ek-muted">{c.advertiserName}</td>
                <td className="py-3 px-4 text-xs font-mono text-ek-muted">
                  {c.startsAt} → {c.endsAt}
                </td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-ek-gold/30 text-ek-ink border border-ek-gold">
                    {c.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-right font-mono font-semibold">{c.clickCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
