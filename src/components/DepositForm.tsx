import React, { useEffect, useId, useRef } from "react";
import type { Currency } from "@/utils/calc";
import CurrencyToggle from "./CurrencyToggle";
import DurationChips from "./DurationChips";
import PayoutToggle, { type PayoutMode } from "./PayoutToggle";

export type DepositState = {
  amount: number;
  months: number;
  currency: Currency;
  payout: PayoutMode;
};

type Props = {
  state: DepositState;
  onChange: (s: DepositState) => void;
};

export default function DepositForm({ state, onChange }: Props) {
  const amountId = useId();
  const amountRef = useRef<HTMLInputElement | null>(null);

  // Limits
  const INPUT_MIN = 1;
  const INPUT_MAX_MANUAL = 1_000_000; // hard ceiling for manual entry
  const INPUT_RANGE_MAX_INFO = 10_000_000; // shown in hint

  // Persist minimal state (nice-to-have)
  useEffect(() => {
    try {
      localStorage.setItem("kreditradar:deposit", JSON.stringify(state));
    } catch {}
  }, [state]);

  return (
    <section className="card p-4 sm:p-6 sticky top-3 z-10">
      <div className="flex flex-col sm:flex-row items-start justify-between gap-3 sm:gap-6 sm:divide-x sm:divide-slate-200 dark:sm:divide-slate-700">
        <div className="min-w-0 sm:min-w-[260px] sm:basis-[33%] sm:flex-none sm:pr-6">
          <label htmlFor={amountId} className="block text-sm font-medium text-slate-700 dark:text-slate-200">
            Depozit məbləği
          </label>
          <div className="mt-1 flex items-center gap-3">
            <input
              id={amountId}
              type="number"
              min={INPUT_MIN}
              max={INPUT_MAX_MANUAL}
              step={1}
              value={state.amount}
              onChange={(e) => {
                const raw = Number(e.target.value);
                const clamped = Math.max(INPUT_MIN, Math.min(INPUT_MAX_MANUAL, isFinite(raw) ? raw : 0));
                if (raw > INPUT_MAX_MANUAL) {
                  amountRef.current?.setCustomValidity(`Aralıq: ${INPUT_MIN} - ${INPUT_RANGE_MAX_INFO}`);
                  amountRef.current?.reportValidity();
                } else {
                  amountRef.current?.setCustomValidity("");
                }
                onChange({ ...state, amount: clamped });
              }}
              className="w-40 rounded-lg border-slate-300 focus:border-brand-500 focus:ring-brand-500 bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100 dark:border-slate-600"
              ref={amountRef}
              aria-describedby="amount-help"
              title={`Aralıq: ${INPUT_MIN} - ${INPUT_RANGE_MAX_INFO}`}
            />
            <CurrencyToggle value={state.currency} onChange={(c) => onChange({ ...state, currency: c })} />
          </div>
          <div className="mt-3 w-fit max-w-full">
            <input
              type="range"
              min={100}
              max={100000}
              step={100}
              value={Math.min(Math.max(state.amount, 100), 100000)}
              onChange={(e) => onChange({ ...state, amount: Number(e.target.value) })}
              className="w-full sm:w-[330px]"
              aria-label="Depozit məbləği sürgüsü"
            />
            <div className="mt-2 inline-flex flex-nowrap gap-2 w-fit overflow-visible" aria-label="Tez artırma">
              {[50, 100, 500, 1000, 5000, 10000].map((inc) => (
                <button
                  key={inc}
                  type="button"
                  onClick={() =>
                    onChange({
                      ...state,
                      amount: Math.min(100000, Math.max(100, state.amount + inc)),
                    })
                  }
                  className="px-2.5 py-1.5 text-sm rounded-md border border-slate-200 hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  title={`+${inc}`}
                >
                  {inc}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="min-w-0 sm:min-w-[240px] sm:basis-[37%] sm:flex-none sm:pl-8">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">Müddət (ay)</label>
          <div className="mt-1 text-sm text-slate-600">
            Seçilmiş müddət: <span className="font-semibold">{state.months} ay</span>
          </div>
          <div className="mt-3">
            <DurationChips value={state.months} onChange={(m) => onChange({ ...state, months: m })} />
          </div>
        </div>

        <div className="min-w-0 sm:min-w-[220px] sm:basis-[25%] sm:flex-none sm:pl-8">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">Faiz ödənilməsi</label>
          <div className="mt-2">
            <PayoutToggle value={state.payout} onChange={(p) => onChange({ ...state, payout: p })} />
          </div>
        </div>
      </div>
    </section>
  );
}


