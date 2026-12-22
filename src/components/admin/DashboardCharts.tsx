"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface CategoryMetric {
  name: string;
  views: number;
  articles: number;
}

const PIE_COLORS = ["#142B35", "#B94B3A", "#D5B77A", "#3B5966", "#6B7479", "#8E4B3E"];

export function DashboardCharts({
  categoryMetrics,
  statusBreakdown,
}: {
  categoryMetrics: CategoryMetric[];
  statusBreakdown: { name: string; value: number }[];
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Readership by Category */}
      <div className="lg:col-span-8 bg-ek-white border border-ek-line p-5">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-sm font-bold text-ek-ink uppercase tracking-wider">
              Sample Readership by Category
            </h2>
            <p className="text-xs text-ek-muted mt-0.5">
              Aggregated from demo dataset — switches to live Supabase views in Phase 4.
            </p>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider bg-ek-cream text-ek-muted px-2 py-0.5 border border-ek-line">
            Demo Data
          </span>
        </div>

        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryMetrics} margin={{ top: 8, right: 8, left: 0, bottom: 16 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(20,43,53,0.08)" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: "#6B7479" }}
                axisLine={{ stroke: "rgba(20,43,53,0.15)" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#6B7479" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#142B35",
                  border: "none",
                  color: "#F5F1E8",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="views" name="Sample Views" fill="#142B35" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Article Workflow Distribution */}
      <div className="lg:col-span-4 bg-ek-white border border-ek-line p-5 flex flex-col">
        <h2 className="text-sm font-bold text-ek-ink uppercase tracking-wider">
          Workflow Status
        </h2>
        <p className="text-xs text-ek-muted mt-0.5 mb-3">
          Distribution across editorial pipeline
        </p>

        <div className="h-[210px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statusBreakdown}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={48}
                outerRadius={78}
                paddingAngle={3}
              >
                {statusBreakdown.map((_, idx) => (
                  <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#142B35",
                  border: "none",
                  color: "#F5F1E8",
                  fontSize: "12px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <ul className="mt-auto grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs pt-2 border-t border-ek-line">
          {statusBreakdown.map((entry, idx) => (
            <li key={entry.name} className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-ek-muted truncate">
                <span
                  className="h-2.5 w-2.5 shrink-0"
                  style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                />
                {entry.name}
              </span>
              <span className="font-semibold text-ek-ink tabular-nums">{entry.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
