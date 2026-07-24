import { formatMonthYear } from "@/lib/dates";
import { formatCurrency, formatYearsMonths } from "@/lib/format";
import type { ComparisonResult, MortgageInputs } from "@/lib/types";
import { Card } from "./Card";

interface ResultCardsProps {
  comparison: ComparisonResult;
  inputs: MortgageInputs;
}

export function ResultCards({ comparison, inputs }: ResultCardsProps) {
  const { interestSaved, yearsSavedWhole, monthsSavedRemainder, withOverpayments } = comparison;
  const totalMonthly = withOverpayments.initialMonthlyPayment + inputs.monthlyOverpayment;

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <Card className="bg-gradient-to-br from-teal-50 to-white dark:from-teal-950/40 dark:to-slate-800/60">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Interest saved</p>
        <p className="mt-1 text-3xl font-bold tabular-nums text-teal-700 dark:text-teal-400">
          {formatCurrency(interestSaved)}
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">vs. making no overpayments</p>
      </Card>

      <Card className="bg-gradient-to-br from-teal-50 to-white dark:from-teal-950/40 dark:to-slate-800/60">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Time saved</p>
        <p className="mt-1 text-3xl font-bold tabular-nums text-teal-700 dark:text-teal-400">
          {formatYearsMonths(yearsSavedWhole, monthsSavedRemainder)}
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">earlier than the current schedule</p>
      </Card>

      <Card>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Mortgage-free date</p>
        <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-slate-50">
          {formatMonthYear(withOverpayments.payoffDate)}
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          estimated, based on your current inputs
        </p>
      </Card>

      <Card>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total monthly payment</p>
        <p className="mt-1 text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
          {formatCurrency(withOverpayments.initialMonthlyPayment, true)}
          {inputs.monthlyOverpayment > 0 && (
            <span className="text-teal-700 dark:text-teal-400"> + {formatCurrency(inputs.monthlyOverpayment, true)}</span>
          )}
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          = {formatCurrency(totalMonthly, true)} per month
        </p>
      </Card>
    </div>
  );
}
