import type { Currency } from "./calc";

// Centralized currency symbols
const currencySymbols: Record<Currency, string> = {
  AZN: "₼",
  USD: "$",
};

export function symbolFor(currency: Currency): string {
  return currencySymbols[currency];
}

// Full money formatting used across totals
export function formatMoney(value: number, currency: Currency): string {
  const symbol = symbolFor(currency);
  const formatted = value.toLocaleString("az-AZ", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${symbol} ${formatted} ${currency}`;
}

// Minimal version for compact badges like: "Min: ₼ 100"
export function formatMin(value: number, currency: Currency): string {
  const symbol = symbolFor(currency);
  const formatted = value.toLocaleString("az-AZ", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
  return `${symbol} ${formatted}`;
}

export function formatPercent(rate: number): string {
  const pct = rate * 100;
  const text = Number.isInteger(pct) ? pct.toFixed(0) : pct.toFixed(2);
  return `${text}%`;
}

