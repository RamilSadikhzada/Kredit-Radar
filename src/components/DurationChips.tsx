import React from "react";

type Props = {
  value: number;
  options?: number[];
  onChange: (v: number) => void;
};

export default function DurationChips({ value, onChange, options = [1, 3, 6, 9, 12, 18, 24, 36] }: Props) {
  const sorted = [...options];
  // Ensure the expected order
  sorted.sort((a, b) => a - b);
  return (
    <div className="grid grid-cols-4 gap-2 max-w-[420px]">
      {sorted.map((m) => {
        const active = value === m;
        return (
          <button
            key={m}
            type="button"
            onClick={() => onChange(m)}
            className={[
              "h-9 w-full px-0 text-sm rounded-md border inline-flex items-center justify-center",
              active
                ? "bg-brand-600 text-white border-brand-600 shadow-sm"
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700 dark:hover:bg-slate-700",
            ].join(" ")}
            aria-pressed={active}
          >
            {m} ay
          </button>
        );
      })}
    </div>
  );
}
