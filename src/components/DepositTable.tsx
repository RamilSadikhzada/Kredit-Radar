import React, { useMemo } from "react";
import type { Currency } from "../utils/calc";
import { monthlyInterest, totalInterestEnd, totalInterestMonthly, finalAmountEnd } from "../utils/calc";
import BankRow from "./BankRowNew";
import { evaluateEligibility, type BankWithDeposit } from "../utils/deposit";

export type DepositInputs = {
  amount: number;
  months: number;
  currency: Currency;
  payout: "end" | "monthly";
};

type Props = {
  inputs: DepositInputs;
  banks: BankWithDeposit[];
};

export default function DepositTable({ inputs, banks }: Props) {
  const { eligibleRows, ineligibleRows } = useMemo(() => {
    const elig: Array<{ bank: BankWithDeposit; rate: number; monthlyIncome: number; totalIncome: number; finalAmount: number }> = [];
    const inelig: Array<{ bank: BankWithDeposit; reason: string }> = [];

    banks.forEach((b) => {
      const res = evaluateEligibility(b, inputs);
      if (res.eligible && res.rate != null) {
        const rate = res.rate;
        const monthlyIncome = monthlyInterest(inputs.amount, rate);
        const totalIncome =
          inputs.payout === "end"
            ? totalInterestEnd(inputs.amount, rate, inputs.months)
            : totalInterestMonthly(inputs.amount, rate, inputs.months);
        const finalAmount =
          inputs.payout === "end"
            ? finalAmountEnd(inputs.amount, rate, inputs.months)
            : inputs.amount + totalIncome;
        elig.push({ bank: b, rate, monthlyIncome, totalIncome, finalAmount });
      } else {
        inelig.push({ bank: b, reason: res.reason || "Uyğun deyil" });
      }
    });

    // Sort eligible by annual rate desc (user preference)
    elig.sort((a, b) => b.rate - a.rate);

    return { eligibleRows: elig, ineligibleRows: inelig };
  }, [banks, inputs]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Uyğun təkliflər</h3>
        {eligibleRows.map((r, idx) => (
          <BankRow
            key={r.bank.id}
            logo={r.bank.logo}
            name={r.bank.name}
            rate={r.rate}
            currency={inputs.currency}
            mode={inputs.payout}
            finalAmount={r.finalAmount}
            totalIncome={r.totalIncome}
            monthlyIncome={r.monthlyIncome}
            website={r.bank.website}
            minDeposit={r.bank.deposit?.[inputs.currency]?.min ?? null}
            highlightRank={idx < 3 ? idx : undefined}
          />
        ))}
        {eligibleRows.length === 0 && (
          <div className="text-slate-500 text-sm dark:text-slate-400">Seçilən parametrlərə uyğun təklif tapılmadı.</div>
        )}
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Uyğun olmayanlar</h3>
        {ineligibleRows.map((r) => (
          <BankRow
            key={r.bank.id}
            logo={r.bank.logo}
            name={r.bank.name}
            rate={0}
            currency={inputs.currency}
            mode={inputs.payout}
            finalAmount={0}
            totalIncome={0}
            monthlyIncome={0}
            disabled
            reason={r.reason}
            website={r.bank.website}
            minDeposit={r.bank.deposit?.[inputs.currency]?.min ?? null}
          />
        ))}
      </div>
    </div>
  );
}

