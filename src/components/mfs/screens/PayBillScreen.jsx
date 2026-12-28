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

  const handleSubmit = async (event) => {
    event.preventDefault();
    const success = await onSubmit({ biller, accountNumber, amount, pin });
    if (success) {
      setBiller("");
      setAccountNumber("");
      setAmount("");
      setPin("");
    }
  };

  return (
    <ScreenContainer title="Pay Bill" className="pt-3 sm:px-6 sm:pt-3">
      <form onSubmit={handleSubmit} className="rounded-3xl bg-white px-4 py-4 sm:px-6">
        <Field label="Select To Pay" id="billBank">
          <select
            id="billBank"
            value={biller}
            onChange={(event) => setBiller(event.target.value)}
            className={fieldSelectClass}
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
          />
        </Field>

        <Field label="Amount to Pay" id="billAmo">
          <input
            id="billAmo"
            type="number"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            className={fieldInputClass}
            placeholder="Add Amount to pay"
          />
        </Field>

        <Field label="Pin Number" id="billpin">
          <input
            id="billpin"
            type="password"
            value={pin}
            onChange={(event) => setPin(event.target.value)}
            className={fieldInputClass}
            placeholder="Enter 4 digit pin number"
          />
        </Field>

        <Button className="mb-2 mt-5" type="submit">
          Pay Now
        </Button>
      </form>
    </ScreenContainer>
  );
};
