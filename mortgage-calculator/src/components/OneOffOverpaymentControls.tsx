"use client";

import { Banknote } from "lucide-react";
import { formatCurrency } from "@/lib/format";
import type { MortgageInputs, OneOffTiming } from "@/lib/types";
import { Card, SectionHeading } from "./Card";

interface OneOffOverpaymentControlsProps {
  inputs: MortgageInputs;
  onChange: (patch: Partial<MortgageInputs>) => void;
}

const TIMING_OPTIONS: { value: OneOffTiming; label: string }[] = [
  { value: "now", label: "Now" },
  { value: "6m", label: "In 6 months" },
  { value: "1y", label: "In 1 year" },
  { value: "custom", label: "Custom month" },
];

export function OneOffOverpaymentControls({ inputs, onChange }: OneOffOverpaymentControlsProps) {
  const enabled = inputs.oneOff !== null;

  const setOneOff = (patch: Partial<NonNullable<MortgageInputs["oneOff"]>>) => {
    const base = inputs.oneOff ?? { amount: 1000, timing: "now" as OneOffTiming, customMonth: 12 };
    onChange({ oneOff: { ...base, ...patch } });
  };

  return (
    <Card>
      <SectionHeading title="One-off lump sum" subtitle="Add an optional single extra payment." icon={Banknote} />
      <label className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
        <input
          type="checkbox"
          checked={enabled}
          onChange={(e) => onChange({ oneOff: e.target.checked ? { amount: 1000, timing: "now", customMonth: 12 } : null })}
          className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
        />
        Add a one-off overpayment
      </label>

      {enabled && inputs.oneOff && (
        <div className="flex flex-col gap-3">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200">Amount</label>
            <div className="flex items-center gap-1">
              <span className="text-slate-400 dark:text-slate-500">£</span>
              <input
                type="number"
                inputMode="decimal"
                min={0}
                step={50}
                value={inputs.oneOff.amount}
                onChange={(e) => setOneOff({ amount: Number(e.target.value) || 0 })}
                className="w-32 rounded-lg border border-slate-300 bg-white px-2 py-1 text-right font-semibold tabular-nums text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-50"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200">When</label>
            <div className="flex flex-wrap gap-2">
              {TIMING_OPTIONS.map((option) => {
                const active = inputs.oneOff?.timing === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setOneOff({ timing: option.value })}
                    className={`rounded-full px-3 py-1.5 text-sm font-medium ${
                      active
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
            {inputs.oneOff.timing === "custom" && (
              <div className="mt-2 flex items-center gap-2 text-sm">
                <span className="text-slate-600 dark:text-slate-300">Month number:</span>
                <input
                  type="number"
                  min={1}
                  max={480}
                  value={inputs.oneOff.customMonth}
                  onChange={(e) => setOneOff({ customMonth: Number(e.target.value) || 1 })}
                  className="w-20 rounded-lg border border-slate-300 bg-white px-2 py-1 text-right font-semibold tabular-nums text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-50"
                />
              </div>
            )}
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            A one-off payment of {formatCurrency(inputs.oneOff.amount, true)} will be applied on top of your monthly
            overpayments.
          </p>
        </div>
      )}
    </Card>
  );
}
