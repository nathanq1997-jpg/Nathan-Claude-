"use client";

import { useMemo, useState } from "react";
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartLine } from "lucide-react";
import { buildBalanceChartData, type BalanceChartPoint } from "@/lib/chartData";
import { formatCurrency } from "@/lib/format";
import { formatMonthYear } from "@/lib/dates";
import type { ComparisonResult } from "@/lib/types";
import { Card, SectionHeading } from "./Card";

const STANDARD_COLOR = "#94a3b8";
const OVERPAYMENT_COLOR = "#059669";

function currencyTick(value: number): string {
  if (value >= 1000) return `£${Math.round(value / 1000)}k`;
  return `£${value}`;
}

function CustomTooltip({ active, payload, view }: { active?: boolean; payload?: { payload: BalanceChartPoint }[]; view: "balance" | "interest" }) {
  if (!active || !payload || !payload.length) return null;
  const point = payload[0].payload;

  if (view === "interest") {
    return (
      <div className="rounded-lg border border-slate-200 bg-white/95 p-3 text-xs shadow-lg backdrop-blur-sm dark:border-slate-600 dark:bg-slate-800/95">
        <p className="mb-1 font-semibold text-slate-700 dark:text-slate-200">{formatMonthYear(point.date)}</p>
        <p className="text-slate-500 dark:text-slate-400">
          Standard interest paid: <span className="font-medium text-slate-700 dark:text-slate-200">{formatCurrency(point.standardCumulativeInterest)}</span>
        </p>
        <p className="text-emerald-700 dark:text-emerald-400">
          With overpayments: <span className="font-medium">{formatCurrency(point.overpaymentCumulativeInterest)}</span>
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white/95 p-3 text-xs shadow-lg backdrop-blur-sm dark:border-slate-600 dark:bg-slate-800/95">
      <p className="mb-1 font-semibold text-slate-700 dark:text-slate-200">{formatMonthYear(point.date)}</p>
      <p className="text-slate-500 dark:text-slate-400">
        Standard balance: <span className="font-medium text-slate-700 dark:text-slate-200">{formatCurrency(point.standardBalance)}</span>
      </p>
      <p className="text-emerald-700 dark:text-emerald-400">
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

  const overpaymentKey = view === "balance" ? "overpaymentBalance" : "overpaymentCumulativeInterest";
  const standardKey = view === "balance" ? "standardBalance" : "standardCumulativeInterest";

  return (
    <Card>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <SectionHeading
          title={view === "balance" ? "Mortgage balance over time" : "Interest paid so far"}
          subtitle={view === "balance" ? "How quickly your balance reduces." : "Cumulative interest across the mortgage."}
          icon={ChartLine}
        />
        <div className="flex gap-1 rounded-full bg-slate-100 p-1 text-xs font-medium dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setView("balance")}
            className={`rounded-full px-3 py-1 ${view === "balance" ? "bg-white text-emerald-700 shadow-sm dark:bg-slate-700 dark:text-emerald-400" : "text-slate-500 dark:text-slate-400"}`}
          >
            Balance
          </button>
          <button
            type="button"
            onClick={() => setView("interest")}
            className={`rounded-full px-3 py-1 ${view === "interest" ? "bg-white text-emerald-700 shadow-sm dark:bg-slate-700 dark:text-emerald-400" : "text-slate-500 dark:text-slate-400"}`}
          >
            Interest paid
          </button>
        </div>
      </div>

      <div className="h-64 w-full sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 4, right: 8, left: -12, bottom: 0 }}>
            <defs>
              <linearGradient id="overpaymentFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={OVERPAYMENT_COLOR} stopOpacity={0.28} />
                <stop offset="100%" stopColor={OVERPAYMENT_COLOR} stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-slate-200 dark:stroke-slate-700" />
            <XAxis
              dataKey="date"
              tickFormatter={(d: string) => formatMonthYear(d).split(" ")[1]}
              minTickGap={40}
              tick={{ fontSize: 11 }}
              stroke="currentColor"
              className="text-slate-400"
            />
            <YAxis tickFormatter={currencyTick} tick={{ fontSize: 11 }} stroke="currentColor" className="text-slate-400" width={52} />
            <Tooltip
              content={<CustomTooltip view={view} />}
              cursor={{ stroke: "#94a3b8", strokeWidth: 1, strokeDasharray: "3 3" }}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} iconType="plainline" />
            <Line
              type="monotone"
              dataKey={standardKey}
              name="Standard repayment"
              stroke={STANDARD_COLOR}
              strokeWidth={2}
              strokeDasharray="5 3"
              dot={false}
              activeDot={{ r: 4 }}
              isAnimationActive={false}
            />
            <Area
              type="monotone"
              dataKey={overpaymentKey}
              name="With overpayments"
              stroke={OVERPAYMENT_COLOR}
              strokeWidth={2.5}
              fill="url(#overpaymentFill)"
              dot={false}
              activeDot={{ r: 4 }}
              isAnimationActive={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
