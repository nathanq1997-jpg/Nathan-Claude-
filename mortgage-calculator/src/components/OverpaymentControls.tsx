"use client";

import { useState } from "react";
import { Check, SlidersHorizontal } from "lucide-react";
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
      <SectionHeading
        title="Monthly overpayment"
        subtitle="The main lever — drag the slider and watch the results update."
        icon={SlidersHorizontal}
      />

      <label className="mb-4 flex cursor-pointer items-center gap-2.5 text-sm font-medium text-slate-600 dark:text-slate-300">
        <span
          onClick={() => setUsePercentage((v) => !v)}
          className={`relative inline-flex h-5 w-9 flex-none items-center rounded-full pl-0.5 transition-colors ${
            usePercentage ? "bg-emerald-600" : "bg-slate-300 dark:bg-slate-600"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
              usePercentage ? "translate-x-4" : "translate-x-0"
            }`}
          />
        </span>
        Set overpayment as a percentage
      </label>

      {usePercentage && (
        <div className="mb-4 rounded-xl bg-slate-50 p-3 dark:bg-slate-900/50">
          <div className="mb-2 flex gap-2 text-sm">
            <button
              type="button"
              onClick={() => setPercentMode("payment")}
              className={`rounded-full px-3 py-1 font-medium ${percentMode === "payment" ? "bg-emerald-600 text-white" : "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200"}`}
            >
              % of monthly payment
            </button>
            <button
              type="button"
              onClick={() => setPercentMode("balance-annual")}
              className={`rounded-full px-3 py-1 font-medium ${percentMode === "balance-annual" ? "bg-emerald-600 text-white" : "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200"}`}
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
            <span className="font-semibold text-emerald-700 dark:text-emerald-400">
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
      className={`lift-on-hover flex-1 rounded-xl border p-3 text-left ${
        active
          ? "border-emerald-600 bg-emerald-50 shadow-sm dark:border-emerald-400 dark:bg-emerald-950/40"
          : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800/60"
      }`}
    >
      <span className="flex items-center gap-1.5">
        <span
          className={`flex h-4 w-4 flex-none items-center justify-center rounded-full ${
            active ? "bg-emerald-600 text-white" : "border border-slate-300 dark:border-slate-500"
          }`}
        >
          {active && <Check size={11} strokeWidth={3} />}
        </span>
        <span className={`text-sm font-semibold ${active ? "text-emerald-800 dark:text-emerald-300" : "text-slate-800 dark:text-slate-100"}`}>
          {title}
        </span>
      </span>
      <p className="mt-0.5 pl-6 text-xs text-slate-500 dark:text-slate-400">{description}</p>
    </button>
  );
}
