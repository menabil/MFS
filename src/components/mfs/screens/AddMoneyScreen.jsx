"use client";

import { useState } from "react";
import { ScreenContainer } from "@/components/mfs/ScreenContainer";
import { Button } from "@/components/ui/Button";
import { Field, fieldInputClass, fieldSelectClass } from "@/components/ui/Field";
import { BANKS } from "@/constants/mfs";

export const AddMoneyScreen = ({ onSubmit }) => {
  const [bank, setBank] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [pin, setPin] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const success = await onSubmit({ bank, accountNumber, amount, pin });
    if (success) {
      setBank("");
      setAccountNumber("");
      setAmount("");
      setPin("");
    }
  };

  return (
    <ScreenContainer title="Add Money" className="pt-3 sm:px-6 sm:pt-3">
      <form onSubmit={handleSubmit} className="rounded-3xl bg-white px-4 py-4 sm:px-6">
        <Field label="Select A Bank" id="bank">
          <select
            id="bank"
            value={bank}
            onChange={(event) => setBank(event.target.value)}
            className={fieldSelectClass}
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
          />
        </Field>

        <Field label="Pin Number" id="pinNum">
          <input
            id="pinNum"
            type="password"
            value={pin}
            onChange={(event) => setPin(event.target.value)}
            className={fieldInputClass}
            placeholder="Enter 4 digit pin number"
          />
        </Field>

        <Button className="mb-2 mt-5" type="submit">
          Add Money
        </Button>
      </form>
    </ScreenContainer>
  );
};
