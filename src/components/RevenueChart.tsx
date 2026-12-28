
import { useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { revenueDataByYear } from "../data/dashboardData";
import { useSettingsStore } from "../store/settingsStore";
import { formatCompactCurrency, formatCurrency } from "../utils/formatters";

export default function RevenueChart() {
  const [year, setYear] = useState<"2026" | "2025">("2026");
  const { settings } = useSettingsStore();
  const data = revenueDataByYear[year];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-slate-900 dark:text-white">
            Revenue Analytics
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Monthly revenue and expenses overview ({year})
          </p>
        </div>

        <select
          aria-label="Select year"
          value={year}
          onChange={(e) => setYear(e.target.value as "2026" | "2025")}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
        >
          <option value="2026">2026</option>
          <option value="2025">2025</option>
        </select>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
          >
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#94a3b8"
              opacity={0.2}
            />

            <XAxis
              dataKey="month"
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickMargin={12}
            />

            <YAxis
              tick={{ fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) =>
                formatCompactCurrency(Number(value), settings.currency)
              }
            />

            <Tooltip
              formatter={(value) =>
                formatCurrency(Number(value ?? 0), settings.currency)
              }
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #e2e8f0",
              }}
            />

            <Legend verticalAlign="top" height={35} />

            <Area
              type="monotone"
              dataKey="revenue"
              name="Revenue"
              stroke="#6366f1"
              strokeWidth={3}
              fill="url(#revenueGradient)"
            />

            <Area
              type="monotone"
              dataKey="expenses"
              name="Expenses"
              stroke="#06b6d4"
              strokeWidth={2}
              fill="url(#expenseGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
