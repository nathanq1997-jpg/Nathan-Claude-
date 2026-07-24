const currencyFormatter = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const currencyFormatterPrecise = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatCurrency(value: number, precise = false): string {
  const safe = Number.isFinite(value) ? value : 0;
  return precise ? currencyFormatterPrecise.format(safe) : currencyFormatter.format(safe);
}

export function formatYearsMonths(years: number, months: number): string {
  const y = Math.abs(years);
  const m = Math.abs(months);
  const yearLabel = y === 1 ? "1 year" : `${y} years`;
  const monthLabel = m === 1 ? "1 month" : `${m} months`;
  if (y > 0 && m > 0) return `${yearLabel} and ${monthLabel}`;
  if (y > 0) return yearLabel;
  if (m > 0) return monthLabel;
  return "0 months";
}

export function formatPercent(value: number, fractionDigits = 2): string {
  return `${value.toFixed(fractionDigits)}%`;
}

export function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}
