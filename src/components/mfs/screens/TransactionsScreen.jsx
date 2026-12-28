import { ScreenContainer } from "@/components/mfs/ScreenContainer";
import { TransactionItem } from "@/components/mfs/TransactionItem";
import { formatTransactionTime } from "@/lib/utils";

export const TransactionsScreen = ({ transactions = [] }) => {
  return (
    <ScreenContainer title="Transaction History" className="sm:px-6">
      {transactions.length === 0 ? (
        <p className="rounded-xl border border-dashed border-ink/10 bg-white px-4 py-6 text-center text-[14px] text-ink/50">
          No transactions yet.
        </p>
      ) : (
        transactions.map((item) => (
          <TransactionItem
            key={item.id}
            title={item.title}
            time={formatTransactionTime(item.timestamp)}
            amount={item.amount}
            direction={item.direction}
          />
        ))
      )}
    </ScreenContainer>
  );
};
