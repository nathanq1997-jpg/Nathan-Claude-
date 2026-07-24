"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Table2 } from "lucide-react";
import { formatMonthYear } from "@/lib/dates";
import { formatCurrency } from "@/lib/format";
import type { AmortisationRow } from "@/lib/types";
import { Card, SectionHeading } from "./Card";

interface YearlyRow {
  year: number;
  openingBalance: number;
  totalContractual: number;
  totalOverpayment: number;
  totalInterest: number;
  totalCapital: number;
  closingBalance: number;
}

function summariseByYear(schedule: AmortisationRow[]): YearlyRow[] {
  const years: YearlyRow[] = [];
  for (let i = 0; i < schedule.length; i += 12) {
    const chunk = schedule.slice(i, i + 12);
    years.push({
      year: years.length + 1,
      openingBalance: chunk[0].openingBalance,
      totalContractual: chunk.reduce((s, r) => s + r.contractualPayment, 0),
      totalOverpayment: chunk.reduce((s, r) => s + r.overpayment, 0),
      totalInterest: chunk.reduce((s, r) => s + r.interest, 0),
      totalCapital: chunk.reduce((s, r) => s + r.capitalRepaid, 0),
      closingBalance: chunk[chunk.length - 1].closingBalance,
    });
  }
  return years;
}

export function AmortisationTable({ schedule }: { schedule: AmortisationRow[] }) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"monthly" | "yearly">("yearly");
  const yearly = useMemo(() => summariseByYear(schedule), [schedule]);

  return (
    <Card>
      <button type="button" onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between text-left">
        <SectionHeading title="Monthly breakdown" subtitle="See exactly how each payment is applied." icon={Table2} />
        <ChevronDown size={18} className={`flex-none text-slate-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div>
          <div className="mb-3 flex gap-1 rounded-full bg-slate-100 p-1 text-xs font-medium w-fit dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setView("yearly")}
              className={`rounded-full px-3 py-1 ${view === "yearly" ? "bg-white text-emerald-700 shadow-sm dark:bg-slate-700 dark:text-emerald-400" : "text-slate-500 dark:text-slate-400"}`}
            >
              Yearly summary
            </button>
            <button
              type="button"
              onClick={() => setView("monthly")}
              className={`rounded-full px-3 py-1 ${view === "monthly" ? "bg-white text-emerald-700 shadow-sm dark:bg-slate-700 dark:text-emerald-400" : "text-slate-500 dark:text-slate-400"}`}
            >
              Monthly view
            </button>
          </div>

          <div className="max-h-96 overflow-auto rounded-lg border border-slate-100 dark:border-slate-700">
            <table className="w-full min-w-[560px] border-collapse text-xs">
              <thead className="sticky top-0 bg-slate-50 dark:bg-slate-900">
                <tr className="text-left text-slate-500 dark:text-slate-400">
                  <th className="py-2 px-2 font-medium">{view === "yearly" ? "Year" : "Month"}</th>
                  <th className="py-2 px-2 font-medium">Opening balance</th>
                  <th className="py-2 px-2 font-medium">Payment</th>
                  <th className="py-2 px-2 font-medium">Overpayment</th>
                  <th className="py-2 px-2 font-medium">Interest</th>
                  <th className="py-2 px-2 font-medium">Capital repaid</th>
                  <th className="py-2 px-2 font-medium">Closing balance</th>
                </tr>
              </thead>
              <tbody>
                {view === "yearly"
                  ? yearly.map((row) => (
                      <tr key={row.year} className="border-t border-slate-100 dark:border-slate-700">
                        <td className="py-1.5 px-2 font-medium text-slate-700 dark:text-slate-200">{row.year}</td>
                        <td className="py-1.5 px-2 tabular-nums text-slate-500 dark:text-slate-400">{formatCurrency(row.openingBalance)}</td>
                        <td className="py-1.5 px-2 tabular-nums text-slate-500 dark:text-slate-400">{formatCurrency(row.totalContractual)}</td>
                        <td className="py-1.5 px-2 tabular-nums text-emerald-700 dark:text-emerald-400">{formatCurrency(row.totalOverpayment)}</td>
                        <td className="py-1.5 px-2 tabular-nums text-slate-500 dark:text-slate-400">{formatCurrency(row.totalInterest)}</td>
                        <td className="py-1.5 px-2 tabular-nums text-slate-500 dark:text-slate-400">{formatCurrency(row.totalCapital)}</td>
                        <td className="py-1.5 px-2 tabular-nums font-medium text-slate-800 dark:text-slate-100">{formatCurrency(row.closingBalance)}</td>
                      </tr>
                    ))
                  : schedule.map((row) => (
                      <tr key={row.monthIndex} className="border-t border-slate-100 dark:border-slate-700">
                        <td className="py-1.5 px-2 font-medium text-slate-700 dark:text-slate-200">{formatMonthYear(row.date)}</td>
                        <td className="py-1.5 px-2 tabular-nums text-slate-500 dark:text-slate-400">{formatCurrency(row.openingBalance, true)}</td>
                        <td className="py-1.5 px-2 tabular-nums text-slate-500 dark:text-slate-400">{formatCurrency(row.contractualPayment, true)}</td>
                        <td className="py-1.5 px-2 tabular-nums text-emerald-700 dark:text-emerald-400">{formatCurrency(row.overpayment, true)}</td>
                        <td className="py-1.5 px-2 tabular-nums text-slate-500 dark:text-slate-400">{formatCurrency(row.interest, true)}</td>
                        <td className="py-1.5 px-2 tabular-nums text-slate-500 dark:text-slate-400">{formatCurrency(row.capitalRepaid, true)}</td>
                        <td className="py-1.5 px-2 tabular-nums font-medium text-slate-800 dark:text-slate-100">{formatCurrency(row.closingBalance, true)}</td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </Card>
  );
}
