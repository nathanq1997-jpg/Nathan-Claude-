"use client";

import { useState } from "react";

interface ShareResetBarProps {
  onReset: () => void;
  onSave: () => void;
  savedAt: string | null;
  summaryText: string;
}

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
      <button
        type="button"
        onClick={copySummary}
        className="rounded-full bg-slate-100 px-3.5 py-1.5 font-medium text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
      >
        Copy scenario summary
      </button>
      <button
        type="button"
        onClick={copyLink}
        className="rounded-full bg-slate-100 px-3.5 py-1.5 font-medium text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
      >
        Copy shareable link
      </button>
      <button
        type="button"
        onClick={onSave}
        className="rounded-full bg-slate-100 px-3.5 py-1.5 font-medium text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
      >
        Save scenario
      </button>
      <button
        type="button"
        onClick={onReset}
        className="rounded-full bg-slate-100 px-3.5 py-1.5 font-medium text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
      >
        Reset to default
      </button>
      {feedback && <span className="text-teal-700 dark:text-teal-400">{feedback}</span>}
      {!feedback && savedAt && (
        <span className="text-xs text-slate-400">Saved {new Date(savedAt).toLocaleTimeString("en-GB")}</span>
      )}
    </div>
  );
}
