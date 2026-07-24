"use client";

import { useMemo, useState } from "react";
import { House, Info } from "lucide-react";
import { useMortgageInputs } from "@/hooks/useMortgageInputs";
import {
  calculateAllowanceSchedule,
  compareMortgage,
  runScenarios,
  sanitizeInputsForSimulation,
  validateInputs,
} from "@/lib/mortgage";
import { buildScenarioSummary } from "@/lib/summary";
import { MortgageInputsPanel } from "./MortgageInputsPanel";
import { OverpaymentControls } from "./OverpaymentControls";
import { OneOffOverpaymentControls } from "./OneOffOverpaymentControls";
import { RateChangeSection } from "./RateChangeSection";
import { ResultCards } from "./ResultCards";
import { BalanceChart } from "./BalanceChart";
import { ScenarioComparison } from "./ScenarioComparison";
import { ComparisonTable } from "./ComparisonTable";
import { AllowanceWarning } from "./AllowanceWarning";
import { AmortisationTable } from "./AmortisationTable";
import { ShareResetBar } from "./ShareResetBar";
import { MobileCollapsible } from "./MobileCollapsible";
import { ValidationBanner } from "./ValidationBanner";

export function CalculatorApp() {
  const { inputs, updateInputs, reset, save, savedAt } = useMortgageInputs();
  const [customAmount, setCustomAmount] = useState(750);

  const safeInputs = useMemo(() => sanitizeInputsForSimulation(inputs), [inputs]);
  const issues = useMemo(() => validateInputs(inputs), [inputs]);
  const comparison = useMemo(() => compareMortgage(safeInputs), [safeInputs]);
  const allowanceYears = useMemo(
    () => calculateAllowanceSchedule(comparison.withOverpayments),
    [comparison],
  );
  const presetScenarios = useMemo(() => runScenarios(safeInputs), [safeInputs]);
  const customScenarioList = useMemo(() => runScenarios(safeInputs, customAmount), [safeInputs, customAmount]);
  const customScenario = customScenarioList[customScenarioList.length - 1];
  const summaryText = useMemo(() => buildScenarioSummary(safeInputs, comparison), [safeInputs, comparison]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <header className="mb-6 flex items-start gap-3 sm:gap-4">
        <span className="mt-0.5 flex h-11 w-11 flex-none items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-500 text-white shadow-md shadow-emerald-600/20 sm:h-12 sm:w-12">
          <House size={22} strokeWidth={2.25} />
        </span>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
            Mortgage overpayment calculator
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            See how much interest and time you could save by overpaying your mortgage.
          </p>
        </div>
      </header>

      <div className="mb-4">
        <ValidationBanner issues={issues} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-6">
        {/* Headline results — first on mobile, right column on desktop */}
        <div className="lg:col-start-6 lg:col-span-7 lg:row-start-1">
          <ResultCards comparison={comparison} inputs={safeInputs} />
        </div>

        {/* Overpayment slider — the main interactive control, straight after the results on mobile */}
        <div className="lg:col-start-1 lg:col-span-5 lg:row-start-2">
          <OverpaymentControls inputs={inputs} onChange={updateInputs} />
        </div>

        {/* Mortgage details — collapsible on mobile, always visible in the left column on desktop */}
        <div className="lg:col-start-1 lg:col-span-5 lg:row-start-1">
          <MobileCollapsible title="Mortgage details">
            <MortgageInputsPanel inputs={inputs} onChange={updateInputs} />
          </MobileCollapsible>
        </div>

        <div className="lg:col-start-1 lg:col-span-5 lg:row-start-3">
          <OneOffOverpaymentControls inputs={inputs} onChange={updateInputs} />
        </div>

        <div className="lg:col-start-1 lg:col-span-5 lg:row-start-4">
          <RateChangeSection inputs={inputs} onChange={updateInputs} />
        </div>

        {/* Chart — below the controls on mobile, alongside them on desktop */}
        <div className="lg:col-start-6 lg:col-span-7 lg:row-start-2">
          <BalanceChart comparison={comparison} />
        </div>

        {/* Scenario cards — horizontal scroll on mobile via ScenarioComparison itself */}
        <div className="lg:col-start-1 lg:col-span-12 lg:row-start-5">
          <ScenarioComparison
            presetScenarios={presetScenarios}
            customScenario={customScenario}
            customAmount={customAmount}
            activeAmount={inputs.monthlyOverpayment}
            onSelectAmount={(amount) => updateInputs({ monthlyOverpayment: amount })}
            onCustomAmountChange={setCustomAmount}
          />
        </div>

        <div className="lg:col-start-1 lg:col-span-12 lg:row-start-6">
          <ComparisonTable comparison={comparison} inputs={safeInputs} />
        </div>

        <div className="lg:col-start-1 lg:col-span-12 lg:row-start-7">
          <AllowanceWarning years={allowanceYears} />
        </div>

        <div className="lg:col-start-1 lg:col-span-12 lg:row-start-8">
          <AmortisationTable schedule={comparison.withOverpayments.schedule} />
        </div>

        <div className="lg:col-start-1 lg:col-span-12 lg:row-start-9">
          <ShareResetBar onReset={reset} onSave={save} savedAt={savedAt} summaryText={summaryText} />
        </div>
      </div>

      <footer className="mt-8 flex items-start gap-2 border-t border-slate-200 pt-4 text-xs text-slate-400 dark:border-slate-700">
        <Info size={14} className="mt-0.5 flex-none" />
        <p>
          This calculator provides estimates only and does not constitute financial advice. Actual lender calculations,
          interest rates, early repayment charges and overpayment rules may differ. Check your mortgage offer or speak
          to your lender before making changes.
        </p>
      </footer>
    </div>
  );
}
