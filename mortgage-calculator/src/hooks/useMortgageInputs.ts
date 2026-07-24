"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { DEFAULT_INPUTS } from "@/lib/mortgage";
import { inputsToSearchParams, searchParamsToInputs } from "@/lib/serialize";
import { clearSavedScenario, loadScenario, saveScenario } from "@/lib/storage";
import type { MortgageInputs } from "@/lib/types";

export function useMortgageInputs() {
  const [inputs, setInputs] = useState<MortgageInputs>(DEFAULT_INPUTS);
  const [hydrated, setHydrated] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const skipNextUrlSync = useRef(true);

  // On mount: prefer a shared URL, otherwise fall back to a locally saved
  // scenario, otherwise the pre-filled defaults. This necessarily reads
  // browser-only APIs (URL, localStorage) that aren't available during SSR,
  // so hydrating state here — once, on mount — is the correct escape hatch.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = searchParamsToInputs(params);
    if (fromUrl) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setInputs(fromUrl);
    } else {
      const saved = loadScenario();
      if (saved) {
        setInputs(saved.inputs);
        setSavedAt(saved.savedAt);
      }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    if (skipNextUrlSync.current) {
      skipNextUrlSync.current = false;
      return;
    }
    const params = inputsToSearchParams(inputs);
    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState(null, "", newUrl);
  }, [inputs, hydrated]);

  const updateInputs = useCallback((patch: Partial<MortgageInputs>) => {
    setInputs((prev) => ({ ...prev, ...patch }));
  }, []);

  const reset = useCallback(() => {
    setInputs(DEFAULT_INPUTS);
    clearSavedScenario();
    setSavedAt(null);
    window.history.replaceState(null, "", window.location.pathname);
  }, []);

  const save = useCallback(() => {
    saveScenario(inputs);
    setSavedAt(new Date().toISOString());
  }, [inputs]);

  return { inputs, setInputs, updateInputs, reset, save, savedAt, hydrated };
}
