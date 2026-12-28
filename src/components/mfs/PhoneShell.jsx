import { cn } from "@/lib/utils";

export const PhoneShell = ({ children, innerClassName = "" }) => {
  return (
    <div className="h-dvh w-full sm:mx-auto sm:grid sm:h-[900px] sm:w-[430px] sm:max-w-[94vw] sm:grid-cols-1 sm:grid-rows-[minmax(0,1fr)] sm:justify-items-center sm:overflow-hidden sm:rounded-[48px] sm:border-[5px] sm:border-[#6b6b6b] sm:bg-black sm:p-[6px]">
      <div className="pointer-events-none z-[10] col-start-1 row-start-1 mt-[3%] hidden h-[3.7%] w-[28%] rounded-[17px] bg-black sm:block" />
      <div
        className={cn(
          "col-start-1 row-start-1 h-dvh w-full overflow-y-auto overflow-x-hidden bg-surface pb-10 text-white [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:h-full sm:min-h-0 sm:w-full sm:overflow-y-auto sm:overflow-x-hidden sm:rounded-[42px]",
          innerClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
};
