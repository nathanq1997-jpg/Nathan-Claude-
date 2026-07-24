/** Date helpers, all operating on UTC to avoid timezone drift and to correctly
 * account for leap years when adding months/days. */

export function parseISODate(iso: string): { year: number; month: number; day: number } {
  const [y, m, d] = iso.split("-").map(Number);
  return { year: y, month: m, day: d };
}

export function toISODate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function daysInMonth(year: number, monthIndex0: number): number {
  return new Date(Date.UTC(year, monthIndex0 + 1, 0)).getUTCDate();
}

/** Add `months` calendar months to an ISO date, clamping the day when the
 * target month is shorter (e.g. 31 Jan + 1 month -> 28/29 Feb). */
export function addMonthsISO(iso: string, months: number): string {
  const { year, month, day } = parseISODate(iso);
  const totalMonths = (month - 1) + months;
  const targetYear = year + Math.floor(totalMonths / 12);
  const targetMonthIndex0 = ((totalMonths % 12) + 12) % 12;
  const clampedDay = Math.min(day, daysInMonth(targetYear, targetMonthIndex0));
  const date = new Date(Date.UTC(targetYear, targetMonthIndex0, clampedDay));
  return toISODate(date);
}

/** Whole months between two ISO dates (b - a), truncated. Used to schedule
 * rate changes and one-off overpayments against the simulation start date. */
export function monthsBetweenISO(a: string, b: string): number {
  const da = parseISODate(a);
  const db = parseISODate(b);
  let months = (db.year - da.year) * 12 + (db.month - da.month);
  if (db.day < da.day) months -= 1;
  return months;
}

export function formatMonthYear(iso: string): string {
  const { year, month } = parseISODate(iso);
  const date = new Date(Date.UTC(year, month - 1, 1));
  return date.toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
}

export function todayISO(): string {
  return toISODate(new Date());
}
