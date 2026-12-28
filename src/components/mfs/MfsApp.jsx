"use client";

import { useState } from "react";
import { LoginScreen } from "@/components/mfs/LoginScreen";
import { PhoneShell } from "@/components/mfs/PhoneShell";
import { DashboardHeader } from "@/components/mfs/DashboardHeader";
import { ActionCard } from "@/components/mfs/ActionCard";
import { LatestPayments } from "@/components/mfs/LatestPayments";
import { AddMoneyScreen } from "@/components/mfs/screens/AddMoneyScreen";
import { CashOutScreen } from "@/components/mfs/screens/CashOutScreen";
import { TransferScreen } from "@/components/mfs/screens/TransferScreen";
import { BonusScreen } from "@/components/mfs/screens/BonusScreen";
import { PayBillScreen } from "@/components/mfs/screens/PayBillScreen";
import { TransactionsScreen } from "@/components/mfs/screens/TransactionsScreen";
import {
  ACTION_ITEMS,
  BONUS_AMOUNT,
  DEMO_PHONE,
  DEMO_PIN,
  INITIAL_BALANCE,
} from "@/constants/mfs";

const SCREENS = {
  addMoney: AddMoneyScreen,
  cashOut: CashOutScreen,
  transfer: TransferScreen,
  bonus: BonusScreen,
  payBill: PayBillScreen,
  transactions: TransactionsScreen,
};

export const MfsApp = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [balance, setBalance] = useState(INITIAL_BALANCE);
  const [activeScreen, setActiveScreen] = useState(null);

  const handleLogin = ({ phone, pin }) => {
    if (phone === DEMO_PHONE && pin === DEMO_PIN) {
      alert("Login Successful");
      setIsLoggedIn(true);
      setActiveScreen(null);
    } else if (phone === "") {
      alert("Please Give Phone Number");
    } else if (pin === "") {
      alert("Please Give Pin Number");
    } else {
      alert("Wrong Information");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveScreen(null);
  };

  const verifyPin = (pin) => {
    if (pin === DEMO_PIN) return true;
    if (pin === "") {
      alert("Please Give Pin Number");
      return false;
    }
    alert("Wrong Information");
    return false;
  };

  const handlers = {
    addMoney: ({ amount, pin }) => {
      if (verifyPin(pin)) setBalance((value) => value + parseInt(amount));
    },
    cashOut: ({ amount, pin }) => {
      if (verifyPin(pin)) setBalance((value) => value - parseInt(amount));
    },
    transfer: ({ amount, pin }) => {
      if (verifyPin(pin)) setBalance((value) => value - parseInt(amount));
    },
    bonus: ({ coupon }) => {
      if (coupon === DEMO_PIN) setBalance((value) => value + BONUS_AMOUNT);
      else if (coupon === "") alert("Please Give Pin Number");
      else alert("Wrong Information");
    },
    payBill: ({ amount, pin }) => {
      if (verifyPin(pin)) setBalance((value) => value - parseInt(amount));
    },
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  const ActiveScreen = activeScreen ? SCREENS[activeScreen] : null;

  return (
    <div className="text-center sm:mt-10">
      <PhoneShell>
        <DashboardHeader balance={balance} onLogout={handleLogout} />

        <div className="rounded-bl-2xl rounded-br-2xl bg-white p-4 sm:p-6">
          {activeScreen === null && (
            <div className="pb-6">
              <h1 className="pb-3 text-start text-xl font-bold text-black sm:text-[24px]">
                🔥 Welcome to Payooo!
              </h1>
              <p className="text-start text-[16px] leading-[26px] text-ink/50">
                Enjoy easy and convenient financial services with us. <br />
                Cashout charge is low and
              </p>
            </div>
          )}

          <div className="flex flex-wrap justify-between gap-y-4">
            {ACTION_ITEMS.map((item) => (
              <ActionCard
                key={item.id}
                icon={item.icon}
                label={item.label}
                active={activeScreen === item.id}
                onClick={() => setActiveScreen(item.id)}
              />
            ))}
          </div>
        </div>

        {ActiveScreen ? (
          <ActiveScreen onSubmit={handlers[activeScreen]} />
        ) : (
          <LatestPayments />
        )}
      </PhoneShell>
    </div>
  );
};
