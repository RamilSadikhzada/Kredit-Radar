import type { Currency } from "./calc";

export type PeriodRates = Record<string, number | null>;

export type CurrencyDeposit = {
  min: number | null; // null => not offered
  end?: PeriodRates;
  monthly?: PeriodRates;
};

export type DepositInfo = Partial<Record<Currency, CurrencyDeposit>>;

export type BankWithDeposit = {
  id: string;
  name: string;
  logo: string;
  // Optional official website for deep-linking to bank page
  website?: string;
  rates?: Record<Currency, number>; // legacy fallback
  deposit?: DepositInfo;
};

export type PayoutMode = "end" | "monthly";

export type Inputs = {
  amount: number;
  months: number;
  currency: Currency;
  payout: PayoutMode;
};

export type Eligibility = {
  eligible: boolean;
  reason?: string;
  rate: number | null; // annual rate if available
};

function rateForMonth(rates: PeriodRates | undefined, months: number): number | null {
  if (!rates) return null;
  const key = String(months);
  const v = rates[key];
  return v ?? null;
}

export function evaluateEligibility(bank: BankWithDeposit, inputs: Inputs): Eligibility {
  const dep = bank.deposit?.[inputs.currency as Currency];
  if (!dep || dep.min == null) {
    return { eligible: false, rate: null, reason: "Bu valyutada təklif yoxdur" };
  }

  if (inputs.amount < dep.min) {
    return { eligible: false, rate: null, reason: `Minimum ${dep.min} tələb olunur` };
  }

  const rates = inputs.payout === "end" ? dep.end : dep.monthly;
  const rate = rateForMonth(rates, inputs.months);
  if (rate == null) {
    return { eligible: false, rate: null, reason: "Bu müddət üçün təklif yoxdur" };
  }

  return { eligible: true, rate };
}
