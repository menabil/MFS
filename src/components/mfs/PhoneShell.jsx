import { cn } from "@/lib/utils";

export const PhoneShell = ({ children, innerClassName = "" }) => {
  return (
    <div className="h-dvh w-full sm:mx-auto sm:grid sm:h-[min(calc(100dvh-2rem),900px)] sm:aspect-[440/900] sm:w-auto sm:max-w-[94vw] sm:grid-cols-1 sm:grid-rows-[minmax(0,1fr)] sm:justify-items-center sm:overflow-hidden sm:rounded-[65px] sm:border-[5px] sm:border-[#6b6b6b] sm:bg-black sm:p-[6px] sm:supports-[corner-shape:superellipse(1.45)]:rounded-[90px] sm:supports-[corner-shape:superellipse(1.45)]:[corner-shape:superellipse(1.45)]">
      <div className="pointer-events-none z-[10] col-start-1 row-start-1 mt-[3%] hidden h-[3.7%] w-[28%] rounded-[17px] bg-black sm:block" />
      <div
        className={cn(
          "col-start-1 row-start-1 h-dvh w-full overflow-y-auto overflow-x-hidden bg-surface text-white [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:h-full sm:w-full sm:min-h-0 sm:overflow-y-auto sm:overflow-x-hidden sm:rounded-[54px] sm:supports-[corner-shape:superellipse(1.87)]:rounded-[101px] sm:supports-[corner-shape:superellipse(1.87)]:[corner-shape:superellipse(1.87)]",
          innerClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
};
