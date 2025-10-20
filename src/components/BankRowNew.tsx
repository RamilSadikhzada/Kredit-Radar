import React from "react";
import type { Currency } from "../utils/calc";
import { formatMoney, formatPercent, formatMin } from "../utils/format";

type Props = {
  logo: string;
  name: string;
  rate: number;
  currency: Currency;
  mode: "end" | "monthly";
  finalAmount: number;
  totalIncome: number;
  monthlyIncome: number;
  website?: string;
  minDeposit?: number | null;
  disabled?: boolean;
  reason?: string;
  // 0,1,2 => highlight ranks for best offers
  highlightRank?: number;
};

export default function BankRowNew({ logo, name, rate, currency, mode, finalAmount, totalIncome, monthlyIncome, website, minDeposit, disabled, reason, highlightRank }: Props) {
  const hasWebsite = typeof website === "string" && website.length > 0;
  const linkProps = hasWebsite
    ? { href: website as string, target: "_blank", rel: "noopener noreferrer" }
    : { href: "#", role: "link", "aria-disabled": true } as const;
  const highlightClass =
    typeof highlightRank === "number"
      ? `highlight-card highlight-animate highlight-glow ${highlightRank === 0 ? "hc-1" : highlightRank === 1 ? "hc-2" : "hc-3"}`
      : "";

  return (
    <div className={["card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4", disabled ? "opacity-10" : "", highlightClass].join(" ")} aria-disabled={disabled}>
      {typeof highlightRank === "number" && (
        <div className="top-badge" aria-label={`Top ${highlightRank + 1} təklif`}>
          <svg viewBox="0 0 24 24" className="w-3 h-3" aria-hidden="true" fill="currentColor">
            <path d="M12 3l2.1 4.26 4.7.68-3.4 3.31.8 4.75L12 14.77 7.8 16l.8-4.75-3.4-3.31 4.7-.68L12 3z"/>
          </svg>
          Top {highlightRank + 1}
        </div>
      )}
      {/* Corner accents removed per request */}
      {/* Left: logo, name, CTA */}
      <div className="min-w-0 sm:min-w-[260px] sm:flex-none flex items-center gap-4">
        <div className="shrink-0 h-14 w-14 sm:h-16 sm:w-16 rounded-xl bg-white ring-1 ring-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <img
            src={logo}
            alt={`${name} loqosu`}
            className="max-h-[80%] max-w-[80%] object-contain"
          />
        </div>
        <div className="flex flex-col gap-1">
          <div className="font-semibold text-slate-900 dark:text-slate-100 text-base sm:text-lg">{name}</div>
          {reason && <div className="text-xs text-slate-500 dark:text-slate-400">{reason}</div>}
          <a
            {...linkProps}
            className={[
              "inline-flex items-center gap-1 text-sm italic",
              "text-slate-600/90 hover:text-brand-700 dark:text-slate-300 dark:hover:text-brand-300",
              "transition-colors rounded px-0.5",
              hasWebsite ? "cursor-pointer" : "cursor-not-allowed opacity-60",
            ].join(" ")}
          >
            Bank səhifəsi
            <svg aria-hidden="true" viewBox="0 0 20 20" className="h-3.5 w-3.5 opacity-70">
              <path fill="currentColor" d="M11.5 3a1 1 0 1 0 0 2h2.586L8.293 10.793a1 1 0 0 0 1.414 1.414L15.5 6.414V9a1 1 0 1 0 2 0V3.5a.5.5 0 0 0-.5-.5H11.5Z"/>
              <path fill="currentColor" d="M4 5a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-2a1 1 0 1 0-2 0v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h2a1 1 0 1 0 0-2H4Z"/>
            </svg>
          </a>
          {typeof minDeposit === "number" && (
            <div className="text-[11px] leading-4 text-slate-500/80 dark:text-slate-400 mt-0.5">
              <span className="mr-1">Min:</span>
              <span className="font-medium text-slate-700 dark:text-slate-200">{formatMin(minDeposit, currency)}</span>
            </div>
          )}
        </div>
      </div>

      {/* Right: metrics */}
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4">
        <div className="text-sm sm:text-base sm:border-l sm:pl-4 sm:border-slate-200 dark:sm:border-slate-700">
          <div className="text-slate-500 dark:text-slate-400">İllik faiz</div>
          <div className="font-semibold text-slate-900 dark:text-slate-100">{disabled ? "-" : formatPercent(rate)}</div>
        </div>
        <div className="text-sm sm:text-base sm:border-l sm:pl-4 sm:border-slate-200 dark:sm:border-slate-700">
          <div className="text-slate-500 dark:text-slate-400">Aylıq gəlir</div>
          <div className="font-semibold text-slate-900 dark:text-slate-100">{disabled ? "-" : formatMoney(monthlyIncome, currency)}</div>
        </div>
        <div className="text-sm sm:text-base sm:border-l sm:pl-4 sm:border-slate-200 dark:sm:border-slate-700">
          <div className="text-slate-500 dark:text-slate-400">Ümumi məbləğ</div>
          <div className="font-semibold text-slate-900 dark:text-slate-100">{disabled ? "-" : formatMoney(finalAmount, currency)}</div>
        </div>
      </div>
    </div>
  );
}

