import Image from "next/image";
import { cn } from "@/lib/utils";

export const ActionCard = ({ icon, label, active = false, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-[31%] cursor-pointer rounded-2xl border px-1.5 py-4 text-[13px] transition-colors duration-200 sm:px-6 sm:py-5 sm:text-[14px]",
        active
          ? "border-brand bg-brand-soft text-brand"
          : "border-ink/10 text-ink/70 hover:bg-brand-soft",
      )}
    >
      <Image src={icon} alt="" width={24} height={24} className="mx-auto pb-2" />
      <p>{label}</p>
    </button>
  );
};
