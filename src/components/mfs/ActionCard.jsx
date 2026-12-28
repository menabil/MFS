import Image from "next/image";
import { cn } from "@/lib/utils";

export const ActionCard = ({ icon, label, active = false, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex h-full w-full cursor-pointer flex-col items-center justify-center rounded-2xl border px-2 py-4 text-center text-[12px] font-medium leading-tight transition-colors duration-200 sm:px-2.5 sm:py-4 sm:text-[13px]",
        active
          ? "border-brand bg-brand-soft text-brand"
          : "border-ink/10 text-ink/70 hover:bg-brand-soft",
      )}
    >
      <Image src={icon} alt="" width={24} height={24} className="mb-2 size-6 object-contain" />
      <p className="whitespace-normal break-words">{label}</p>
    </button>
  );
};
