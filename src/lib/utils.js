import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges multiple Tailwind and standard class names together safely without conflicts.
 * @param {...(string|boolean|undefined|null|Record<string, boolean>)} inputs
 * @returns {string}
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/** Formats a numeric amount as Bangladeshi taka. */
export function formatCurrency(amount) {
  const value = Number(amount);
  if (!Number.isFinite(value)) return "৳0";
  return `৳${new Intl.NumberFormat("en-BD", { maximumFractionDigits: 2 }).format(value)}`;
}

/**
 * Formats an ISO timestamp into a short, human readable label.
 * @param {string} timestamp
 * @returns {string}
 */
export function formatTransactionTime(timestamp) {
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return "";

  const time = date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  const today = new Date();
  const isToday = date.toDateString() === today.toDateString();

  if (isToday) return `Today ${time}`;

  const day = date.toLocaleDateString("en-US", { day: "2-digit", month: "short" });
  return `${day}, ${time}`;
}
