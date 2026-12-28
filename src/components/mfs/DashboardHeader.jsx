"use client";
import { useState } from "react";
import Image from "next/image";

export const DashboardHeader = ({ balance, onHome, onLogout }) => {
  const [hidden, setHidden] = useState(true);
  const formattedBalance = new Intl.NumberFormat("en-BD", { maximumFractionDigits: 2 }).format(balance);
  return (
    <div className="sticky top-0 z-[2] border-b-[1.5px] border-ink/15 bg-white px-5 pb-5 pt-3 shadow-[0_2px_10px_rgba(0,0,0,0.06)] sm:p-6">
      <div className="mt-0 flex flex-nowrap items-center justify-between gap-3 text-black sm:mt-5">
        <div className="flex min-w-0 items-center">
          <button
            type="button"
            onClick={onHome}
            aria-label="Go to home"
            className="shrink-0 cursor-pointer"
          >
            <Image src="/group.png" alt="" width={51} height={48} />
          </button>
          <div className="flex min-w-0 flex-col items-start pl-2 text-start">
            <h3 className="text-start text-[18px] font-bold">
              ৳<span>{hidden ? "••••••" : formattedBalance}</span>
              <button type="button" aria-label={hidden ? "Show balance" : "Hide balance"} onClick={() => setHidden((value) => !value)} className="ml-2 cursor-pointer text-ink/45 transition-colors hover:text-ink">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="inline size-5 align-middle" aria-hidden="true">
                  {hidden ? <><path d="M3 3l18 18"/><path d="M10.6 10.6a2 2 0 002.8 2.8"/><path d="M9.9 5.2A11 11 0 0112 5c5 0 8.3 4.1 9.5 7-.4 1-1.2 2.1-2.3 3.1"/><path d="M6.2 6.2C4.4 7.4 3.2 9.2 2.5 12c.8 2 3.9 7 9.5 7 1.3 0 2.5-.3 3.5-.8"/></> : <><path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z"/><circle cx="12" cy="12" r="2.5"/></>}
                </svg>
              </button>
            </h3>
            <p className="text-sm text-ink/55">Available Balance</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          aria-label="Log out"
          title="Log out"
          className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border-[1.5px] border-ink/20 bg-white text-ink/55 shadow-[var(--shadow-card-sm)] transition-all hover:border-ink/40 hover:bg-[#f8fafc] hover:text-ink"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="size-4"
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" x2="9" y1="12" y2="12" />
          </svg>
        </button>
      </div>
    </div>
  );
};
