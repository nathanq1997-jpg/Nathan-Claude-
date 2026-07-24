import { CalendarCheck2, Clock, PiggyBank, Wallet } from "lucide-react";
import type { ComponentType } from "react";
import type { LucideProps } from "lucide-react";
import { formatMonthYear } from "@/lib/dates";
import { formatCurrency, formatYearsMonths } from "@/lib/format";
import type { ComparisonResult, MortgageInputs } from "@/lib/types";
import { Card } from "./Card";

interface ResultCardsProps {
  comparison: ComparisonResult;
  inputs: MortgageInputs;
}

function ResultIcon({ icon: Icon, accent }: { icon: ComponentType<LucideProps>; accent: boolean }) {
  return (
    <span
      className={`flex h-9 w-9 flex-none items-center justify-center rounded-xl ${
        accent
          ? "bg-emerald-600/10 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-400"
          : "bg-slate-900/5 text-slate-600 dark:bg-white/10 dark:text-slate-300"
      }`}
    >
      <Icon size={18} strokeWidth={2} />
    </span>
  );
}

export function ResultCards({ comparison, inputs }: ResultCardsProps) {
  const { interestSaved, yearsSavedWhole, monthsSavedRemainder, withOverpayments } = comparison;
  const totalMonthly = withOverpayments.initialMonthlyPayment + inputs.monthlyOverpayment;

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <Card className="relative overflow-hidden border-emerald-200/70 bg-gradient-to-br from-emerald-50 via-white to-white dark:border-emerald-500/20 dark:from-emerald-950/50 dark:via-slate-800/70 dark:to-slate-800/70">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Interest saved</p>
          <ResultIcon icon={PiggyBank} accent />
        </div>
        <p className="mt-2 text-3xl font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
          {formatCurrency(interestSaved)}
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">vs. making no overpayments</p>
      </Card>

      <Card className="relative overflow-hidden border-emerald-200/70 bg-gradient-to-br from-emerald-50 via-white to-white dark:border-emerald-500/20 dark:from-emerald-950/50 dark:via-slate-800/70 dark:to-slate-800/70">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Time saved</p>
          <ResultIcon icon={Clock} accent />
        </div>
        <p className="mt-2 text-3xl font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
          {formatYearsMonths(yearsSavedWhole, monthsSavedRemainder)}
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">earlier than the current schedule</p>
      </Card>

      <Card>
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Mortgage-free date</p>
          <ResultIcon icon={CalendarCheck2} accent={false} />
        </div>
        <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-50">
          {formatMonthYear(withOverpayments.payoffDate)}
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          estimated, based on your current inputs
        </p>
      </Card>

      <Card>
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total monthly payment</p>
          <ResultIcon icon={Wallet} accent={false} />
        </div>
        <p className="mt-2 text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
          {formatCurrency(withOverpayments.initialMonthlyPayment, true)}
          {inputs.monthlyOverpayment > 0 && (
            <span className="text-emerald-700 dark:text-emerald-400"> + {formatCurrency(inputs.monthlyOverpayment, true)}</span>
          )}
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          = {formatCurrency(totalMonthly, true)} per month
        </p>
      </Card>
    </div>
  );
}
