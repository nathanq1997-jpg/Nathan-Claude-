import { formatMonthYear } from "@/lib/dates";
import { formatCurrency, formatYearsMonths } from "@/lib/format";
import type { ComparisonResult, MortgageInputs } from "@/lib/types";
import { Card, SectionHeading } from "./Card";

export function ComparisonTable({ comparison, inputs }: { comparison: ComparisonResult; inputs: MortgageInputs }) {
  const { baseline, withOverpayments } = comparison;

  const rows: { label: string; before: string; after: string; better: boolean }[] = [
    {
      label: "Monthly payment",
      before: formatCurrency(baseline.initialMonthlyPayment, true),
      after: formatCurrency(withOverpayments.initialMonthlyPayment + inputs.monthlyOverpayment, true),
      better: false,
    },
    {
      label: "Total interest",
      before: formatCurrency(baseline.totalInterest),
      after: formatCurrency(withOverpayments.totalInterest),
      better: withOverpayments.totalInterest < baseline.totalInterest,
    },
    {
      label: "Total amount repaid",
      before: formatCurrency(baseline.totalPaid),
      after: formatCurrency(withOverpayments.totalPaid),
      better: withOverpayments.totalPaid < baseline.totalPaid,
    },
    {
      label: "Mortgage term",
      before: formatYearsMonths(Math.floor(baseline.payoffMonths / 12), baseline.payoffMonths % 12),
      after: formatYearsMonths(Math.floor(withOverpayments.payoffMonths / 12), withOverpayments.payoffMonths % 12),
      better: withOverpayments.payoffMonths < baseline.payoffMonths,
    },
    {
      label: "Mortgage-free date",
      before: formatMonthYear(baseline.payoffDate),
      after: formatMonthYear(withOverpayments.payoffDate),
      better: withOverpayments.payoffMonths < baseline.payoffMonths,
    },
  ];

  return (
    <Card>
      <SectionHeading title="No overpayments vs. with overpayments" subtitle="A side-by-side look at the difference." />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-sm">
          <thead>
            <tr className="text-left text-slate-500 dark:text-slate-400">
              <th className="py-2 pr-2 font-medium"></th>
              <th className="py-2 px-2 font-medium">No overpayments</th>
              <th className="py-2 pl-2 font-medium">With overpayments</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-t border-slate-100 dark:border-slate-700">
                <td className="py-2.5 pr-2 font-medium text-slate-700 dark:text-slate-200">{row.label}</td>
                <td className="py-2.5 px-2 tabular-nums text-slate-500 dark:text-slate-400">{row.before}</td>
                <td
                  className={`py-2.5 pl-2 tabular-nums font-semibold ${
                    row.better ? "text-teal-700 dark:text-teal-400" : "text-slate-800 dark:text-slate-100"
                  }`}
                >
                  {row.after}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
