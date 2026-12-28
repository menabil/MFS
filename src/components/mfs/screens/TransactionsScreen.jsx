"use client";

import { useMemo, useState } from "react";
import { ScreenContainer } from "@/components/mfs/ScreenContainer";
import { TransactionItem } from "@/components/mfs/TransactionItem";
import { formatTransactionTime } from "@/lib/utils";
import { TransactionDetail } from "@/components/mfs/TransactionDetail";

export const TransactionsScreen = ({ transactions = [], onReset }) => {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const filtered = useMemo(() => transactions.filter((item) => {
    const directionMatch = filter === "All" || (filter === "In" ? item.direction === "in" : item.direction === "out");
    const text = `${item.title} ${item.counterparty} ${item.type}`.toLowerCase();
    return directionMatch && text.includes(query.trim().toLowerCase());
  }), [transactions, filter, query]);

  return (
    <ScreenContainer title="Transaction History" className="pb-10 sm:px-6">
      <input aria-label="Search transactions" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search transactions" className="mb-3 w-full rounded-xl border-[1.5px] border-ink/20 bg-white px-4 py-3 text-sm text-ink shadow-[0_1px_2px_rgba(0,0,0,0.04)] outline-none focus:border-brand focus:ring-2 focus:ring-brand/15" />
      <div className="mb-4 flex gap-2">
        {["All", "In", "Out"].map((item) => <button key={item} type="button" onClick={() => setFilter(item)} className={`rounded-full border-[1.5px] px-4 py-1.5 text-sm transition-all ${filter === item ? "border-brand bg-brand-soft font-semibold text-brand shadow-[0_1px_4px_rgba(8,116,242,0.16)]" : "border-ink/18 bg-white text-ink/60 shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:border-brand/50 hover:text-ink"}`}>{item}</button>)}
      </div>
      {filtered.length === 0 ? <p className="rounded-xl border border-dashed border-ink/10 bg-white px-4 py-6 text-center text-[14px] text-ink/50">No matching transactions.</p> : filtered.map((item) => (
        <div key={item.id}>
          <TransactionItem title={item.title} time={formatTransactionTime(item.timestamp)} amount={item.amount} direction={item.direction} selected={selected?.id === item.id} onClick={() => setSelected(selected?.id === item.id ? null : item)} />
          {selected?.id === item.id && <TransactionDetail transaction={item} className="-mt-2 mb-3 rounded-t-none" />}
        </div>
      ))}
      <button type="button" onClick={() => { setFilter("All"); setQuery(""); setSelected(null); onReset?.(); }} className="mt-4 w-full cursor-pointer rounded-xl border-[1.5px] border-ink/20 bg-white px-4 py-2.5 text-sm font-medium text-ink/65 shadow-[var(--shadow-card-sm)] transition-all hover:border-red-400 hover:bg-red-50 hover:text-red-600">Reset Demo Data</button>
    </ScreenContainer>
  );
};
