import { cn } from "@/lib/utils";

export const PhoneShell = ({ children, innerClassName = "" }) => {
  return (
    <div className="w-full sm:inline-grid sm:aspect-[462/978] sm:max-w-[462px] sm:justify-items-center sm:overflow-hidden sm:rounded-[65px] sm:border-[5px] sm:border-[#6b6b6b] sm:bg-black sm:p-[6px] sm:supports-[corner-shape:superellipse(1.45)]:rounded-[90px] sm:supports-[corner-shape:superellipse(1.45)]:[corner-shape:superellipse(1.45)]">
      <div className="z-[1] col-start-1 row-start-1 mt-[3%] hidden h-[3.7%] w-[28%] rounded-[17px] bg-black sm:block" />
      <div
        className={cn(
          "col-start-1 row-start-1 min-h-dvh w-full overflow-hidden bg-surface text-white sm:h-full sm:min-h-0 sm:overflow-y-auto sm:rounded-[54px] sm:supports-[corner-shape:superellipse(1.87)]:rounded-[101px] sm:supports-[corner-shape:superellipse(1.87)]:[corner-shape:superellipse(1.87)] sm:[scrollbar-width:none] sm:[&::-webkit-scrollbar]:hidden",
          innerClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
};
