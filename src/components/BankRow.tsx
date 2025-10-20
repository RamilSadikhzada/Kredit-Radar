import React from "react";
import type { Currency } from "../utils/calc";
import { formatMoney, formatPercent } from "../utils/format";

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
};

export default function BankRow({ logo, name, rate, currency, mode, finalAmount, totalIncome, monthlyIncome, website, minDeposit, disabled, reason }: Props) {
  const hasWebsite = typeof website === "string" && website.length > 0;
  const linkProps = hasWebsite
    ? { href: website as string, target: "_blank", rel: "noopener noreferrer" }
    : { href: "#", role: "link", "aria-disabled": true } as const;
  return (
    <div className={["card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4", disabled ? "opacity-10" : ""].join(" ")} aria-disabled={disabled}>
      {/* Left: logo, name, CTA */}
      <div className="min-w-0 sm:min-w-[260px] sm:flex-none flex items-center gap-3">
        <img src={logo} alt={`${name} loqosu`} className="h-10 w-10 rounded bg-white object-contain" />
        <div className="flex flex-col gap-1">
          <div className="font-semibold text-slate-900 text-base sm:text-lg">{name}</div>
          {reason && <div className="text-xs text-slate-500">{reason}</div>}
          <a href="#" className="btn-primary inline-block w-fit text-sm py-1.5 px-3">Bank səhifəsi</a>
        </div>
      </div>

      {/* Right: metrics */}
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4">
        <div className="text-sm sm:text-base sm:border-l sm:pl-4">
          <div className="text-slate-500">İllik faiz</div>
          <div className="font-semibold">{disabled ? "-" : formatPercent(rate)}</div>
        </div>
        <div className="text-sm sm:text-base sm:border-l sm:pl-4">
          <div className="text-slate-500">Aylıq gəlir</div>
          <div className="font-semibold">{disabled ? "-" : formatMoney(monthlyIncome, currency)}</div>
        </div>
        <div className="text-sm sm:text-base sm:border-l sm:pl-4">
          <div className="text-slate-500">Ümumi məbləğ</div>
          <div className="font-semibold">{disabled ? "-" : formatMoney(finalAmount, currency)}</div>
        </div>
      </div>
    </div>
  );
}
