import Image from "next/image";
import { cn } from "@/lib/utils";

export const TransactionItem = ({ title, time, amount, direction = "out", onClick, selected = false }) => {
  const isIncoming = direction === "in";

  return (
    <button type="button" onClick={onClick} className={cn("group mb-3.5 block w-full rounded-xl border-[1.5px] border-ink/15 bg-white px-4 py-3 text-left shadow-[var(--shadow-card-sm)] transition-all", onClick && "cursor-pointer hover:border-ink/30 hover:shadow-[var(--shadow-card)]", selected && "border-brand")}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0">
          <Image src="/images/dwallet.png" alt="" width={46} height={46} className="shrink-0 opacity-85 transition-opacity group-hover:opacity-100" />
          <div className="min-w-0 pl-3">
            <h4 className="truncate text-start font-semibold text-ink/70 group-hover:text-ink">{title}</h4>
            <p className="truncate text-start text-sm text-ink/50 group-hover:text-ink/75">{time}</p>
          </div>
        </div>

        {typeof amount === "number" && (
          <span
            className={cn(
              "shrink-0 text-[14px] font-semibold",
              isIncoming ? "text-emerald-600" : "text-red-500",
            )}
          >
            {isIncoming ? "+" : "-"}৳{amount.toLocaleString("en-BD", { maximumFractionDigits: 2 })}
          </span>
        )}
      </div>
    </button>
  );
};
