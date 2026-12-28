import {
  COUPONS,
  DEMO_PHONE,
  DEMO_PIN,
  INITIAL_BALANCE,
  SEED_TRANSACTIONS,
} from "@/constants/mfs";

/**
 * Mock backend for the Payooo MFS app.
 *
 * Every function is async and only touches `localStorage`, so swapping in a
 * real backend later means rewriting this single module.
 */

const STATE_KEY = "payooo:state";
const SESSION_KEY = "payooo:session";

const canUseStorage = () => typeof window !== "undefined";

const buildSeedTransactions = () =>
  SEED_TRANSACTIONS.map(({ minutesAgo, ...transaction }) => ({
    ...transaction,
    timestamp: new Date(Date.now() - minutesAgo * 60000).toISOString(),
  }));

const createDefaultState = () => ({
  balance: INITIAL_BALANCE,
  transactions: buildSeedTransactions(),
  usedCoupons: [],
});

export const CASH_OUT_FEE_RATE = 0.015;

const readState = () => {
  if (!canUseStorage()) return createDefaultState();

  try {
    const raw = window.localStorage.getItem(STATE_KEY);
    if (!raw) return createDefaultState();

    const parsed = JSON.parse(raw);
    return {
      balance: typeof parsed.balance === "number" ? parsed.balance : INITIAL_BALANCE,
      transactions: Array.isArray(parsed.transactions) ? parsed.transactions : [],
      usedCoupons: Array.isArray(parsed.usedCoupons) ? parsed.usedCoupons : [],
    };
  } catch {
    return createDefaultState();
  }
};

const writeState = (state) => {
  if (canUseStorage()) {
    window.localStorage.setItem(STATE_KEY, JSON.stringify(state));
  }
  return state;
};

const normalizeAmount = (amount) => {
  const value = Number(amount);
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error("Enter a valid amount greater than 0.");
  }
  return value;
};

const assertPin = (pin) => {
  if (!pin) throw new Error("Please enter your PIN.");
  if (pin !== DEMO_PIN) throw new Error("Incorrect PIN. Please try again.");
};

const createTransaction = ({ type, title, counterparty, amount, direction, fee = 0 }) => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  type,
  title,
  counterparty,
  amount,
  direction,
  fee,
  timestamp: new Date().toISOString(),
});

const commit = ({ state, amount, direction, transaction }) =>
  writeState({
    ...state,
    balance: direction === "in" ? state.balance + amount : state.balance - amount,
    transactions: [transaction, ...state.transactions],
  });

/** Reads the persisted account state. */
export const getState = async () => readState();

/** Reads the persisted login session (or `null` when signed out). */
export const getSession = async () => {
  if (!canUseStorage()) return null;

  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

/** Signs the user in and persists the session. */
export const login = async ({ phone, pin }) => {
  const normalizedPhone = String(phone ?? "").trim();
  if (!normalizedPhone) throw new Error("Please enter your mobile number.");
  if (!pin) throw new Error("Please enter your PIN.");
  if (!/^\d{4}$/.test(normalizedPhone) || !/^\d{4}$/.test(String(pin)) || normalizedPhone !== DEMO_PHONE || pin !== DEMO_PIN) {
    throw new Error("Wrong mobile number or PIN.");
  }

  const session = { phone: normalizedPhone, loggedInAt: new Date().toISOString() };
  if (canUseStorage()) {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }
  return session;
};

/** Clears the persisted session. */
export const logout = async () => {
  if (canUseStorage()) window.localStorage.removeItem(SESSION_KEY);
  return true;
};

export const resetDemoData = async () => {
  const state = createDefaultState();
  writeState(state);
  return state;
};

export const addMoney = async ({ bank, accountNumber, amount, pin }) => {
  const state = readState();
  const normalizedAccountNumber = String(accountNumber ?? "").trim();
  if (!bank) throw new Error("Please select a bank.");
  if (!normalizedAccountNumber) throw new Error("Please enter the bank account number.");
  assertPin(pin);

  const value = normalizeAmount(amount);
  return commit({
    state,
    amount: value,
    direction: "in",
    transaction: createTransaction({
      type: "addMoney",
      title: "Add Money",
      counterparty: `${bank} • ${normalizedAccountNumber}`,
      amount: value,
      direction: "in",
    }),
  });
};

export const cashOut = async ({ agentNumber, amount, pin }) => {
  const state = readState();
  const normalizedAgentNumber = String(agentNumber ?? "").trim();
  if (!normalizedAgentNumber) throw new Error("Please enter the agent number.");
  assertPin(pin);

  const value = normalizeAmount(amount);
  const fee = Number((value * CASH_OUT_FEE_RATE).toFixed(2));
  if (value + fee > state.balance) throw new Error("Insufficient balance for this cash out, including the 1.5% fee.");

  return commit({
    state,
    amount: value + fee,
    direction: "out",
    transaction: createTransaction({
      type: "cashOut",
      title: "Cash Out",
      counterparty: normalizedAgentNumber,
      amount: value,
      direction: "out",
      fee,
    }),
  });
};

export const transfer = async ({ accountNumber, amount, pin }) => {
  const state = readState();
  const normalizedAccountNumber = String(accountNumber ?? "").trim();
  if (!normalizedAccountNumber) throw new Error("Please enter the receiver account number.");
  assertPin(pin);

  const value = normalizeAmount(amount);
  if (value > state.balance) throw new Error("Insufficient balance for this transfer.");

  return commit({
    state,
    amount: value,
    direction: "out",
    transaction: createTransaction({
      type: "transfer",
      title: "Transfer Money",
      counterparty: normalizedAccountNumber,
      amount: value,
      direction: "out",
    }),
  });
};

export const payBill = async ({ biller, accountNumber, amount, pin }) => {
  const state = readState();
  const normalizedAccountNumber = String(accountNumber ?? "").trim();
  if (!biller) throw new Error("Please select a biller.");
  if (!normalizedAccountNumber) throw new Error("Please enter the biller account number.");
  assertPin(pin);

  const value = normalizeAmount(amount);
  if (value > state.balance) throw new Error("Insufficient balance to pay this bill.");

  return commit({
    state,
    amount: value,
    direction: "out",
    transaction: createTransaction({
      type: "payBill",
      title: "Pay Bill",
      counterparty: `${biller} • ${normalizedAccountNumber}`,
      amount: value,
      direction: "out",
    }),
  });
};

export const redeemBonus = async ({ coupon }) => {
  const state = readState();
  const code = String(coupon ?? "").trim().toUpperCase();

  if (!code) throw new Error("Please enter a coupon code.");

  const value = COUPONS[code];
  if (!value) throw new Error("Invalid coupon code.");
  if (state.usedCoupons.includes(code)) {
    throw new Error("This coupon has already been used.");
  }

  return commit({
    state: { ...state, usedCoupons: [...state.usedCoupons, code] },
    amount: value,
    direction: "in",
    transaction: createTransaction({
      type: "bonus",
      title: "Bonus",
      counterparty: code,
      amount: value,
      direction: "in",
    }),
  });
};
