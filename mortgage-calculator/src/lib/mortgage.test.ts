import { describe, expect, it } from "vitest";
import {
  DEFAULT_INPUTS,
  calculateAllowanceSchedule,
  calculateAnnualAllowance,
  compareMortgage,
  percentOfBalanceAnnualToMonthlyAmount,
  percentOfPaymentToAmount,
  runScenarios,
  simulate,
  standardMonthlyPayment,
  validateInputs,
} from "./mortgage";
import type { MortgageInputs } from "./types";
import { addMonthsISO, monthsBetweenISO } from "./dates";

describe("standardMonthlyPayment", () => {
  it("matches the known default example (£103,500 @ 5.15% over 40 years)", () => {
    const payment = standardMonthlyPayment(103500, 5.15, 480);
    expect(payment).toBeCloseTo(509.4, 1);
  });

  it("falls back to a straight-line split at 0% interest", () => {
    const payment = standardMonthlyPayment(12000, 0, 120);
    expect(payment).toBeCloseTo(100, 6);
  });

  it("returns 0 for a non-positive balance or term", () => {
    expect(standardMonthlyPayment(0, 5, 120)).toBe(0);
    expect(standardMonthlyPayment(1000, 5, 0)).toBe(0);
  });
});

describe("simulate", () => {
  const baseConfig = {
    balance: 103500,
    ratePercent: 5.15,
    termYears: 40,
    monthlyPaymentOverride: null,
    monthlyOverpayment: 0,
    oneOff: null,
    overpaymentMethod: "reduce_term" as const,
    rateChange: { enabled: false, currentRateEndDate: "2028-07-31", futureRatePercent: 5 },
    startDate: "2026-07-24",
  };

  it("pays off a zero-overpayment mortgage in exactly the scheduled term", () => {
    const result = simulate(baseConfig);
    expect(result.payoffMonths).toBe(480);
    expect(result.schedule[result.schedule.length - 1].closingBalance).toBeCloseTo(0, 6);
  });

  it("never lets the closing balance go negative", () => {
    const result = simulate({ ...baseConfig, monthlyOverpayment: 2000 });
    for (const row of result.schedule) {
      expect(row.closingBalance).toBeGreaterThanOrEqual(0);
    }
  });

  it("reduces the term when overpaying with reduce_term method", () => {
    const noOverpay = simulate(baseConfig);
    const withOverpay = simulate({ ...baseConfig, monthlyOverpayment: 300 });
    expect(withOverpay.payoffMonths).toBeLessThan(noOverpay.payoffMonths);
    expect(withOverpay.totalInterest).toBeLessThan(noOverpay.totalInterest);
  });

  it("shortens the term less aggressively than reduce_term, while the payment falls over time", () => {
    const reduceTerm = simulate({ ...baseConfig, monthlyOverpayment: 300 });
    const reducePayment = simulate({
      ...baseConfig,
      monthlyOverpayment: 300,
      overpaymentMethod: "reduce_payment",
    });
    // Both finish early (extra cash always shortens payoff time), but recasting
    // the payment every month means less of the benefit goes into shortening
    // the term, so reduce_payment should take longer than reduce_term.
    expect(reducePayment.payoffMonths).toBeGreaterThan(reduceTerm.payoffMonths);
    expect(reducePayment.payoffMonths).toBeLessThan(480);
    // Contractual payment should have dropped substantially below the start.
    const firstPayment = reducePayment.schedule[0].contractualPayment;
    const lastPayment = reducePayment.schedule[reducePayment.schedule.length - 1].contractualPayment;
    expect(lastPayment).toBeLessThan(firstPayment);
  });

  it("applies a one-off lump sum in the correct month", () => {
    const result = simulate({
      ...baseConfig,
      oneOff: { amount: 5000, timing: "6m", customMonth: 0 },
    });
    // "6m" resolves to monthIndex 6 (the 7th row).
    expect(result.schedule[6].overpayment).toBeCloseTo(5000, 6);
    expect(result.schedule[5].overpayment).toBe(0);
  });

  it("caps the final payment so it never exceeds balance + interest", () => {
    const result = simulate({ ...baseConfig, monthlyOverpayment: 1900 });
    const last = result.schedule[result.schedule.length - 1];
    expect(last.totalPaid).toBeCloseTo(last.openingBalance + last.interest, 6);
  });

  it("applies a future rate change after the fixed period ends", () => {
    const withChange = simulate({
      ...baseConfig,
      rateChange: { enabled: true, currentRateEndDate: "2028-07-24", futureRatePercent: 8 },
    });
    const changeMonth = monthsBetweenISO(baseConfig.startDate, "2028-07-24");
    expect(withChange.schedule[changeMonth - 1].ratePercent).toBeCloseTo(5.15, 6);
    expect(withChange.schedule[changeMonth].ratePercent).toBeCloseTo(8, 6);
  });
});

describe("compareMortgage", () => {
  it("shows positive interest and time savings for a realistic overpayment", () => {
    const result = compareMortgage(DEFAULT_INPUTS);
    expect(result.interestSaved).toBeGreaterThan(0);
    expect(result.monthsSaved).toBeGreaterThan(0);
    expect(result.yearsSavedWhole).toBeGreaterThanOrEqual(0);
  });

  it("has zero savings when there is no overpayment", () => {
    const inputs: MortgageInputs = { ...DEFAULT_INPUTS, monthlyOverpayment: 0, oneOff: null };
    const result = compareMortgage(inputs);
    expect(result.interestSaved).toBeCloseTo(0, 6);
    expect(result.monthsSaved).toBe(0);
  });
});

describe("calculateAllowanceSchedule", () => {
  it("flags red when planned overpayments exceed 20% of the opening balance", () => {
    const inputs: MortgageInputs = {
      ...DEFAULT_INPUTS,
      balance: 10000,
      monthlyOverpayment: 500, // £6,000/yr vs £2,000 allowance
    };
    const summary = simulate({
      balance: inputs.balance,
      ratePercent: inputs.ratePercent,
      termYears: inputs.termYears,
      monthlyPaymentOverride: inputs.monthlyPaymentOverride,
      monthlyOverpayment: inputs.monthlyOverpayment,
      oneOff: inputs.oneOff,
      overpaymentMethod: inputs.overpaymentMethod,
      rateChange: inputs.rateChange,
      startDate: inputs.startDate,
    });
    const years = calculateAllowanceSchedule(summary);
    expect(years[0].status).toBe("red");
  });

  it("flags green when overpayments are comfortably within allowance", () => {
    const inputs: MortgageInputs = { ...DEFAULT_INPUTS, monthlyOverpayment: 50 };
    const summary = simulate({
      balance: inputs.balance,
      ratePercent: inputs.ratePercent,
      termYears: inputs.termYears,
      monthlyPaymentOverride: inputs.monthlyPaymentOverride,
      monthlyOverpayment: inputs.monthlyOverpayment,
      oneOff: inputs.oneOff,
      overpaymentMethod: inputs.overpaymentMethod,
      rateChange: inputs.rateChange,
      startDate: inputs.startDate,
    });
    const years = calculateAllowanceSchedule(summary);
    expect(years[0].status).toBe("green");
  });

  it("reduces the allowance in later years as the balance falls", () => {
    const summary = simulate({
      balance: DEFAULT_INPUTS.balance,
      ratePercent: DEFAULT_INPUTS.ratePercent,
      termYears: DEFAULT_INPUTS.termYears,
      monthlyPaymentOverride: DEFAULT_INPUTS.monthlyPaymentOverride,
      monthlyOverpayment: 300,
      oneOff: null,
      overpaymentMethod: DEFAULT_INPUTS.overpaymentMethod,
      rateChange: DEFAULT_INPUTS.rateChange,
      startDate: DEFAULT_INPUTS.startDate,
    });
    const years = calculateAllowanceSchedule(summary);
    expect(years[1].allowance).toBeLessThan(years[0].allowance);
  });
});

describe("runScenarios", () => {
  it("produces monotonically increasing savings for larger overpayments", () => {
    const scenarios = runScenarios(DEFAULT_INPUTS);
    for (let i = 1; i < scenarios.length; i++) {
      expect(scenarios[i].interestSaved).toBeGreaterThanOrEqual(scenarios[i - 1].interestSaved);
    }
  });

  it("includes a custom scenario when provided", () => {
    const scenarios = runScenarios(DEFAULT_INPUTS, 750);
    expect(scenarios.some((s) => s.monthlyOverpayment === 750)).toBe(true);
  });
});

describe("percentage helpers", () => {
  it("converts a percentage of the normal payment to a cash amount", () => {
    expect(percentOfPaymentToAmount(509.4, 10)).toBeCloseTo(50.94, 6);
  });

  it("converts an annual percentage of balance to a monthly amount", () => {
    expect(percentOfBalanceAnnualToMonthlyAmount(120000, 1)).toBeCloseTo(100, 6);
  });
});

describe("calculateAnnualAllowance", () => {
  it("computes 20% of the balance by default", () => {
    expect(calculateAnnualAllowance(103500)).toBeCloseTo(20700, 6);
  });
});

describe("validateInputs", () => {
  it("flags a payment too low to cover interest", () => {
    const issues = validateInputs({ ...DEFAULT_INPUTS, monthlyPaymentOverride: 1 });
    expect(issues.some((i) => i.field === "monthlyPaymentOverride")).toBe(true);
  });

  it("flags a negative interest rate", () => {
    const issues = validateInputs({ ...DEFAULT_INPUTS, ratePercent: -1 });
    expect(issues.some((i) => i.field === "ratePercent")).toBe(true);
  });

  it("flags zero or negative term", () => {
    const issues = validateInputs({ ...DEFAULT_INPUTS, termYears: 0 });
    expect(issues.some((i) => i.field === "termYears")).toBe(true);
  });

  it("flags an overpayment exceeding the outstanding balance", () => {
    const issues = validateInputs({ ...DEFAULT_INPUTS, balance: 1000, monthlyOverpayment: 5000 });
    expect(issues.some((i) => i.field === "monthlyOverpayment")).toBe(true);
  });

  it("flags a negative future rate", () => {
    const issues = validateInputs({
      ...DEFAULT_INPUTS,
      rateChange: { enabled: true, currentRateEndDate: "2028-07-31", futureRatePercent: -1 },
    });
    expect(issues.some((i) => i.field === "rateChange")).toBe(true);
  });

  it("passes for the untouched defaults", () => {
    const issues = validateInputs(DEFAULT_INPUTS);
    expect(issues).toHaveLength(0);
  });
});

describe("date helpers", () => {
  it("adds months and clamps day overflow across a leap year", () => {
    expect(addMonthsISO("2028-01-31", 1)).toBe("2028-02-29"); // 2028 is a leap year
    expect(addMonthsISO("2027-01-31", 1)).toBe("2027-02-28");
  });

  it("computes whole months between two dates", () => {
    expect(monthsBetweenISO("2026-07-24", "2028-07-31")).toBe(24);
    expect(monthsBetweenISO("2026-07-24", "2028-07-24")).toBe(24);
    expect(monthsBetweenISO("2026-07-24", "2028-07-20")).toBe(23);
  });
});
