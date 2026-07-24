"use client";

import type { ReactNode } from "react";
import { GitCompareArrows, TrendingDown } from "lucide-react";
import { formatMonthYear } from "@/lib/dates";
import { formatCurrency, formatYearsMonths } from "@/lib/format";
import type { ScenarioResult } from "@/lib/types";
import { Card, SectionHeading } from "./Card";

interface ScenarioComparisonProps {
  presetScenarios: ScenarioResult[];
  customScenario: ScenarioResult;
  customAmount: number;
  activeAmount: number;
  onSelectAmount: (amount: number) => void;
  onCustomAmountChange: (amount: number) => void;
}

function ScenarioCard({
  title,
  subtitle,
  scenario,
  active,
  onClick,
}: {
  title: string;
  subtitle: ReactNode;
  scenario: ScenarioResult;
  active: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`lift-on-hover min-w-[10.5rem] flex-shrink-0 rounded-xl border p-3 text-left sm:min-w-0 ${
        active
          ? "border-emerald-600 bg-emerald-50 shadow-sm dark:border-emerald-400 dark:bg-emerald-950/40"
          : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm dark:border-slate-700 dark:bg-slate-800/60"
      }`}
    >
      <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{title}</p>
      <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">{subtitle}</div>
      <dl className="mt-2 space-y-0.5 text-xs">
        <div className="flex justify-between gap-2">
          <dt className="text-slate-500 dark:text-slate-400">Years saved</dt>
          <dd className="font-medium text-slate-700 dark:text-slate-200">
            {formatYearsMonths(scenario.yearsSaved, scenario.monthsSavedRemainder)}
          </dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-slate-500 dark:text-slate-400">Interest saved</dt>
          <dd className="inline-flex items-center gap-0.5 font-medium text-emerald-700 dark:text-emerald-400">
            {scenario.interestSaved > 0 && <TrendingDown size={11} strokeWidth={2.5} />}
            {formatCurrency(scenario.interestSaved)}
          </dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-slate-500 dark:text-slate-400">Mortgage-free</dt>
          <dd className="font-medium text-slate-700 dark:text-slate-200">{formatMonthYear(scenario.payoffDate)}</dd>
        </div>
      </dl>
    </button>
  );
}

export function ScenarioComparison({
  presetScenarios,
  customScenario,
  customAmount,
  activeAmount,
  onSelectAmount,
  onCustomAmountChange,
}: ScenarioComparisonProps) {
  return (
    <Card>
      <SectionHeading
        title="Compare overpayment scenarios"
        subtitle="Tap a card to load it into the calculator above."
        icon={GitCompareArrows}
      />
      <div className="-mx-1 flex gap-3 overflow-x-auto px-1 pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible lg:grid-cols-4">
        {presetScenarios.map((scenario) => (
          <ScenarioCard
            key={scenario.monthlyOverpayment}
            title={scenario.label}
            subtitle={scenario.monthlyOverpayment === 0 ? "baseline" : `${formatCurrency(scenario.monthlyOverpayment, true)}/mo`}
            scenario={scenario}
            active={scenario.monthlyOverpayment === activeAmount}
            onClick={() => onSelectAmount(scenario.monthlyOverpayment)}
          />
        ))}
        <ScenarioCard
          title="Custom amount"
          subtitle={
            <div className="flex items-center gap-1">
              <span className="text-slate-400">£</span>
              <input
                type="number"
                value={customAmount}
                onClick={(e) => e.stopPropagation()}
                onChange={(e) => onCustomAmountChange(Number(e.target.value) || 0)}
                className="w-20 rounded-md border border-slate-300 bg-white px-1.5 py-0.5 text-sm font-semibold tabular-nums dark:border-slate-600 dark:bg-slate-800"
              />
              <span className="text-slate-400">/mo</span>
            </div>
          }
          scenario={customScenario}
          active={customAmount === activeAmount}
          onClick={() => onSelectAmount(customAmount)}
        />
      </div>
    </Card>
  );
}
