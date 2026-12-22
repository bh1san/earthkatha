import { DEMO_SUBSCRIBERS } from "@/features/admin/demo-store";

export default function AdminNewsletterPage() {
  const active = DEMO_SUBSCRIBERS.filter((s) => s.status === "subscribed").length;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-ek-red">Audience</p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-ek-ink mt-1">
            Newsletter Subscribers
          </h1>
        </div>
        <span className="text-xs font-semibold bg-ek-white border border-ek-line px-3 py-1.5">
          {active} Active (Demo List)
        </span>
      </div>

      <div className="bg-ek-white border border-ek-line overflow-x-auto">
        <table className="w-full text-sm min-w-[540px]">
          <thead>
            <tr className="border-b border-ek-line bg-[#FAF9F7] text-left text-[11px] uppercase tracking-wider text-ek-muted">
              <th className="py-3 px-4">Email</th>
              <th className="py-3 px-4">Edition</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Subscribed</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ek-line">
            {DEMO_SUBSCRIBERS.map((s) => (
              <tr key={s.id}>
                <td className="py-3 px-4 font-medium text-ek-ink">{s.email}</td>
                <td className="py-3 px-4 text-xs uppercase font-bold">{s.locale}</td>
                <td className="py-3 px-4 text-xs capitalize">{s.status}</td>
                <td className="py-3 px-4 text-xs font-mono text-ek-muted">{s.subscribedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
