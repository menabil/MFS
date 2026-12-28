"use client";

import { useState } from "react";
import { ScreenContainer } from "@/components/mfs/ScreenContainer";
import { Button } from "@/components/ui/Button";
import { Field, fieldInputClass } from "@/components/ui/Field";
import { QuickAmounts } from "@/components/mfs/QuickAmounts";
import { CASH_OUT_FEE_RATE } from "@/lib/mfsService";

export const CashOutScreen = ({ onSubmit }) => {
  const [agentNumber, setAgentNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [pin, setPin] = useState("");
  const [loading, setLoading] = useState(false);
  const numericAmount = Number(amount);
  const fee = Number.isFinite(numericAmount) && numericAmount > 0 ? Number((numericAmount * CASH_OUT_FEE_RATE).toFixed(2)) : 0;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    let success;
    try { success = await onSubmit({ agentNumber, amount, pin }); } finally { setLoading(false); }
    if (success) {
      setAgentNumber("");
      setAmount("");
      setPin("");
    }
  };

  return (
    <ScreenContainer title="Cash Out">
      <form onSubmit={handleSubmit} className="rounded-3xl border-[1.5px] border-ink/15 bg-white p-4 shadow-[var(--shadow-card)] sm:p-5">
        <Field label="Agent Number" id="agentNum">
          <input
            id="agentNum"
            type="text"
            value={agentNumber}
            onChange={(event) => setAgentNumber(event.target.value)}
            className={fieldInputClass}
            placeholder="Enter 11 digit number"
            required
          />
        </Field>

        <Field label="Amount" id="cashAmount">
          <input
            id="cashAmount"
            type="number"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            className={fieldInputClass}
            placeholder="Enter amount to withdraw"
            min="0.01" step="any" required
          />
        </Field>
        <QuickAmounts value={amount} onChange={setAmount} />
        <p className="mb-4 -mt-2 text-sm text-ink/60">1.5% charge: ৳{fee.toLocaleString("en-BD", { maximumFractionDigits: 2 })} · Total deduction: ৳{(numericAmount > 0 ? numericAmount + fee : 0).toLocaleString("en-BD", { maximumFractionDigits: 2 })}</p>

        <Field label="Pin Number" id="pasNum">
          <input
            id="pasNum"
            type="password"
            inputMode="numeric"
            pattern="[0-9]{4}"
            maxLength={4}
            value={pin}
            onChange={(event) => setPin(event.target.value)}
            className={fieldInputClass}
            placeholder="Enter 4 digit pin number"
            required
          />
        </Field>

        <Button className="mb-2 mt-7" type="submit" disabled={loading}>
          {loading ? "Processing…" : "Withdraw Money"}
        </Button>
      </form>
    </ScreenContainer>
  );
};
