"use client";

import { useState } from "react";
import { ScreenContainer } from "@/components/mfs/ScreenContainer";
import { Button } from "@/components/ui/Button";
import { Field, fieldInputClass } from "@/components/ui/Field";

export const BonusScreen = ({ onSubmit }) => {
  const [coupon, setCoupon] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const success = await onSubmit({ coupon });
    if (success) setCoupon("");
  };

  return (
    <ScreenContainer title="Get Bonus">
      <form onSubmit={handleSubmit} className="rounded-3xl bg-white p-4 sm:p-5">
        <Field label="Enter Bonus Coupon" id="cuponNum">
          <input
            id="cuponNum"
            type="text"
            value={coupon}
            onChange={(event) => setCoupon(event.target.value)}
            className={fieldInputClass}
            placeholder="Enter your coupon"
          />
        </Field>

        <Button className="mb-2 mt-7" type="submit">
          Get Bonus
        </Button>
      </form>
    </ScreenContainer>
  );
};
