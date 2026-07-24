import { addMonthsISO, monthsBetweenISO, todayISO } from "./dates";
import type {
  AllowanceYear,
  AmortisationRow,
  ComparisonResult,
  MortgageInputs,
  MortgageSummary,
  OneOffOverpayment,
  RateChangePlan,
  ScenarioResult,
  ValidationIssue,
} from "./types";

export const DEFAULT_INPUTS: MortgageInputs = {
  balance: 103500,
  ratePercent: 5.15,
  termYears: 40,
  monthlyPaymentOverride: null,
  monthlyOverpayment: 300,
  oneOff: null,
  overpaymentMethod: "reduce_term",
  rateChange: {
    enabled: false,
    currentRateEndDate: "2028-07-31",
    futureRatePercent: 5,
  },
  startDate: todayISO(),
};

export const ANNUAL_ALLOWANCE_PERCENT = 20;

/** Standard repayment mortgage monthly payment:
 *  M = P x [r(1+r)^n] / [(1+r)^n - 1]
 *  Falls back to a straight-line split when the rate is zero. */
export function standardMonthlyPayment(
  balance: number,
  annualRatePercent: number,
  termMonths: number,
): number {
  if (balance <= 0 || termMonths <= 0) return 0;
  const r = annualRatePercent / 100 / 12;
  if (r === 0) return balance / termMonths;
  const factor = Math.pow(1 + r, termMonths);
  return (balance * r * factor) / (factor - 1);
}

function resolveOneOffMonthIndex(oneOff: OneOffOverpayment): number {
  switch (oneOff.timing) {
    case "now":
      return 0;
    case "6m":
      return 6;
    case "1y":
      return 12;
    case "custom":
      return Math.max(0, Math.round(oneOff.customMonth) - 1);
  }
}

function rateForMonth(
  monthIndex: number,
  ratePercent: number,
  startDate: string,
  rateChange: RateChangePlan,
): number {
  if (rateChange.enabled) {
    const changeMonth = monthsBetweenISO(startDate, rateChange.currentRateEndDate);
    if (monthIndex >= changeMonth) return rateChange.futureRatePercent;
  }
  return ratePercent;
}

export interface SimConfig {
  balance: number;
  ratePercent: number;
  termYears: number;
  monthlyPaymentOverride: number | null;
  monthlyOverpayment: number;
  oneOff: OneOffOverpayment | null;
  overpaymentMethod: "reduce_term" | "reduce_payment";
  rateChange: RateChangePlan;
  startDate: string;
}

const MAX_ITERATION_BUFFER_MONTHS = 600;

/** Runs a full month-by-month amortisation simulation until the balance
 * reaches zero (or a safety cap is hit for pathological inputs). */
export function simulate(config: SimConfig): MortgageSummary {
  const termMonths = Math.max(1, Math.round(config.termYears * 12));
  const oneOffMonthIndex = config.oneOff ? resolveOneOffMonthIndex(config.oneOff) : null;

  let balance = config.balance;
  let prevRate = rateForMonth(0, config.ratePercent, config.startDate, config.rateChange);
  let contractualPayment =
    config.monthlyPaymentOverride ?? standardMonthlyPayment(balance, prevRate, termMonths);
  const initialMonthlyPayment = contractualPayment;

  const schedule: AmortisationRow[] = [];
  const maxIterations = termMonths + MAX_ITERATION_BUFFER_MONTHS;
  let monthIndex = 0;

  while (balance > 0.005 && monthIndex < maxIterations) {
    const rate = rateForMonth(monthIndex, config.ratePercent, config.startDate, config.rateChange);
    const remainingScheduledMonths = Math.max(termMonths - monthIndex, 1);

    if (rate !== prevRate) {
      contractualPayment = standardMonthlyPayment(balance, rate, remainingScheduledMonths);
      prevRate = rate;
    } else if (config.overpaymentMethod === "reduce_payment" && monthIndex > 0) {
      contractualPayment = standardMonthlyPayment(balance, rate, remainingScheduledMonths);
    }

    const monthlyRateDecimal = rate / 100 / 12;
    const interest = balance * monthlyRateDecimal;
    const scheduledPayment = Math.min(contractualPayment, balance + interest);
    const scheduledCapital = scheduledPayment - interest;

    let overpayment = config.monthlyOverpayment;
    if (oneOffMonthIndex === monthIndex && config.oneOff) {
      overpayment += config.oneOff.amount;
    }
    const remainingAfterScheduled = Math.max(0, balance - scheduledCapital);
    overpayment = Math.max(0, Math.min(overpayment, remainingAfterScheduled));

    const capitalRepaid = scheduledCapital + overpayment;
    const closingBalance = Math.max(0, balance - capitalRepaid);
    const totalPaid = scheduledPayment + overpayment;

    schedule.push({
      monthIndex,
      date: addMonthsISO(config.startDate, monthIndex + 1),
      openingBalance: balance,
      ratePercent: rate,
      contractualPayment: scheduledPayment,
      interest,
      scheduledCapital,
      overpayment,
      totalPaid,
      capitalRepaid,
      closingBalance,
    });

    balance = closingBalance;
    monthIndex += 1;
  }

  const totalInterest = schedule.reduce((sum, row) => sum + row.interest, 0);
  const totalPaid = schedule.reduce((sum, row) => sum + row.totalPaid, 0);
  const totalOverpaid = schedule.reduce((sum, row) => sum + row.overpayment, 0);
  const payoffMonths = schedule.length;
  const payoffDate = schedule.length > 0 ? schedule[schedule.length - 1].date : config.startDate;

  return {
    schedule,
    totalInterest,
    totalPaid,
    totalOverpaid,
    payoffMonths,
    payoffDate,
    initialMonthlyPayment,
  };
}

function toBaselineConfig(inputs: MortgageInputs): SimConfig {
  return {
    balance: inputs.balance,
    ratePercent: inputs.ratePercent,
    termYears: inputs.termYears,
    monthlyPaymentOverride: inputs.monthlyPaymentOverride,
    monthlyOverpayment: 0,
    oneOff: null,
    overpaymentMethod: inputs.overpaymentMethod,
    rateChange: inputs.rateChange,
    startDate: inputs.startDate,
  };
}

function toOverpaymentConfig(inputs: MortgageInputs): SimConfig {
  return {
    balance: inputs.balance,
    ratePercent: inputs.ratePercent,
    termYears: inputs.termYears,
    monthlyPaymentOverride: inputs.monthlyPaymentOverride,
    monthlyOverpayment: inputs.monthlyOverpayment,
    oneOff: inputs.oneOff,
    overpaymentMethod: inputs.overpaymentMethod,
    rateChange: inputs.rateChange,
    startDate: inputs.startDate,
  };
}

/** Compares a "no overpayments" baseline schedule against the schedule
 * produced by the user's chosen overpayment plan. */
export function compareMortgage(inputs: MortgageInputs): ComparisonResult {
  const baseline = simulate(toBaselineConfig(inputs));
  const withOverpayments = simulate(toOverpaymentConfig(inputs));

  const interestSaved = baseline.totalInterest - withOverpayments.totalInterest;
  const monthsSaved = baseline.payoffMonths - withOverpayments.payoffMonths;

  return {
    baseline,
    withOverpayments,
    interestSaved,
    monthsSaved,
    yearsSavedWhole: Math.floor(monthsSaved / 12),
    monthsSavedRemainder: monthsSaved % 12,
  };
}

/** Splits the outstanding balance's schedule into 12-month blocks and works
 * out the penalty-free overpayment allowance (20% of balance at the start of
 * each year) against what was actually overpaid that year. */
export function calculateAllowanceSchedule(
  summary: MortgageSummary,
  allowancePercent: number = ANNUAL_ALLOWANCE_PERCENT,
): AllowanceYear[] {
  const years: AllowanceYear[] = [];
  const { schedule } = summary;
  for (let year = 0; ; year += 1) {
    const startMonthIndex = year * 12;
    if (startMonthIndex >= schedule.length) break;

    const openingBalance = schedule[startMonthIndex].openingBalance;
    const endMonthIndex = Math.min(startMonthIndex + 12, schedule.length);
    const plannedOverpayment = schedule
      .slice(startMonthIndex, endMonthIndex)
      .reduce((sum, row) => sum + row.overpayment, 0);

    const allowance = (allowancePercent / 100) * openingBalance;
    const remainingAllowance = allowance - plannedOverpayment;
    const ratio = allowance > 0 ? plannedOverpayment / allowance : plannedOverpayment > 0 ? Infinity : 0;

    let status: AllowanceYear["status"] = "green";
    if (ratio > 1) status = "red";
    else if (ratio >= 0.8) status = "amber";

    years.push({
      year: year + 1,
      startMonthIndex,
      openingBalance,
      allowance,
      plannedOverpayment,
      remainingAllowance,
      status,
    });
  }
  return years;
}

const SCENARIO_PRESETS = [0, 50, 100, 200, 300, 500];

/** Runs a set of preset monthly overpayment amounts (plus an optional custom
 * amount) against the same baseline for quick side-by-side comparison. */
export function runScenarios(inputs: MortgageInputs, customAmount?: number): ScenarioResult[] {
  const baseline = simulate(toBaselineConfig(inputs));
  const amounts = [...SCENARIO_PRESETS];
  if (typeof customAmount === "number" && !amounts.includes(customAmount)) {
    amounts.push(customAmount);
  }

  return amounts.map((amount) => {
    const config = toOverpaymentConfig({ ...inputs, monthlyOverpayment: amount, oneOff: null });
    const result = simulate(config);
    const monthsSaved = baseline.payoffMonths - result.payoffMonths;
    return {
      label: amount === 0 ? "No overpayment" : `£${amount} per month`,
      monthlyOverpayment: amount,
      yearsSaved: Math.floor(monthsSaved / 12),
      monthsSavedRemainder: monthsSaved % 12,
      interestSaved: baseline.totalInterest - result.totalInterest,
      payoffDate: result.payoffDate,
      payoffMonths: result.payoffMonths,
    };
  });
}

export function percentOfPaymentToAmount(paymentAmount: number, percent: number): number {
  return (paymentAmount * percent) / 100;
}

export function percentOfBalanceAnnualToMonthlyAmount(balance: number, percent: number): number {
  return (balance * percent) / 100 / 12;
}

export function validateInputs(inputs: MortgageInputs): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  if (!Number.isFinite(inputs.balance) || inputs.balance <= 0) {
    issues.push({ field: "balance", message: "Mortgage balance must be greater than zero." });
  }
  if (!Number.isFinite(inputs.ratePercent) || inputs.ratePercent < 0) {
    issues.push({ field: "ratePercent", message: "Interest rate cannot be negative." });
  }
  if (inputs.ratePercent > 25) {
    issues.push({ field: "ratePercent", message: "That interest rate looks unrealistically high." });
  }
  if (!Number.isFinite(inputs.termYears) || inputs.termYears <= 0) {
    issues.push({ field: "termYears", message: "Remaining term must be at least 1 year." });
  }
  if (inputs.termYears > 40) {
    issues.push({ field: "termYears", message: "Remaining term cannot exceed 40 years." });
  }

  const termMonths = Math.max(1, Math.round(inputs.termYears * 12));
  const standardPayment = standardMonthlyPayment(inputs.balance, inputs.ratePercent, termMonths);
  const monthlyRateDecimal = inputs.ratePercent / 100 / 12;
  const firstMonthInterest = inputs.balance * monthlyRateDecimal;
  const paymentToCheck = inputs.monthlyPaymentOverride ?? standardPayment;

  if (paymentToCheck < firstMonthInterest) {
    issues.push({
      field: "monthlyPaymentOverride",
      message: "This payment is too low to cover the interest due — the balance would never reduce.",
    });
  }

  if (!Number.isFinite(inputs.monthlyOverpayment) || inputs.monthlyOverpayment < 0) {
    issues.push({ field: "monthlyOverpayment", message: "Monthly overpayment cannot be negative." });
  }
  if (inputs.monthlyOverpayment > inputs.balance) {
    issues.push({
      field: "monthlyOverpayment",
      message: "Monthly overpayment cannot exceed the outstanding balance.",
    });
  }

  if (inputs.oneOff) {
    if (inputs.oneOff.amount < 0) {
      issues.push({ field: "oneOff", message: "One-off overpayment cannot be negative." });
    }
    if (inputs.oneOff.amount > inputs.balance) {
      issues.push({ field: "oneOff", message: "One-off overpayment cannot exceed the outstanding balance." });
    }
  }

  if (inputs.rateChange.enabled && inputs.rateChange.futureRatePercent < 0) {
    issues.push({ field: "rateChange", message: "Future estimated rate cannot be negative." });
  }

  return issues;
}

export function calculateAnnualAllowance(balance: number, percent: number = ANNUAL_ALLOWANCE_PERCENT): number {
  return (percent / 100) * balance;
}

/** Clamps raw (possibly invalid or in-flux) user input into safe ranges
 * before it's fed into the simulation engine, so a stray keystroke (e.g. a
 * momentarily empty field) never produces NaN or an endless loop. The
 * validation issues shown to the user are still computed from the raw,
 * un-clamped inputs via `validateInputs`. */
export function sanitizeInputsForSimulation(inputs: MortgageInputs): MortgageInputs {
  const balance = Number.isFinite(inputs.balance) && inputs.balance > 0 ? inputs.balance : 1;
  const ratePercent = Number.isFinite(inputs.ratePercent) && inputs.ratePercent >= 0 ? inputs.ratePercent : 0;
  const termYears = Number.isFinite(inputs.termYears) && inputs.termYears > 0 ? Math.min(inputs.termYears, 40) : 1;
  const monthlyOverpayment =
    Number.isFinite(inputs.monthlyOverpayment) && inputs.monthlyOverpayment > 0
      ? Math.min(inputs.monthlyOverpayment, balance)
      : 0;

  const oneOff =
    inputs.oneOff && Number.isFinite(inputs.oneOff.amount) && inputs.oneOff.amount > 0
      ? { ...inputs.oneOff, amount: Math.min(inputs.oneOff.amount, balance) }
      : null;

  const rateChange: RateChangePlan = {
    ...inputs.rateChange,
    futureRatePercent:
      Number.isFinite(inputs.rateChange.futureRatePercent) && inputs.rateChange.futureRatePercent >= 0
        ? inputs.rateChange.futureRatePercent
        : 0,
  };

  return {
    ...inputs,
    balance,
    ratePercent,
    termYears,
    monthlyOverpayment,
    oneOff,
    rateChange,
    monthlyPaymentOverride:
      inputs.monthlyPaymentOverride != null && Number.isFinite(inputs.monthlyPaymentOverride) && inputs.monthlyPaymentOverride > 0
        ? inputs.monthlyPaymentOverride
        : null,
  };
}
