import Image from "next/image";

export const TransactionItem = ({ title, time }) => {
  return (
    <div className="mb-3.5 rounded-xl border border-ink/10 bg-white px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex">
          <Image src="/images/dwallet.png" alt="" width={46} height={46} />
          <div className="pl-3">
            <h4 className="text-start font-semibold text-ink/70">{title}</h4>
            <p className="text-ink/70">{time}</p>
          </div>
        </div>
        <div>
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="size-6 shrink-0 cursor-pointer text-ink/70"
          >
            <circle cx="12" cy="5" r="1.75" />
            <circle cx="12" cy="12" r="1.75" />
            <circle cx="12" cy="19" r="1.75" />
          </svg>
        </div>
      </div>
    </div>
  );
};
