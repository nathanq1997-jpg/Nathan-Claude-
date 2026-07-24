"use client";

import { useId } from "react";

interface SliderInputProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  prefix?: string;
  suffix?: string;
  helpText?: string;
  size?: "md" | "lg";
}

export function SliderInput({
  label,
  value,
  min,
  max,
  step,
  onChange,
  prefix,
  suffix,
  helpText,
  size = "md",
}: SliderInputProps) {
  const id = useId();

  const handleNumberChange = (raw: string) => {
    if (raw === "") {
      onChange(0);
      return;
    }
    const parsed = Number(raw);
    if (Number.isFinite(parsed)) onChange(parsed);
  };

  return (
    <div className="w-full">
      <div className="mb-1.5 flex items-baseline justify-between gap-2">
        <label htmlFor={id} className={`font-medium text-slate-700 dark:text-slate-200 ${size === "lg" ? "text-base" : "text-sm"}`}>
          {label}
        </label>
        <div className="flex items-center gap-1">
          {prefix && <span className="text-slate-400 dark:text-slate-500 text-sm">{prefix}</span>}
          <input
            id={id}
            type="number"
            inputMode="decimal"
            value={Number.isFinite(value) ? value : 0}
            min={min}
            max={max}
            step={step}
            onChange={(e) => handleNumberChange(e.target.value)}
            className={`w-24 rounded-lg border border-slate-300 bg-white px-2 py-1 text-right font-semibold tabular-nums text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-50 ${
              size === "lg" ? "text-lg" : "text-sm"
            }`}
          />
          {suffix && <span className="text-slate-400 dark:text-slate-500 text-sm">{suffix}</span>}
        </div>
      </div>
      <input
        type="range"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={Math.min(Math.max(value, min), max)}
        onChange={(e) => onChange(Number(e.target.value))}
        className={`slider-input w-full ${size === "lg" ? "slider-input-lg" : ""}`}
        style={{
          // Fill the track up to the current value for a clearer visual cue.
          ["--slider-fill" as string]: `${((Math.min(Math.max(value, min), max) - min) / (max - min)) * 100}%`,
        }}
      />
      {helpText && <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{helpText}</p>}
    </div>
  );
}
