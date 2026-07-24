"use client";

import { useState } from "react";
import { percentOfBalanceAnnualToMonthlyAmount, percentOfPaymentToAmount, standardMonthlyPayment } from "@/lib/mortgage";
import { formatCurrency } from "@/lib/format";
import type { MortgageInputs, OverpaymentMethod } from "@/lib/types";
import { SliderInput } from "./SliderInput";
import { QuickSelectButtons } from "./QuickSelectButtons";
import { Card, SectionHeading } from "./Card";

const QUICK_AMOUNTS = [50, 100, 200, 300, 500, 1000];
const PAYMENT_PERCENTS = [5, 10, 15, 20];
const BALANCE_PERCENTS = [1, 5, 10];

interface OverpaymentControlsProps {
  inputs: MortgageInputs;
  onChange: (patch: Partial<MortgageInputs>) => void;
}

export function OverpaymentControls({ inputs, onChange }: OverpaymentControlsProps) {
  const [usePercentage, setUsePercentage] = useState(false);
  const [percentMode, setPercentMode] = useState<"payment" | "balance-annual">("payment");
  const [percentValue, setPercentValue] = useState(10);

  const calculatedPayment =
    inputs.monthlyPaymentOverride ??
    standardMonthlyPayment(inputs.balance, inputs.ratePercent, Math.round(inputs.termYears * 12));

  const applyPercent = (percent: number) => {
    setPercentValue(percent);
    const amount =
      percentMode === "payment"
        ? percentOfPaymentToAmount(calculatedPayment, percent)
        : percentOfBalanceAnnualToMonthlyAmount(inputs.balance, percent);
    onChange({ monthlyOverpayment: Math.round(amount * 100) / 100 });
  };

  const percentPresets = percentMode === "payment" ? PAYMENT_PERCENTS : BALANCE_PERCENTS;

  return (
    <Card>
      <SectionHeading title="Monthly overpayment" subtitle="The main lever — drag the slider and watch the results update." />

      <label className="mb-4 flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
        <input
          type="checkbox"
          checked={usePercentage}
          onChange={(e) => setUsePercentage(e.target.checked)}
          className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
        />
        Set overpayment as a percentage
      </label>

      {usePercentage && (
        <div className="mb-4 rounded-xl bg-slate-50 p-3 dark:bg-slate-900/50">
          <div className="mb-2 flex gap-2 text-sm">
            <button
              type="button"
              onClick={() => setPercentMode("payment")}
              className={`rounded-full px-3 py-1 font-medium ${percentMode === "payment" ? "bg-teal-600 text-white" : "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200"}`}
            >
              % of monthly payment
            </button>
            <button
              type="button"
              onClick={() => setPercentMode("balance-annual")}
              className={`rounded-full px-3 py-1 font-medium ${percentMode === "balance-annual" ? "bg-teal-600 text-white" : "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200"}`}
            >
              % of balance per year
            </button>
          </div>
          <QuickSelectButtons
            amounts={percentPresets}
            activeAmount={percentValue}
            onSelect={applyPercent}
            formatLabel={(p) => `${p}% extra`}
          />
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Equivalent to{" "}
            <span className="font-semibold text-teal-700 dark:text-teal-400">
              {formatCurrency(inputs.monthlyOverpayment, true)}
            </span>{" "}
            per month.
          </p>
        </div>
      )}

      <SliderInput
        label="Monthly overpayment"
        value={inputs.monthlyOverpayment}
        min={0}
        max={2000}
        step={10}
        prefix="£"
        size="lg"
        onChange={(value) => onChange({ monthlyOverpayment: value })}
      />
      <div className="mt-3">
        <QuickSelectButtons
          amounts={QUICK_AMOUNTS}
          activeAmount={inputs.monthlyOverpayment}
          onSelect={(amount) => onChange({ monthlyOverpayment: amount })}
          formatLabel={(a) => formatCurrency(a)}
        />
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-700">
        <p className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-200">When you overpay</p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <MethodOption
            method="reduce_term"
            current={inputs.overpaymentMethod}
            title="Reduce mortgage term"
            description="Payments stay similar, mortgage finishes earlier."
            onSelect={onChange}
          />
          <MethodOption
            method="reduce_payment"
            current={inputs.overpaymentMethod}
            title="Reduce monthly payment"
            description="Term stays similar, future payments get lower."
            onSelect={onChange}
          />
        </div>
      </div>
    </Card>
  );
}

function MethodOption({
  method,
  current,
  title,
  description,
  onSelect,
}: {
  method: OverpaymentMethod;
  current: OverpaymentMethod;
  title: string;
  description: string;
  onSelect: (patch: Partial<MortgageInputs>) => void;
}) {
  const active = method === current;
  return (
    <button
      type="button"
      onClick={() => onSelect({ overpaymentMethod: method })}
      className={`flex-1 rounded-xl border p-3 text-left transition-colors ${
        active
          ? "border-teal-600 bg-teal-50 dark:border-teal-400 dark:bg-teal-950/40"
          : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800/60"
      }`}
    >
      <p className={`text-sm font-semibold ${active ? "text-teal-800 dark:text-teal-300" : "text-slate-800 dark:text-slate-100"}`}>
        {title}
      </p>
      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{description}</p>
    </button>
  );
}
