"use client";

import { useState } from "react";
import { ScreenContainer } from "@/components/mfs/ScreenContainer";
import { Button } from "@/components/ui/Button";
import { Field, fieldInputClass } from "@/components/ui/Field";

export const CashOutScreen = ({ onSubmit }) => {
  const [agentNumber, setAgentNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [pin, setPin] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const success = await onSubmit({ agentNumber, amount, pin });
    if (success) {
      setAgentNumber("");
      setAmount("");
      setPin("");
    }
  };

  return (
    <ScreenContainer title="Cash Out">
      <form onSubmit={handleSubmit} className="rounded-3xl bg-white p-4 sm:p-5">
        <Field label="Agent Number" id="agentNum">
          <input
            id="agentNum"
            type="text"
            value={agentNumber}
            onChange={(event) => setAgentNumber(event.target.value)}
            className={fieldInputClass}
            placeholder="Enter 11 digit number"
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
          />
        </Field>

        <Field label="Pin Number" id="pasNum">
          <input
            id="pasNum"
            type="password"
            value={pin}
            onChange={(event) => setPin(event.target.value)}
            className={fieldInputClass}
            placeholder="Enter 4 digit pin number"
          />
        </Field>

        <Button className="mb-2 mt-7" type="submit">
          Withdraw Money
        </Button>
      </form>
    </ScreenContainer>
  );
};
