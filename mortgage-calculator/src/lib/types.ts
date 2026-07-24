export type OverpaymentMethod = "reduce_term" | "reduce_payment";

export type OneOffTiming = "now" | "6m" | "1y" | "custom";

export interface OneOffOverpayment {
  amount: number;
  timing: OneOffTiming;
  /** 1-based month number, only used when timing === "custom" */
  customMonth: number;
}

export interface RateChangePlan {
  enabled: boolean;
  /** ISO date (yyyy-mm-dd) the current fixed rate ends */
  currentRateEndDate: string;
  /** Estimated future annual rate, as a percentage e.g. 5 for 5% */
  futureRatePercent: number;
}

export interface MortgageInputs {
  /** Outstanding mortgage balance in GBP */
  balance: number;
  /** Current annual interest rate, as a percentage e.g. 5.15 */
  ratePercent: number;
  /** Remaining term in years */
  termYears: number;
  /** If set, overrides the calculated standard monthly payment */
  monthlyPaymentOverride: number | null;
  /** Extra amount paid every month on top of the contractual payment */
  monthlyOverpayment: number;
  /** Optional one-off lump sum overpayment */
  oneOff: OneOffOverpayment | null;
  /** Whether overpayments shorten the term or reduce future payments */
  overpaymentMethod: OverpaymentMethod;
  /** Optional future rate change plan */
  rateChange: RateChangePlan;
  /** ISO date (yyyy-mm-dd) that month 0 of the simulation starts */
  startDate: string;
}

export interface AmortisationRow {
  /** 0-based month index */
  monthIndex: number;
  /** ISO date (yyyy-mm-dd) this payment is due */
  date: string;
  openingBalance: number;
  ratePercent: number;
  contractualPayment: number;
  interest: number;
  scheduledCapital: number;
  overpayment: number;
  totalPaid: number;
  capitalRepaid: number;
  closingBalance: number;
}

export interface MortgageSummary {
  schedule: AmortisationRow[];
  totalInterest: number;
  totalPaid: number;
  totalOverpaid: number;
  payoffMonths: number;
  payoffDate: string;
  initialMonthlyPayment: number;
}

export interface ComparisonResult {
  baseline: MortgageSummary;
  withOverpayments: MortgageSummary;
  interestSaved: number;
  monthsSaved: number;
  yearsSavedWhole: number;
  monthsSavedRemainder: number;
}

export interface AllowanceYear {
  year: number;
  startMonthIndex: number;
  openingBalance: number;
  allowance: number;
  plannedOverpayment: number;
  remainingAllowance: number;
  status: "green" | "amber" | "red";
}

export interface ScenarioResult {
  label: string;
  monthlyOverpayment: number;
  yearsSaved: number;
  monthsSavedRemainder: number;
  interestSaved: number;
  payoffDate: string;
  payoffMonths: number;
}

export interface ValidationIssue {
  field: string;
  message: string;
}
