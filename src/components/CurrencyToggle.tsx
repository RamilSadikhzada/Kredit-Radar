import React from "react";
import type { Currency } from "../utils/calc";

type Props = {
  value: Currency;
  onChange: (c: Currency) => void;
};

const options: Currency[] = ["AZN", "USD"];

export default function CurrencyToggle({ value, onChange }: Props) {
  return (
    <div className="inline-flex rounded-lg border border-slate-200 overflow-hidden dark:border-slate-700">
      {options.map((c) => {
        const active = value === c;
        return (
          <button
            key={c}
            type="button"
            onClick={() => onChange(c)}
            className={[
              "px-3 py-1.5 text-sm font-medium",
              active ? "bg-brand-600 text-white" : "bg-white text-slate-700 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700",
            ].join(" ")}
            aria-pressed={active}
          >
            {c === "AZN" ? "₼" : "$"} {c}
          </button>
        );
      })}
    </div>
  );
}
