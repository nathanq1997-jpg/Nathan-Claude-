import { AlertTriangle, CheckCircle2, ShieldCheck, XCircle } from "lucide-react";
import { ANNUAL_ALLOWANCE_PERCENT } from "@/lib/mortgage";
import { formatCurrency } from "@/lib/format";
import type { AllowanceYear } from "@/lib/types";
import { Card, SectionHeading } from "./Card";

const STATUS_STYLES: Record<
  AllowanceYear["status"],
  { bg: string; text: string; bar: string; label: string; icon: typeof CheckCircle2 }
> = {
  green: {
    bg: "bg-emerald-50 dark:bg-emerald-950/40",
    text: "text-emerald-800 dark:text-emerald-300",
    bar: "bg-emerald-600 dark:bg-emerald-400",
    label: "Comfortably within your allowance",
    icon: CheckCircle2,
  },
  amber: {
    bg: "bg-amber-50 dark:bg-amber-950/40",
    text: "text-amber-800 dark:text-amber-300",
    bar: "bg-amber-500 dark:bg-amber-400",
    label: "Getting close to your allowance",
    icon: AlertTriangle,
  },
  red: {
    bg: "bg-red-50 dark:bg-red-950/40",
    text: "text-red-800 dark:text-red-300",
    bar: "bg-red-600 dark:bg-red-400",
    label: "This exceeds your penalty-free allowance",
    icon: XCircle,
  },
};

export function AllowanceWarning({ years }: { years: AllowanceYear[] }) {
  const firstYear = years[0];

  return (
    <Card>
      <SectionHeading
        title="Overpayment allowance"
        subtitle={`Most lenders let you overpay up to ${ANNUAL_ALLOWANCE_PERCENT}% of your balance each year without a penalty.`}
        icon={ShieldCheck}
      />

      {!firstYear ? (
        <p className="text-sm text-slate-500 dark:text-slate-400">Add an overpayment to see how it compares to your allowance.</p>
      ) : (
        <>
          {(() => {
            const style = STATUS_STYLES[firstYear.status];
            const Icon = style.icon;
            const ratio = firstYear.allowance > 0 ? firstYear.plannedOverpayment / firstYear.allowance : 0;
            const barWidth = Math.min(100, Math.max(0, ratio * 100));
            return (
              <div className={`rounded-xl p-3.5 ${style.bg}`}>
                <p className={`flex items-center gap-1.5 text-sm font-semibold ${style.text}`}>
                  <Icon size={16} strokeWidth={2.25} />
                  {style.label}
                </p>

                <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white/70 dark:bg-black/20">
                  <div
                    className={`h-full rounded-full ${style.bar} transition-[width]`}
                    style={{ width: `${barWidth}%` }}
                  />
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2 text-center text-sm">
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Annual allowance</p>
                    <p className="font-semibold text-slate-800 dark:text-slate-100">{formatCurrency(firstYear.allowance)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Planned overpayment</p>
                    <p className="font-semibold text-slate-800 dark:text-slate-100">{formatCurrency(firstYear.plannedOverpayment)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Remaining</p>
                    <p className={`font-semibold ${firstYear.remainingAllowance < 0 ? "text-red-600 dark:text-red-400" : "text-slate-800 dark:text-slate-100"}`}>
                      {formatCurrency(firstYear.remainingAllowance)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })()}

          {years.length > 1 && (
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[360px] text-xs">
                <thead>
                  <tr className="text-left text-slate-500 dark:text-slate-400">
                    <th className="py-1.5 pr-2 font-medium">Year</th>
                    <th className="py-1.5 px-2 font-medium">Balance</th>
                    <th className="py-1.5 px-2 font-medium">Allowance</th>
                    <th className="py-1.5 pl-2 font-medium">Planned</th>
                  </tr>
                </thead>
                <tbody>
                  {years.slice(0, 10).map((year) => (
                    <tr key={year.year} className="border-t border-slate-100 dark:border-slate-700">
                      <td className="py-1.5 pr-2 font-medium text-slate-700 dark:text-slate-200">{year.year}</td>
                      <td className="py-1.5 px-2 tabular-nums text-slate-500 dark:text-slate-400">{formatCurrency(year.openingBalance)}</td>
                      <td className="py-1.5 px-2 tabular-nums text-slate-500 dark:text-slate-400">{formatCurrency(year.allowance)}</td>
                      <td className="py-1.5 pl-2">
                        <span
                          className={`inline-flex items-center gap-1 tabular-nums font-semibold ${
                            year.status === "red"
                              ? "text-red-600 dark:text-red-400"
                              : year.status === "amber"
                                ? "text-amber-600 dark:text-amber-400"
                                : "text-emerald-700 dark:text-emerald-400"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 flex-none rounded-full ${
                              year.status === "red"
                                ? "bg-red-500"
                                : year.status === "amber"
                                  ? "bg-amber-500"
                                  : "bg-emerald-500"
                            }`}
                          />
                          {formatCurrency(year.plannedOverpayment)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
        Lender rules can vary. Check your mortgage offer before making large overpayments.
      </p>
    </Card>
  );
}
