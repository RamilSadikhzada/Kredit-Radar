import React, { useEffect, useState } from "react";
import DepositForm, { type DepositState } from "./DepositForm";
import DepositTable from "./DepositTableInteractive";
import type { BankWithDeposit } from "../utils/deposit";

type Props = {
  banks: BankWithDeposit[];
};

export default function DepositCompare({ banks }: Props) {
  const [state, setState] = useState<DepositState>(() => {
    try {
      const raw = localStorage.getItem("kreditradar:deposit");
      if (raw) return JSON.parse(raw);
    } catch {}
    return { amount: 10000, months: 12, currency: "USD", payout: "end" };
  });

  // Basic range safety
  useEffect(() => {
    setState((s) => ({
      ...s,
      amount: isFinite(s.amount) ? Math.max(0, s.amount) : 0,
      months: isFinite(s.months) ? Math.max(1, Math.round(s.months)) : 1,
    }));
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <DepositForm state={state} onChange={setState} />
      <DepositTable inputs={state} banks={banks} />
    </div>
  );
}
