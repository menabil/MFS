"use client";

import { useEffect, useState } from "react";
import { LoginScreen } from "@/components/mfs/LoginScreen";
import { PhoneShell } from "@/components/mfs/PhoneShell";
import { DashboardHeader } from "@/components/mfs/DashboardHeader";
import { ActionCard } from "@/components/mfs/ActionCard";
import { LatestPayments } from "@/components/mfs/LatestPayments";
import { TransactionDetail } from "@/components/mfs/TransactionDetail";
import { Toast } from "@/components/ui/Toast";
import { AddMoneyScreen } from "@/components/mfs/screens/AddMoneyScreen";
import { CashOutScreen } from "@/components/mfs/screens/CashOutScreen";
import { TransferScreen } from "@/components/mfs/screens/TransferScreen";
import { BonusScreen } from "@/components/mfs/screens/BonusScreen";
import { PayBillScreen } from "@/components/mfs/screens/PayBillScreen";
import { TransactionsScreen } from "@/components/mfs/screens/TransactionsScreen";
import { ACTION_ITEMS, INITIAL_BALANCE } from "@/constants/mfs";
import {
  addMoney,
  cashOut,
  getSession,
  getState,
  login,
  logout,
  payBill,
  redeemBonus,
  resetDemoData,
  transfer,
} from "@/lib/mfsService";

const SCREENS = {
  addMoney: AddMoneyScreen,
  cashOut: CashOutScreen,
  transfer: TransferScreen,
  bonus: BonusScreen,
  payBill: PayBillScreen,
};

const EMPTY_ACCOUNT = { balance: INITIAL_BALANCE, transactions: [], usedCoupons: [] };

export const MfsApp = () => {
  const [ready, setReady] = useState(false);
  const [session, setSession] = useState(null);
  const [account, setAccount] = useState(EMPTY_ACCOUNT);
  const [activeScreen, setActiveScreen] = useState(null);
  const [toast, setToast] = useState(null);
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  useEffect(() => {
    let active = true;

    (async () => {
      const [storedSession, storedState] = await Promise.all([getSession(), getState()]);
      if (!active) return;
      setSession(storedSession);
      setAccount(storedState);
      setReady(true);
    })();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const notify = (type, message) => setToast({ id: Date.now(), type, message });

  const runAction = async (action, successMessage) => {
    try {
      setAccount(await action());
      notify("success", successMessage);
      return true;
    } catch (error) {
      notify("error", error.message);
      return false;
    }
  };

  const handleLogin = async ({ phone, pin }) => {
    try {
      setSession(await login({ phone, pin }));
      setActiveScreen(null);
      notify("success", "Logged in successfully.");
      return true;
    } catch (error) {
      notify("error", error.message);
      return false;
    }
  };

  const handleLogout = async () => {
    await logout();
    setSession(null);
    setActiveScreen(null);
    setSelectedTransaction(null);
  };

  const handleTransactionReset = async () => {
    setAccount(await resetDemoData());
    setSelectedTransaction(null);
    notify("success", "Demo data reset.");
  };

  const handleViewAll = () => {
    setSelectedTransaction(null);
    setActiveScreen("transactions");
  };

  const handleActionClick = (id) => {
    setSelectedTransaction(null);
    setActiveScreen((current) => (current === id ? null : id));
  };

  const handleHome = () => {
    setSelectedTransaction(null);
    setActiveScreen(null);
  };

  const handlers = {
    addMoney: (payload) => runAction(() => addMoney(payload), "Money added successfully."),
    cashOut: (payload) => runAction(() => cashOut(payload), "Cash out successful."),
    transfer: (payload) => runAction(() => transfer(payload), "Transfer successful."),
    bonus: (payload) => runAction(() => redeemBonus(payload), "Bonus redeemed successfully."),
    payBill: (payload) => runAction(() => payBill(payload), "Bill paid successfully."),
  };

  if (!ready) return null;

  const ActiveScreen = activeScreen ? SCREENS[activeScreen] : null;

  return (
    <>
      {session ? (
        <div className="flex min-h-dvh items-center justify-center text-center sm:px-4 sm:py-6">
          <PhoneShell>
            <DashboardHeader
              balance={account.balance}
              onHome={handleHome}
              onLogout={handleLogout}
            />

            <div className="rounded-bl-2xl rounded-br-2xl bg-white p-4 sm:p-6">
              {activeScreen === null && (
                <div className="pb-6">
                  <h1 className="pb-3 text-start text-xl font-bold text-black sm:text-[24px]">
                    🔥 Welcome to Payooo!
                  </h1>
                  <p className="text-start text-[16px] leading-[26px] text-ink/50">
                    Enjoy easy and convenient financial services with us. <br />
                    Cashout charge is low and transfers are instant.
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
                    onClick={() => handleActionClick(item.id)}
                  />
                ))}
              </div>
            </div>

            {activeScreen === "transactions" ? (
              <TransactionsScreen transactions={account.transactions} onReset={handleTransactionReset} />
            ) : ActiveScreen ? (
              <ActiveScreen onSubmit={handlers[activeScreen]} />
            ) : (
              <LatestPayments
                transactions={account.transactions}
                onViewAll={handleViewAll}
                onSelect={setSelectedTransaction}
              />
            )}
            {selectedTransaction && activeScreen === null && <TransactionDetail transaction={selectedTransaction} onClose={() => setSelectedTransaction(null)} className="mx-4 mb-4" />}
          </PhoneShell>
        </div>
      ) : (
        <LoginScreen onSubmit={handleLogin} />
      )}

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </>
  );
};
