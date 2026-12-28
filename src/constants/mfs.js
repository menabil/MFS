/**
 * Demo data and shared constants for the MFS (Payooo) app
 */
export const DEMO_PHONE = "1234";
export const DEMO_PIN = "1234";
export const INITIAL_BALANCE = 45000;
export const BONUS_AMOUNT = 500;

export const BANKS = [
  "IFIC",
  "City Bank",
  "Brac Bank",
  "Al Arafah Islami Bank",
  "Basic Bank",
];

export const ACTION_ITEMS = [
  { id: "addMoney", label: "Add Money", icon: "/images/wallet.png" },
  { id: "cashOut", label: "Cashout", icon: "/images/send.png" },
  { id: "transfer", label: "Transfer Money", icon: "/images/money.png" },
  { id: "bonus", label: "Get Bonus", icon: "/images/financial.png" },
  { id: "payBill", label: "Pay Bill", icon: "/images/purse.png" },
  { id: "transactions", label: "Transactions", icon: "/images/transaction.png" },
];

export const LATEST_PAYMENTS = [
  { id: 1, title: "Electricity Bill", time: "Today 01:44 AM" },
  { id: 2, title: "Electricity Bill", time: "Today 01:44 AM" },
  { id: 3, title: "Electricity Bill", time: "Today 01:44 AM" },
  { id: 4, title: "Electricity Bill", time: "Today 01:44 AM" },
];

export const TRANSACTION_HISTORY = [
  { id: 1, title: "Electricity Bill", time: "Today 01:44 AM" },
  { id: 2, title: "Bank Deposit", time: "Today 01:44 AM" },
  { id: 3, title: "Mobile Recharge", time: "Today 01:44 AM" },
  { id: 4, title: "Gas Bill", time: "Today 01:44 AM" },
];
