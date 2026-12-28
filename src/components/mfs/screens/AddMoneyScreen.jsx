"use client";

import { useState } from "react";
import { ScreenContainer } from "@/components/mfs/ScreenContainer";
import { Button } from "@/components/ui/Button";
import { Field, fieldInputClass, fieldSelectClass } from "@/components/ui/Field";
import { BANKS } from "@/constants/mfs";
import { QuickAmounts } from "@/components/mfs/QuickAmounts";

export const AddMoneyScreen = ({ onSubmit }) => {
  const [bank, setBank] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [pin, setPin] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    let success;
    try { success = await onSubmit({ bank, accountNumber, amount, pin }); } finally { setLoading(false); }
    if (success) {
      setBank("");
      setAccountNumber("");
      setAmount("");
      setPin("");
    }
  };

  return (
    <ScreenContainer title="Add Money" className="pt-3 sm:px-6 sm:pt-3">
      <form onSubmit={handleSubmit} className="rounded-3xl border-[1.5px] border-ink/15 bg-white px-4 py-4 shadow-[var(--shadow-card)] sm:px-6">
        <Field label="Select A Bank" id="bank">
          <select
            id="bank"
            value={bank}
            onChange={(event) => setBank(event.target.value)}
            className={fieldSelectClass}
            required
          >
            <option value="" disabled className="text-black">
              Select a Bank
            </option>
            {BANKS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Bank Account Number" id="accNum">
          <input
            id="accNum"
            type="text"
            value={accountNumber}
            onChange={(event) => setAccountNumber(event.target.value)}
            className={fieldInputClass}
            placeholder="Enter 11 digit account number"
            required
          />
        </Field>
        <Field label="Amount to Add" id="amountSend">
          <input
            id="amountSend"
            type="number"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            className={fieldInputClass}
            placeholder="Enter amount to add"
            min="0.01" step="any" required
          />
        </Field>
        <QuickAmounts value={amount} onChange={setAmount} />

        <Field label="Pin Number" id="pinNum">
          <input
            id="pinNum"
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

        <Button className="mb-2 mt-5" type="submit" disabled={loading}>
          {loading ? "Processing…" : "Add Money"}
        </Button>
      </form>
    </ScreenContainer>
  );
};
