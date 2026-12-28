import { TransactionItem } from "@/components/mfs/TransactionItem";
import { formatTransactionTime } from "@/lib/utils";

const VISIBLE_COUNT = 4;

export const LatestPayments = ({ transactions = [], onViewAll, onSelect }) => {
  const latest = transactions.slice(0, VISIBLE_COUNT);

  return (
    <div className="px-4 pb-4 pt-6 sm:px-6 sm:pb-0">
      <div className="flex justify-between pb-4">
        <div className="text-[18px] font-semibold text-ink/90">
          Latest Payment
        </div>
        <button
          type="button"
          onClick={onViewAll}
          className="cursor-pointer text-[14px] text-ink/55 transition-colors hover:text-ink"
        >
          View All
        </button>
      </div>

      {latest.length === 0 ? (
        <p className="rounded-xl border border-dashed border-ink/10 bg-white px-4 py-6 text-center text-[14px] text-ink/50">
          No payments yet.
        </p>
      ) : (
        latest.map((item) => (
          <TransactionItem
            key={item.id}
            title={item.title}
            time={formatTransactionTime(item.timestamp)}
            amount={item.amount}
            direction={item.direction}
            onClick={() => onSelect?.(item)}
          />
        ))
      )}
    </div>
  );
};
