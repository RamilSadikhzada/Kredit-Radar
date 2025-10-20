import React from "react";

export type PayoutMode = "end" | "monthly";

type Props = {
  value: PayoutMode;
  onChange: (p: PayoutMode) => void;
};

export default function PayoutToggle({ value, onChange }: Props) {
  return (
    <div className="inline-flex rounded-lg border border-slate-200 overflow-hidden dark:border-slate-700">
      <button
        type="button"
        onClick={() => onChange("end")}
        className={[
          "px-3 py-1.5 text-sm font-medium",
          value === "end" ? "bg-brand-600 text-white" : "bg-white text-slate-700 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700",
        ].join(" ")}
        aria-pressed={value === "end"}
      >
        Müddətin sonunda
      </button>
      <button
        type="button"
        onClick={() => onChange("monthly")}
        className={[
          "px-3 py-1.5 text-sm font-medium",
          value === "monthly" ? "bg-brand-600 text-white" : "bg-white text-slate-700 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700",
        ].join(" ")}
        aria-pressed={value === "monthly"}
      >
        Aylıq
      </button>
    </div>
  );
}
