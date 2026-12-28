import { cn } from "@/lib/utils";

export const ScreenContainer = ({ title, action, className = "", children }) => {
  return (
    <div className={cn("px-4 pb-10 pt-6 sm:px-6 sm:pb-10 sm:pt-6", className)}>
      <div className={cn("pb-3", action && "flex justify-between pb-4")}>
        <div className="text-start text-[18px] font-semibold text-ink/90">
          {title}
        </div>
        {action && (
          <div className="cursor-pointer text-[14px] text-ink/50">{action}</div>
        )}
      </div>
      {children}
    </div>
  );
};
