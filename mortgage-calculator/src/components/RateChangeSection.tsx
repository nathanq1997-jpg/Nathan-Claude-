"use client";

import { useState } from "react";
import { CalendarClock, ChevronDown } from "lucide-react";
import { standardMonthlyPayment } from "@/lib/mortgage";
import { formatCurrency } from "@/lib/format";
import type { MortgageInputs } from "@/lib/types";
import { Card, SectionHeading } from "./Card";

export function RateChangeSection({ inputs, onChange }: { inputs: MortgageInputs; onChange: (patch: Partial<MortgageInputs>) => void }) {
  const [open, setOpen] = useState(false);
  const { rateChange } = inputs;

  const changeMonthEstimatePayment = standardMonthlyPayment(
    inputs.balance,
    rateChange.futureRatePercent,
    Math.round(inputs.termYears * 12),
  );

  return (
    <Card>
      <button type="button" onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between text-left">
        <SectionHeading title="Future rate changes" subtitle="Optional — plan for when your fixed rate ends." icon={CalendarClock} />
        <ChevronDown size={18} className={`flex-none text-slate-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="mt-2 flex flex-col gap-3">
          <label className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
            <input
              type="checkbox"
              checked={rateChange.enabled}
              onChange={(e) => onChange({ rateChange: { ...rateChange, enabled: e.target.checked } })}
              className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
            />
            Include a future rate change in the calculation
          </label>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200">Current rate ends</label>
              <input
                type="date"
                value={rateChange.currentRateEndDate}
                onChange={(e) => onChange({ rateChange: { ...rateChange, currentRateEndDate: e.target.value } })}
                className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-50"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200">
                Estimated future rate <span className="text-xs font-normal text-slate-400">(estimate)</span>
              </label>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  step={0.01}
                  min={0}
                  value={rateChange.futureRatePercent}
                  onChange={(e) => onChange({ rateChange: { ...rateChange, futureRatePercent: Number(e.target.value) || 0 } })}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-50"
                />
                <span className="text-slate-400 text-sm">%</span>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Estimated payment after the rate change: <span className="font-semibold text-slate-700 dark:text-slate-300">{formatCurrency(changeMonthEstimatePayment, true)}</span> per month.
            This is an <span className="font-medium">estimate only</span> — your current rate of {inputs.ratePercent}% applies until{" "}
            {rateChange.currentRateEndDate}, then the estimated future rate applies.
          </p>
        </div>
      )}
    </Card>
  );
}
