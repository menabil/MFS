"use client";

import { useState } from "react";
import { ScreenContainer } from "@/components/mfs/ScreenContainer";
import { Button } from "@/components/ui/Button";
import { Field, fieldInputClass } from "@/components/ui/Field";

export const BonusScreen = ({ onSubmit }) => {
  const [coupon, setCoupon] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    let success;
    try { success = await onSubmit({ coupon }); } finally { setLoading(false); }
    if (success) setCoupon("");
  };

  return (
    <ScreenContainer title="Get Bonus">
      <form onSubmit={handleSubmit} className="rounded-3xl border-[1.5px] border-ink/15 bg-white p-4 shadow-[var(--shadow-card)] sm:p-5">
        <Field label="Enter Bonus Coupon" id="cuponNum">
          <input
            id="cuponNum"
            type="text"
            value={coupon}
            onChange={(event) => setCoupon(event.target.value)}
            className={fieldInputClass}
            placeholder="Enter your coupon"
            required
          />
        </Field>

        <Button className="mb-2 mt-7" type="submit" disabled={loading}>
          {loading ? "Processing…" : "Get Bonus"}
        </Button>
      </form>
      <button type="button" onClick={() => setCoupon("SAVE500")} className="mt-3 cursor-pointer text-sm text-ink/50 underline decoration-ink/20 underline-offset-2 hover:text-brand">
        Demo coupons: SAVE500, WELCOME200, EID1000 (click to fill SAVE500)
      </button>
    </ScreenContainer>
  );
};
