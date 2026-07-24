import type { MortgageInputs } from "./types";

const STORAGE_KEY = "mortgage-calculator:saved-scenario";

export function saveScenario(inputs: MortgageInputs): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ inputs, savedAt: new Date().toISOString() }));
  } catch {
    // localStorage can throw in private-browsing modes; saving is best-effort.
  }
}

export function loadScenario(): { inputs: MortgageInputs; savedAt: string } | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function clearSavedScenario(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
