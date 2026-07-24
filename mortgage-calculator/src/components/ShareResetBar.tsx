"use client";

import { useState } from "react";
import { Check, Copy, Link2, RotateCcw, Save } from "lucide-react";

interface ShareResetBarProps {
  onReset: () => void;
  onSave: () => void;
  savedAt: string | null;
  summaryText: string;
}

const buttonClass =
  "inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-medium text-slate-700 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700";

export function ShareResetBar({ onReset, onSave, savedAt, summaryText }: ShareResetBarProps) {
  const [feedback, setFeedback] = useState<string | null>(null);

  const flash = (message: string) => {
    setFeedback(message);
    window.setTimeout(() => setFeedback(null), 2000);
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      flash("Link copied!");
    } catch {
      flash("Couldn't copy — copy the address bar instead.");
    }
  };

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      flash("Summary copied!");
    } catch {
      flash("Couldn't copy the summary.");
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <button type="button" onClick={copySummary} className={buttonClass}>
        <Copy size={14} />
        Copy scenario summary
      </button>
      <button type="button" onClick={copyLink} className={buttonClass}>
        <Link2 size={14} />
        Copy shareable link
      </button>
      <button type="button" onClick={onSave} className={buttonClass}>
        <Save size={14} />
        Save scenario
      </button>
      <button type="button" onClick={onReset} className={buttonClass}>
        <RotateCcw size={14} />
        Reset to default
      </button>
      {feedback && (
        <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400">
          <Check size={14} />
          {feedback}
        </span>
      )}
      {!feedback && savedAt && (
        <span className="text-xs text-slate-400">Saved {new Date(savedAt).toLocaleTimeString("en-GB")}</span>
      )}
    </div>
  );
}
