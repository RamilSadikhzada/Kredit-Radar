import React, { useMemo, useState } from "react";
import type { Currency } from "../utils/calc";
import { monthlyInterest, totalInterestEnd, totalInterestMonthly, finalAmountEnd } from "../utils/calc";
import BankRow from "./BankRowNew";
import { evaluateEligibility, type BankWithDeposit } from "../utils/deposit";
import BankRulesPanel from "./BankRulesPanel";
import Collapse from "./Collapse";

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

export default function DepositTableInteractive({ inputs, banks }: Props) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleRowClick = (bankId: string) => (e: React.MouseEvent) => {
    const target = e.target as HTMLElement | null;
    if (target && target.closest && target.closest('a')) {
      // Ignore clicks on links inside the row
      return;
    }
    setExpandedId((cur) => (cur === bankId ? null : bankId));
  };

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
          <React.Fragment key={r.bank.id}>
            <div onClick={handleRowClick(r.bank.id)}>
              <BankRow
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
            </div>
            <Collapse isOpen={expandedId === r.bank.id}>
              <BankRulesPanel bank={r.bank} />
            </Collapse>
          </React.Fragment>
        ))}
        {eligibleRows.length === 0 && (
          <div className="text-slate-500 text-sm dark:text-slate-400">Seçilən parametrlərə uyğun təklif tapılmadı.</div>
        )}
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Uyğun olmayanlar</h3>
        {ineligibleRows.map((r) => (
          <React.Fragment key={r.bank.id}>
            <div onClick={handleRowClick(r.bank.id)}>
              <BankRow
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
            </div>
            <Collapse isOpen={expandedId === r.bank.id}>
              <BankRulesPanel bank={r.bank} />
            </Collapse>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
