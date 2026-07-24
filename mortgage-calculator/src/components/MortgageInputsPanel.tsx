"use client";

import { Landmark } from "lucide-react";
import { standardMonthlyPayment } from "@/lib/mortgage";
import { formatCurrency } from "@/lib/format";
import type { MortgageInputs } from "@/lib/types";
import { SliderInput } from "./SliderInput";
import { Card, SectionHeading } from "./Card";

interface MortgageInputsPanelProps {
  inputs: MortgageInputs;
  onChange: (patch: Partial<MortgageInputs>) => void;
}

export function MortgageInputsPanel({ inputs, onChange }: MortgageInputsPanelProps) {
  const calculatedPayment = standardMonthlyPayment(
    inputs.balance,
    inputs.ratePercent,
    Math.round(inputs.termYears * 12),
  );
  const effectivePayment = inputs.monthlyPaymentOverride ?? calculatedPayment;
  const diff = effectivePayment - calculatedPayment;
  const hasOverride = inputs.monthlyPaymentOverride != null;

  return (
    <Card>
      <SectionHeading
        title="Your mortgage"
        subtitle="These pre-fill with example figures — edit anything."
        icon={Landmark}
      />
      <div className="flex flex-col gap-5">
        <SliderInput
          label="Mortgage balance"
          value={inputs.balance}
          min={10000}
          max={1000000}
          step={500}
          prefix="£"
          onChange={(value) => onChange({ balance: value })}
        />
        <SliderInput
          label="Interest rate"
          value={inputs.ratePercent}
          min={0}
          max={15}
          step={0.01}
          suffix="%"
          onChange={(value) => onChange({ ratePercent: value })}
        />
        <SliderInput
          label="Remaining term"
          value={inputs.termYears}
          min={1}
          max={40}
          step={1}
          suffix="yrs"
          onChange={(value) => onChange({ termYears: value })}
        />

        <div>
          <div className="mb-1.5 flex items-baseline justify-between gap-2">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Current monthly payment</span>
            <div className="flex items-center gap-1">
              <span className="text-slate-400 dark:text-slate-500 text-sm">£</span>
              <input
                type="number"
                inputMode="decimal"
                value={Math.round(effectivePayment * 100) / 100}
                min={0}
                step={0.01}
                onChange={(e) => {
                  const raw = e.target.value;
                  onChange({ monthlyPaymentOverride: raw === "" ? 0 : Number(raw) });
                }}
                className="w-24 rounded-lg border border-slate-300 bg-white px-2 py-1 text-right text-sm font-semibold tabular-nums text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-50"
              />
            </div>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Calculated repayment for these figures:{" "}
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {formatCurrency(calculatedPayment, true)}
            </span>
          </p>
          {hasOverride && Math.abs(diff) > 0.01 && (
            <p
              className={`mt-1 text-xs font-medium ${
                diff > 0 ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"
              }`}
            >
              Your payment is {formatCurrency(Math.abs(diff), true)} {diff > 0 ? "above" : "below"} the calculated
              amount.
            </p>
          )}
          {hasOverride && (
            <button
              type="button"
              onClick={() => onChange({ monthlyPaymentOverride: null })}
              className="mt-1.5 text-xs font-medium text-emerald-700 underline decoration-dotted underline-offset-2 hover:text-emerald-800 dark:text-emerald-400"
            >
              Use calculated amount
            </button>
          )}
        </div>
      </div>
    </Card>
  );
}
