import { ScreenContainer } from "@/components/mfs/ScreenContainer";
import { TransactionItem } from "@/components/mfs/TransactionItem";
import { TRANSACTION_HISTORY } from "@/constants/mfs";

export const TransactionsScreen = () => {
  return (
    <ScreenContainer title="Transaction History" action="View All" className="sm:px-6">
      {TRANSACTION_HISTORY.map((item) => (
        <TransactionItem key={item.id} title={item.title} time={item.time} />
      ))}
    </ScreenContainer>
  );
};
