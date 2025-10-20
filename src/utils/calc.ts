export type Currency = "AZN" | "USD";

export function monthlyInterest(principal: number, annualRate: number): number {
  return principal * (annualRate / 12);
}

export function totalInterestMonthly(
  principal: number,
  annualRate: number,
  months: number
): number {
  return monthlyInterest(principal, annualRate) * months;
}

export function totalInterestEnd(
  principal: number,
  annualRate: number,
  months: number
): number {
  return principal * annualRate * (months / 12);
}

export function finalAmountEnd(
  principal: number,
  annualRate: number,
  months: number
): number {
  return principal + totalInterestEnd(principal, annualRate, months);
}
