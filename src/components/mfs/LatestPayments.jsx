import { TransactionItem } from "@/components/mfs/TransactionItem";
import { LATEST_PAYMENTS } from "@/constants/mfs";

export const LatestPayments = () => {
  return (
    <div className="px-4 pb-4 pt-6 sm:px-6 sm:pb-0">
      <div className="flex justify-between pb-4">
        <div className="text-[18px] font-semibold text-ink/90">
          Latest Payment
        </div>
        <div className="cursor-pointer text-[14px] text-ink/50">View All</div>
      </div>
      {LATEST_PAYMENTS.map((item) => (
        <TransactionItem key={item.id} title={item.title} time={item.time} />
      ))}
    </div>
  );
};
