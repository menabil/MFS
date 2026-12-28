"use client";

import { useState } from "react";
import Image from "next/image";
import { PhoneShell } from "@/components/mfs/PhoneShell";
import { Button } from "@/components/ui/Button";
import { fieldInputClass } from "@/components/ui/Field";

export const LoginScreen = ({ onSubmit }) => {
  const [phone, setPhone] = useState("");
  const [pin, setPin] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const success = await onSubmit({ phone, pin });
    if (success) {
      setPhone("");
      setPin("");
    }
  };

  return (
    <div className="text-center sm:py-10">
      <PhoneShell innerClassName="flex flex-col items-center justify-center px-4 py-6">
        <Image
          src="/images/logo.png"
          alt="Payooo Logo"
          width={316}
          height={141}
          priority
          className="mx-auto"
        />

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-[400px] rounded-3xl bg-white p-5 sm:w-[400px]"
        >
          <label
            className="inline-block w-full max-w-[340px] py-2 text-left font-semibold text-ink"
            htmlFor="phnNum"
          >
            Mobile Number
          </label>
          <input
            id="phnNum"
            type="tel"
            inputMode="numeric"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className={fieldInputClass}
            placeholder="Enter your number "
          />

          <label
            className="inline-block w-full max-w-[340px] py-2 text-left font-semibold text-ink"
            htmlFor="pasSw"
          >
            4 Digit Pin
          </label>
          <input
            id="pasSw"
            type="password"
            value={pin}
            onChange={(event) => setPin(event.target.value)}
            className={fieldInputClass}
            placeholder="Enter 4 Digit Pin"
          />

          <Button className="mt-7" type="submit">
            Login
          </Button>
        </form>
      </PhoneShell>
    </div>
  );
};
