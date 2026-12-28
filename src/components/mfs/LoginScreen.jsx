"use client";

import { useState } from "react";
import Image from "next/image";
import { PhoneShell } from "@/components/mfs/PhoneShell";
import { Button } from "@/components/ui/Button";
import { fieldInputClass } from "@/components/ui/Field";

export const LoginScreen = ({ onSubmit }) => {
  const [phone, setPhone] = useState("");
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const success = await onSubmit({ phone: phone.trim(), pin });
      if (success) { setPhone(""); setPin(""); }
    } finally { setLoading(false); }
  };

  return (
    <div className="flex min-h-dvh items-center justify-center text-center sm:px-4 sm:py-6">
      <PhoneShell innerClassName="relative flex flex-col items-center justify-center px-4 py-6">
        <Image
          src="/images/logo.png"
          alt="Payooo Logo"
          width={316}
          height={141}
          priority
          className="mx-auto h-auto w-[72%] max-w-[260px]"
        />

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-[380px] rounded-3xl border-[1.5px] border-ink/15 bg-white p-5 shadow-[var(--shadow-card)]"
        >
          <label
            className="inline-block w-full py-2 text-left font-semibold text-ink"
            htmlFor="phnNum"
          >
            Mobile Number
          </label>
          <input
            id="phnNum"
            type="tel"
            inputMode="numeric"
            pattern="[0-9]{4}"
            maxLength={4}
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className={fieldInputClass}
            placeholder="Enter your number "
            required
          />

          <label
            className="inline-block w-full py-2 text-left font-semibold text-ink"
            htmlFor="pasSw"
          >
            4 Digit Pin
          </label>
          <input
            id="pasSw"
            type={showPin ? "text" : "password"}
            inputMode="numeric"
            pattern="[0-9]{4}"
            maxLength={4}
            value={pin}
            onChange={(event) => setPin(event.target.value)}
            className={fieldInputClass}
            placeholder="Enter 4 Digit Pin"
            required
          />

          <div className="flex items-center justify-end pt-2 text-sm text-ink/60">
            <button type="button" onClick={() => setShowPin((value) => !value)} className="cursor-pointer text-ink/55 transition-colors hover:text-ink">{showPin ? "Hide PIN" : "Show PIN"}</button>
          </div>

          <Button className="mt-7" type="submit" disabled={loading}>
            {loading ? "Logging in…" : "Login"}
          </Button>
        </form>
      </PhoneShell>
    </div>
  );
};
