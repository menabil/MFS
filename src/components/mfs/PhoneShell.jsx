import { cn } from "@/lib/utils";
import { StatusBar } from "@/components/mfs/StatusBar";

export const PhoneShell = ({ children, innerClassName = "" }) => {
  return (
    <div className="mfs-phone-frame relative h-dvh w-full">
      <div className="pointer-events-none absolute left-1/2 top-[20px] z-[10] hidden h-[28px] w-[112px] -translate-x-1/2 rounded-full bg-black sm:block" />
      <div className="pointer-events-none absolute inset-x-0 top-[22px] z-[11] hidden w-full px-8 sm:block">
        <StatusBar />
      </div>
      <div
        className={cn(
          "mfs-phone-screen absolute inset-0 h-full min-h-0 w-full overflow-y-auto overflow-x-hidden overscroll-contain bg-surface text-white [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          innerClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
};
