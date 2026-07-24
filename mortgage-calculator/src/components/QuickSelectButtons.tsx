"use client";

interface QuickSelectButtonsProps {
  amounts: number[];
  activeAmount: number;
  onSelect: (amount: number) => void;
  formatLabel: (amount: number) => string;
}

export function QuickSelectButtons({ amounts, activeAmount, onSelect, formatLabel }: QuickSelectButtonsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {amounts.map((amount) => {
        const active = amount === activeAmount;
        return (
          <button
            key={amount}
            type="button"
            onClick={() => onSelect(amount)}
            className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${
              active
                ? "bg-teal-600 text-white shadow-sm"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            }`}
          >
            {formatLabel(amount)}
          </button>
        );
      })}
    </div>
  );
}
