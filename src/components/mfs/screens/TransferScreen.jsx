"use client";

import { useState } from "react";
import { ScreenContainer } from "@/components/mfs/ScreenContainer";
import { Button } from "@/components/ui/Button";
import { Field, fieldInputClass } from "@/components/ui/Field";

export const TransferScreen = ({ onSubmit }) => {
  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [pin, setPin] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const success = await onSubmit({ accountNumber, amount, pin });
    if (success) {
      setAccountNumber("");
      setAmount("");
      setPin("");
    }
  };

  return (
    <ScreenContainer title="Transfer Money">
      <form onSubmit={handleSubmit} className="rounded-3xl bg-white p-4 sm:p-5">
        <Field label="User Account Number" id="tAgentNum">
          <input
            id="tAgentNum"
            type="text"
            value={accountNumber}
            onChange={(event) => setAccountNumber(event.target.value)}
            className={fieldInputClass}
            placeholder="Enter 11 digit number"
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
          />
        </Field>

        <Field label="Pin Number" id="tPass">
          <input
            id="tPass"
            type="password"
            value={pin}
            onChange={(event) => setPin(event.target.value)}
            className={fieldInputClass}
            placeholder="Enter 4 digit pin number"
          />
        </Field>

        <Button className="mb-2 mt-7" type="submit">
          Send Now
        </Button>
      </form>
    </ScreenContainer>
  );
};
