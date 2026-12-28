import Image from "next/image";
import { cn } from "@/lib/utils";

export const ActionCard = ({ icon, label, active = false, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group flex h-full w-full cursor-pointer flex-col items-center justify-center rounded-2xl border-[1.5px] px-2 py-4 text-center text-[12px] font-medium leading-tight transition-all duration-200 sm:px-2.5 sm:py-4 sm:text-[13px]",
        active
          ? "border-brand bg-brand-soft text-brand shadow-[var(--shadow-brand)]"
          : "border-ink/18 bg-white text-ink/60 shadow-[var(--shadow-card-sm)] hover:border-ink/35 hover:bg-[#fafbfd] hover:text-ink hover:shadow-[var(--shadow-card)]",
      )}
    >
      <Image src={icon} alt="" width={24} height={24} className={cn("mb-2 size-6 object-contain", active ? "opacity-100 contrast-110" : "opacity-75 transition-all duration-200 group-hover:opacity-100 group-hover:contrast-110")} />
      <p className="whitespace-normal break-words">{label}</p>
    </button>
  );
};
