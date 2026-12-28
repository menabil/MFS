import { formatCurrency } from "@/lib/utils";

const TYPE_LABELS = {
  addMoney: "Add Money",
  cashOut: "Cash Out",
  transfer: "Transfer",
  payBill: "Pay Bill",
  bonus: "Bonus",
};

export const TransactionDetail = ({ transaction, onClose, className = "" }) => {
  if (!transaction) return null;

  return (
    <section className={`rounded-xl border-[1.5px] border-brand/25 bg-[#f6f9fe] px-4 py-3 text-left text-sm text-ink/60 shadow-[0_2px_8px_rgba(8,116,242,0.06)] ${className}`} aria-label="Transaction details">
      <div className="mb-2 flex items-center justify-between gap-3 text-ink/80">
        <h3 className="font-semibold">Transaction details</h3>
        {onClose && <button type="button" onClick={onClose} aria-label="Close transaction details" className="cursor-pointer text-ink/50 hover:text-ink">✕</button>}
      </div>
      <p>Transaction ID: {transaction.id}</p>
      <p>Type: {TYPE_LABELS[transaction.type] ?? transaction.title ?? "Transaction"}</p>
      <p>To/from: {transaction.counterparty}</p>
      <p>Amount: {formatCurrency(transaction.amount)}</p>
      <p>Fee: {formatCurrency(transaction.fee || 0)}</p>
      <p>{new Date(transaction.timestamp).toLocaleString()}</p>
    </section>
  );
};
