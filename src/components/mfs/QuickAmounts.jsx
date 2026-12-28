"use client";

export const QuickAmounts = ({ value, onChange }) => (
  <div className="mt-3 mb-2 flex flex-wrap gap-2" aria-label="Quick amounts">
    {[500, 1000, 2000, 5000].map((amount) => (
      <button key={amount} type="button" onClick={() => onChange(String(amount))} className={`rounded-full border-[1.5px] px-3 py-1.5 text-sm transition-all ${String(value) === String(amount) ? "border-brand bg-brand-soft font-semibold text-brand shadow-[0_1px_4px_rgba(8,116,242,0.16)]" : "border-ink/18 bg-white text-ink/60 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-brand/50 hover:text-ink"}`}>
        ৳{amount}
      </button>
    ))}
  </div>
);
