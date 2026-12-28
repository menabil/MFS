/**
 * Demo data and shared constants for the MFS (Payooo) app
 */
export const DEMO_PHONE = "1234";
export const DEMO_PIN = "1234";
export const INITIAL_BALANCE = 45000;

export const BANKS = [
  "IFIC",
  "City Bank",
  "Brac Bank",
  "Al Arafah Islami Bank",
  "Basic Bank",
];

export const BILLERS = [
  "DESCO (Electricity)",
  "DPDC (Electricity)",
  "Titas Gas",
  "Dhaka WASA",
  "Link3 Broadband",
  "Banglalink Postpaid",
];

export const COUPONS = {
  SAVE500: 500,
  WELCOME200: 200,
  EID1000: 1000,
};

export const ACTION_ITEMS = [
  { id: "addMoney", label: "Add Money", icon: "/images/wallet.png" },
  { id: "cashOut", label: "Cashout", icon: "/images/send.png" },
  { id: "transfer", label: "Transfer Money", icon: "/images/money.png" },
  { id: "bonus", label: "Get Bonus", icon: "/images/financial.png" },
  { id: "payBill", label: "Pay Bill", icon: "/images/purse.png" },
  { id: "transactions", label: "Transactions", icon: "/images/transaction.png" },
];

/**
 * Seed transactions used to prefill a fresh account. `minutesAgo` is converted
 * to a real timestamp by the service so the history always looks recent.
 */
export const SEED_TRANSACTIONS = [
  {
    id: "seed-1",
    type: "payBill",
    title: "Pay Bill",
    counterparty: "DESCO (Electricity)",
    amount: 1250,
    direction: "out",
    minutesAgo: 45,
  },
  {
    id: "seed-2",
    type: "addMoney",
    title: "Add Money",
    counterparty: "City Bank",
    amount: 5000,
    direction: "in",
    minutesAgo: 180,
  },
  {
    id: "seed-3",
    type: "transfer",
    title: "Transfer Money",
    counterparty: "01712345678",
    amount: 800,
    direction: "out",
    minutesAgo: 320,
  },
  {
    id: "seed-4",
    type: "cashOut",
    title: "Cash Out",
    counterparty: "01898765432",
    amount: 2000,
    direction: "out",
    minutesAgo: 1440,
  },
  {
    id: "seed-5",
    type: "payBill",
    title: "Pay Bill",
    counterparty: "Titas Gas",
    amount: 640,
    direction: "out",
    minutesAgo: 2880,
  },
];
