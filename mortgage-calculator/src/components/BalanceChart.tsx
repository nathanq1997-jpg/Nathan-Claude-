"use client";

import { useMemo, useState } from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { buildBalanceChartData, type BalanceChartPoint } from "@/lib/chartData";
import { formatCurrency } from "@/lib/format";
import { formatMonthYear } from "@/lib/dates";
import type { ComparisonResult } from "@/lib/types";
import { Card, SectionHeading } from "./Card";

function currencyTick(value: number): string {
  if (value >= 1000) return `£${Math.round(value / 1000)}k`;
  return `£${value}`;
}

function CustomTooltip({ active, payload, view }: { active?: boolean; payload?: { payload: BalanceChartPoint }[]; view: "balance" | "interest" }) {
  if (!active || !payload || !payload.length) return null;
  const point = payload[0].payload;

  if (view === "interest") {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs shadow-lg dark:border-slate-600 dark:bg-slate-800">
        <p className="mb-1 font-semibold text-slate-700 dark:text-slate-200">{formatMonthYear(point.date)}</p>
        <p className="text-slate-500 dark:text-slate-400">
          Standard interest paid: <span className="font-medium text-slate-700 dark:text-slate-200">{formatCurrency(point.standardCumulativeInterest)}</span>
        </p>
        <p className="text-teal-700 dark:text-teal-400">
          With overpayments: <span className="font-medium">{formatCurrency(point.overpaymentCumulativeInterest)}</span>
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs shadow-lg dark:border-slate-600 dark:bg-slate-800">
      <p className="mb-1 font-semibold text-slate-700 dark:text-slate-200">{formatMonthYear(point.date)}</p>
      <p className="text-slate-500 dark:text-slate-400">
        Standard balance: <span className="font-medium text-slate-700 dark:text-slate-200">{formatCurrency(point.standardBalance)}</span>
      </p>
      <p className="text-teal-700 dark:text-teal-400">
        With overpayments: <span className="font-medium">{formatCurrency(point.overpaymentBalance)}</span>
      </p>
      <p className="mt-1 border-t border-slate-100 pt-1 text-slate-500 dark:border-slate-700 dark:text-slate-400">
        Difference: <span className="font-medium text-slate-700 dark:text-slate-200">{formatCurrency(point.difference)}</span>
      </p>
    </div>
  );
}

export function BalanceChart({ comparison }: { comparison: ComparisonResult }) {
  const [view, setView] = useState<"balance" | "interest">("balance");
  const data = useMemo(() => buildBalanceChartData(comparison), [comparison]);

  return (
    <Card>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <SectionHeading
          title={view === "balance" ? "Mortgage balance over time" : "Interest paid so far"}
          subtitle={view === "balance" ? "How quickly your balance reduces." : "Cumulative interest across the mortgage."}
        />
        <div className="flex gap-1 rounded-full bg-slate-100 p-1 text-xs font-medium dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setView("balance")}
            className={`rounded-full px-3 py-1 ${view === "balance" ? "bg-white text-teal-700 shadow-sm dark:bg-slate-700 dark:text-teal-400" : "text-slate-500 dark:text-slate-400"}`}
          >
            Balance
          </button>
          <button
            type="button"
            onClick={() => setView("interest")}
            className={`rounded-full px-3 py-1 ${view === "interest" ? "bg-white text-teal-700 shadow-sm dark:bg-slate-700 dark:text-teal-400" : "text-slate-500 dark:text-slate-400"}`}
          >
            Interest paid
          </button>
        </div>
      </div>

      <div className="h-64 w-full sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 4, right: 8, left: -12, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
            <XAxis
              dataKey="date"
              tickFormatter={(d: string) => formatMonthYear(d).split(" ")[1]}
              minTickGap={40}
              tick={{ fontSize: 11 }}
              stroke="currentColor"
              className="text-slate-400"
            />
            <YAxis tickFormatter={currencyTick} tick={{ fontSize: 11 }} stroke="currentColor" className="text-slate-400" width={52} />
            <Tooltip content={<CustomTooltip view={view} />} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            {view === "balance" ? (
              <>
                <Line
                  type="monotone"
                  dataKey="standardBalance"
                  name="Standard repayment"
                  stroke="#94a3b8"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="overpaymentBalance"
                  name="With overpayments"
                  stroke="#0d9488"
                  strokeWidth={2}
                  dot={false}
                />
              </>
            ) : (
              <>
                <Line
                  type="monotone"
                  dataKey="standardCumulativeInterest"
                  name="Standard repayment"
                  stroke="#94a3b8"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="overpaymentCumulativeInterest"
                  name="With overpayments"
                  stroke="#0d9488"
                  strokeWidth={2}
                  dot={false}
                />
              </>
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
