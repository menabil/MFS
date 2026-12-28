"use client";

import { useState } from "react";
import { ScreenContainer } from "@/components/mfs/ScreenContainer";
import { Button } from "@/components/ui/Button";
import { Field, fieldInputClass } from "@/components/ui/Field";
import { QuickAmounts } from "@/components/mfs/QuickAmounts";

export const TransferScreen = ({ onSubmit }) => {
  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [pin, setPin] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    let success;
    try { success = await onSubmit({ accountNumber, amount, pin }); } finally { setLoading(false); }
    if (success) {
      setAccountNumber("");
      setAmount("");
      setPin("");
    }
  };

  return (
    <ScreenContainer title="Transfer Money">
      <form onSubmit={handleSubmit} className="rounded-3xl border-[1.5px] border-ink/15 bg-white p-4 shadow-[var(--shadow-card)] sm:p-5">
        <Field label="User Account Number" id="tAgentNum">
          <input
            id="tAgentNum"
            type="text"
            value={accountNumber}
            onChange={(event) => setAccountNumber(event.target.value)}
            className={fieldInputClass}
            placeholder="Enter 11 digit number"
            required
          />
        </Field>

        <Field label="Amount" id="tCashAm">
          <input
            id="tCashAm"
            type="number"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            className={fieldInputClass}
            placeholder="Enter amount to transfer"
            min="0.01" step="any" required
          />
        </Field>
        <QuickAmounts value={amount} onChange={setAmount} />

        <Field label="Pin Number" id="tPass">
          <input
            id="tPass"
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
          {loading ? "Processing…" : "Send Now"}
        </Button>
      </form>
    </ScreenContainer>
  );
};
