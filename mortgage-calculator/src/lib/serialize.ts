import type { MortgageInputs, OneOffTiming, OverpaymentMethod } from "./types";
import { DEFAULT_INPUTS } from "./mortgage";

/** Encodes the calculator's inputs into a flat query-param object, and
 * decodes them back. Kept intentionally short/terse since these end up in a
 * shareable URL. */

const KEYS = {
  balance: "b",
  ratePercent: "r",
  termYears: "t",
  monthlyPaymentOverride: "pmt",
  monthlyOverpayment: "op",
  oneOffAmount: "oa",
  oneOffTiming: "ot",
  oneOffCustomMonth: "ocm",
  overpaymentMethod: "m",
  rateChangeEnabled: "rc",
  rateChangeEndDate: "rce",
  rateChangeFutureRate: "rcf",
} as const;

export function inputsToSearchParams(inputs: MortgageInputs): URLSearchParams {
  const params = new URLSearchParams();
  params.set(KEYS.balance, String(inputs.balance));
  params.set(KEYS.ratePercent, String(inputs.ratePercent));
  params.set(KEYS.termYears, String(inputs.termYears));
  if (inputs.monthlyPaymentOverride != null) {
    params.set(KEYS.monthlyPaymentOverride, String(inputs.monthlyPaymentOverride));
  }
  params.set(KEYS.monthlyOverpayment, String(inputs.monthlyOverpayment));
  if (inputs.oneOff) {
    params.set(KEYS.oneOffAmount, String(inputs.oneOff.amount));
    params.set(KEYS.oneOffTiming, inputs.oneOff.timing);
    params.set(KEYS.oneOffCustomMonth, String(inputs.oneOff.customMonth));
  }
  params.set(KEYS.overpaymentMethod, inputs.overpaymentMethod);
  if (inputs.rateChange.enabled) {
    params.set(KEYS.rateChangeEnabled, "1");
    params.set(KEYS.rateChangeEndDate, inputs.rateChange.currentRateEndDate);
    params.set(KEYS.rateChangeFutureRate, String(inputs.rateChange.futureRatePercent));
  }
  return params;
}

function num(params: URLSearchParams, key: string): number | null {
  const raw = params.get(key);
  if (raw === null) return null;
  const value = Number(raw);
  return Number.isFinite(value) ? value : null;
}

export function searchParamsToInputs(params: URLSearchParams): MortgageInputs | null {
  if (![...params.keys()].length) return null;

  const balance = num(params, KEYS.balance);
  const ratePercent = num(params, KEYS.ratePercent);
  const termYears = num(params, KEYS.termYears);
  if (balance === null || ratePercent === null || termYears === null) return null;

  const monthlyPaymentOverride = num(params, KEYS.monthlyPaymentOverride);
  const monthlyOverpayment = num(params, KEYS.monthlyOverpayment) ?? 0;

  const oneOffAmount = num(params, KEYS.oneOffAmount);
  const oneOffTiming = params.get(KEYS.oneOffTiming) as OneOffTiming | null;
  const oneOffCustomMonth = num(params, KEYS.oneOffCustomMonth) ?? 1;

  const overpaymentMethod = (params.get(KEYS.overpaymentMethod) as OverpaymentMethod | null) ?? "reduce_term";

  const rateChangeEnabled = params.get(KEYS.rateChangeEnabled) === "1";
  const rateChangeEndDate = params.get(KEYS.rateChangeEndDate) ?? DEFAULT_INPUTS.rateChange.currentRateEndDate;
  const rateChangeFutureRate = num(params, KEYS.rateChangeFutureRate) ?? DEFAULT_INPUTS.rateChange.futureRatePercent;

  return {
    balance,
    ratePercent,
    termYears,
    monthlyPaymentOverride,
    monthlyOverpayment,
    oneOff:
      oneOffAmount !== null && oneOffTiming
        ? { amount: oneOffAmount, timing: oneOffTiming, customMonth: oneOffCustomMonth }
        : null,
    overpaymentMethod,
    rateChange: {
      enabled: rateChangeEnabled,
      currentRateEndDate: rateChangeEndDate,
      futureRatePercent: rateChangeFutureRate,
    },
    startDate: DEFAULT_INPUTS.startDate,
  };
}
