"use client";

import { useState } from "react";
import { ScreenContainer } from "@/components/mfs/ScreenContainer";
import { Button } from "@/components/ui/Button";
import { Field, fieldInputClass, fieldSelectClass } from "@/components/ui/Field";
import { BILLERS } from "@/constants/mfs";

export const PayBillScreen = ({ onSubmit }) => {
  const [biller, setBiller] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [pin, setPin] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    let success;
    try { success = await onSubmit({ biller, accountNumber, amount, pin }); } finally { setLoading(false); }
    if (success) {
      setBiller("");
      setAccountNumber("");
      setAmount("");
      setPin("");
    }
  };

  return (
    <ScreenContainer title="Pay Bill" className="pt-3 sm:px-6 sm:pt-3">
      <form onSubmit={handleSubmit} className="rounded-3xl border-[1.5px] border-ink/15 bg-white px-4 py-4 shadow-[var(--shadow-card)] sm:px-6">
        <Field label="Select To Pay" id="billBank">
          <select
            id="billBank"
            value={biller}
            onChange={(event) => setBiller(event.target.value)}
            className={fieldSelectClass}
            required
          >
            <option value="" disabled className="text-black">
              Select biller
            </option>
            {BILLERS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Biller Account Number" id="billNum">
          <input
            id="billNum"
            type="text"
            value={accountNumber}
            onChange={(event) => setAccountNumber(event.target.value)}
            className={fieldInputClass}
            placeholder="Enter account number"
            required
          />
        </Field>

        <Field label="Amount to Pay" id="billAmo">
          <input
            id="billAmo"
            type="number"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            className={fieldInputClass}
            placeholder="Enter amount to pay"
            min="0.01" step="any" required
          />
        </Field>

        <Field label="Pin Number" id="billpin">
          <input
            id="billpin"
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
          {loading ? "Processing…" : "Pay Now"}
        </Button>
      </form>
    </ScreenContainer>
  );
};
