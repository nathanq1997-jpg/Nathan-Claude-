import type { ComparisonResult } from "./types";

export interface BalanceChartPoint {
  monthIndex: number;
  date: string;
  standardBalance: number;
  overpaymentBalance: number;
  difference: number;
  standardCumulativeInterest: number;
  overpaymentCumulativeInterest: number;
}

/** Builds a month-by-month series for the chart, sampled down to a maximum
 * point count so the SVG stays light on longer mortgages. */
export function buildBalanceChartData(comparison: ComparisonResult, maxPoints = 240): BalanceChartPoint[] {
  const { baseline, withOverpayments } = comparison;
  const totalMonths = Math.max(baseline.schedule.length, withOverpayments.schedule.length);

  const points: BalanceChartPoint[] = [];
  let baselineCumInterest = 0;
  let overpayCumInterest = 0;
  const baselineCum: number[] = [];
  const overpayCum: number[] = [];

  for (let i = 0; i < totalMonths; i++) {
    baselineCumInterest += baseline.schedule[i]?.interest ?? 0;
    overpayCumInterest += withOverpayments.schedule[i]?.interest ?? 0;
    baselineCum.push(baselineCumInterest);
    overpayCum.push(overpayCumInterest);
  }

  const step = Math.max(1, Math.ceil(totalMonths / maxPoints));

  for (let i = 0; i < totalMonths; i += step) {
    const standardBalance = baseline.schedule[i]?.closingBalance ?? 0;
    const overpaymentBalance = withOverpayments.schedule[i]?.closingBalance ?? 0;
    const date = (baseline.schedule[i] ?? withOverpayments.schedule[i])?.date ?? baseline.payoffDate;

    points.push({
      monthIndex: i,
      date,
      standardBalance,
      overpaymentBalance,
      difference: standardBalance - overpaymentBalance,
      standardCumulativeInterest: baselineCum[i],
      overpaymentCumulativeInterest: overpayCum[i],
    });
  }

  // Always include the final month so both lines visibly reach zero.
  const lastIndex = totalMonths - 1;
  if (lastIndex >= 0 && points[points.length - 1]?.monthIndex !== lastIndex) {
    points.push({
      monthIndex: lastIndex,
      date: (baseline.schedule[lastIndex] ?? withOverpayments.schedule[lastIndex])?.date ?? baseline.payoffDate,
      standardBalance: baseline.schedule[lastIndex]?.closingBalance ?? 0,
      overpaymentBalance: withOverpayments.schedule[lastIndex]?.closingBalance ?? 0,
      difference:
        (baseline.schedule[lastIndex]?.closingBalance ?? 0) - (withOverpayments.schedule[lastIndex]?.closingBalance ?? 0),
      standardCumulativeInterest: baselineCum[lastIndex],
      overpaymentCumulativeInterest: overpayCum[lastIndex],
    });
  }

  return points;
}
