import { DEMO_ACTIVITY_LOGS } from "@/features/admin/demo-store";
import { formatNepalDateTime } from "@/lib/utils";

export default function AdminLogsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-ek-red">Security</p>
        <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-ek-ink mt-1">
          Activity &amp; Audit Logs
        </h1>
      </div>

      <div className="bg-ek-white border border-ek-line overflow-x-auto">
        <table className="w-full text-sm min-w-[680px]">
          <thead>
            <tr className="border-b border-ek-line bg-[#FAF9F7] text-left text-[11px] uppercase tracking-wider text-ek-muted">
              <th className="py-3 px-4">Actor</th>
              <th className="py-3 px-4">Role</th>
              <th className="py-3 px-4">Action</th>
              <th className="py-3 px-4">Target</th>
              <th className="py-3 px-4">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ek-line">
            {DEMO_ACTIVITY_LOGS.map((log) => (
              <tr key={log.id}>
                <td className="py-3 px-4 font-semibold text-ek-ink">{log.actorName}</td>
                <td className="py-3 px-4 text-xs uppercase text-ek-muted">
                  {log.actorRole.replace("_", " ")}
                </td>
                <td className="py-3 px-4 text-xs text-ek-ink">{log.action}</td>
                <td className="py-3 px-4 text-xs font-mono text-ek-red">{log.targetLabel}</td>
                <td className="py-3 px-4 text-xs text-ek-muted">
                  {formatNepalDateTime(log.timestamp, "en")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
