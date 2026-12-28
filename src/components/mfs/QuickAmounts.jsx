"use client";

export const QuickAmounts = ({ value, onChange }) => (
  <div className="mb-4 flex flex-wrap gap-2" aria-label="Quick amounts">
    {[500, 1000, 2000, 5000].map((amount) => (
      <button key={amount} type="button" onClick={() => onChange(String(amount))} className={`rounded-full border px-3 py-1.5 text-sm ${String(value) === String(amount) ? "border-brand bg-brand-soft text-brand" : "border-ink/10 text-ink/60"}`}>
        ৳{amount}
      </button>
    ))}
  </div>
);
