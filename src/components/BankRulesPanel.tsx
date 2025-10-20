import React from "react";
import type { BankWithDeposit } from "../utils/deposit";

type Props = {
  bank: BankWithDeposit;
};

export default function BankRulesPanel({ bank }: Props) {
  return (
    <div className="card p-4 sm:p-5 border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40">
      <div className="flex items-start gap-3">
        <div className="shrink-0 h-10 w-10 rounded bg-white ring-1 ring-slate-200 dark:ring-slate-700 flex items-center justify-center overflow-hidden">
          <img src={bank.logo} alt={`${bank.name} logo`} className="max-h-[80%] max-w-[80%] object-contain" />
        </div>
        <div className="min-w-0">
          <div className="font-semibold text-slate-900 dark:text-slate-100">Deposit Rules: {bank.name}</div>
          <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            This is sample placeholder content for {bank.name}. You can replace it later with the official deposit rules and conditions.
          </div>
          <ul className="mt-3 text-sm list-disc pl-5 text-slate-700 dark:text-slate-200 space-y-1">
            <li>Sample rule 1 — to be filled by you</li>
            <li>Sample rule 2 — to be filled by you</li>
            <li>Sample rule 3 — to be filled by you</li>
          </ul>
          {bank.website && (
            <a
              href={bank.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm mt-3 text-brand-700 dark:text-brand-300 hover:underline"
            >
              Visit bank website
              <svg aria-hidden="true" viewBox="0 0 20 20" className="h-3.5 w-3.5 opacity-70">
                <path fill="currentColor" d="M11.5 3a1 1 0 1 0 0 2h2.586L8.293 10.793a1 1 0 0 0 1.414 1.414L15.5 6.414V9a1 1 0 1 0 2 0V3.5a.5.5 0 0 0-.5-.5H11.5Z"/>
                <path fill="currentColor" d="M4 5a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-2a1 1 0 1 0-2 0v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h2a1 1 0 1 0 0-2H4Z"/>
              </svg>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
