import Image from "next/image";
import { cn } from "@/lib/utils";

export const TransactionItem = ({ title, time, amount, direction = "out" }) => {
  const isIncoming = direction === "in";

  return (
    <div className="mb-3.5 rounded-xl border border-ink/10 bg-white px-4 py-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0">
          <Image src="/images/dwallet.png" alt="" width={46} height={46} />
          <div className="min-w-0 pl-3">
            <h4 className="truncate text-start font-semibold text-ink/70">{title}</h4>
            <p className="truncate text-ink/70">{time}</p>
          </div>
        </div>

        {typeof amount === "number" && (
          <span
            className={cn(
              "shrink-0 text-[14px] font-semibold",
              isIncoming ? "text-emerald-600" : "text-red-500",
            )}
          >
            {isIncoming ? "+" : "-"}${amount}
          </span>
        )}
      </div>
    </div>
  );
};
