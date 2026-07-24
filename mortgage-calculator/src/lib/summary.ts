import { formatCurrency, formatYearsMonths } from "./format";
import type { ComparisonResult, MortgageInputs } from "./types";

export function buildScenarioSummary(inputs: MortgageInputs, comparison: ComparisonResult): string {
  const { interestSaved, yearsSavedWhole, monthsSavedRemainder } = comparison;

  if (inputs.monthlyOverpayment <= 0) {
    return `On a ${formatCurrency(inputs.balance)} mortgage at ${inputs.ratePercent}% with ${inputs.termYears} years remaining, the current schedule has no overpayments applied.`;
  }

  return `On a ${formatCurrency(inputs.balance)} mortgage at ${inputs.ratePercent}% with ${inputs.termYears} years remaining, overpaying ${formatCurrency(
    inputs.monthlyOverpayment,
    true,
  )} per month could save approximately ${formatCurrency(interestSaved)} in interest and repay the mortgage ${formatYearsMonths(
    yearsSavedWhole,
    monthsSavedRemainder,
  )} earlier.`;
}
