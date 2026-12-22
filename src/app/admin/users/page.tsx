import { DEMO_USERS } from "@/features/admin/demo-store";
import { formatNepalDateTime } from "@/lib/utils";

const ROLE_DESC = [
  {
    role: "Super Admin",
    perms: "Full access: publishing, user/role management, ads, settings, security audit logs.",
  },
  {
    role: "Editor",
    perms: "Create/edit/review/publish articles, manage assigned categories & breaking/featured flags.",
  },
  {
    role: "Reporter",
    perms: "Create drafts, upload photos, submit for editorial review, track own article status.",
  },
];

export default function AdminUsersPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-ek-red">Security &amp; RBAC</p>
        <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-ek-ink mt-1">
          Users &amp; Roles
        </h1>
        <p className="text-xs text-ek-muted mt-1">
          Role enforcement is implemented at database (RLS) and server level in Phase 4.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {ROLE_DESC.map((item) => (
          <div key={item.role} className="bg-ek-white border border-ek-line p-4 border-t-2 border-t-ek-ink">
            <h2 className="text-sm font-bold text-ek-ink">{item.role}</h2>
            <p className="text-xs text-ek-muted mt-1.5 leading-relaxed">{item.perms}</p>
          </div>
        ))}
      </div>

      <div className="bg-ek-white border border-ek-line overflow-x-auto">
        <table className="w-full text-sm min-w-[640px]">
          <thead>
            <tr className="border-b border-ek-line bg-[#FAF9F7] text-left text-[11px] uppercase tracking-wider text-ek-muted">
              <th className="py-3 px-4">User</th>
              <th className="py-3 px-4">Email</th>
              <th className="py-3 px-4">Role</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Last Active</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ek-line">
            {DEMO_USERS.map((u) => (
              <tr key={u.id}>
                <td className="py-3 px-4 font-semibold text-ek-ink">{u.name}</td>
                <td className="py-3 px-4 text-xs text-ek-muted">{u.email}</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-ek-ink text-ek-cream">
                    {u.role.replace("_", " ")}
                  </span>
                </td>
                <td className="py-3 px-4 text-xs capitalize text-ek-ink">{u.status}</td>
                <td className="py-3 px-4 text-xs text-ek-muted">{formatNepalDateTime(u.lastActiveAt, "en")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
