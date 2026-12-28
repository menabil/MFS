"use client";

import { useState } from "react";
import { ScreenContainer } from "@/components/mfs/ScreenContainer";
import { Button } from "@/components/ui/Button";
import { Field, fieldInputClass, fieldSelectClass } from "@/components/ui/Field";
import { BANKS } from "@/constants/mfs";

export const PayBillScreen = ({ onSubmit }) => {
  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [pin, setPin] = useState("");

  const handleSubmit = () => {
    onSubmit({ accountNumber, amount, pin });
    setAccountNumber("");
    setAmount("");
    setPin("");
  };

  return (
    <ScreenContainer title="Pay Bill" className="pt-3 sm:px-6 sm:pt-3">
      <div className="rounded-3xl bg-white px-4 py-4 sm:px-6">
        <Field label="Select To Pay" id="billBank">
          <select id="billBank" defaultValue="" className={fieldSelectClass}>
            <option value="" disabled className="text-black">
              Select back
            </option>
            {BANKS.map((bank) => (
              <option key={bank} value={bank}>
                {bank}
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

        <Button className="mb-2 mt-5" onClick={handleSubmit}>
          Pay Now
        </Button>
      </div>
    </ScreenContainer>
  );
};
