import { cn } from "@/lib/utils";

export const fieldLabelClass =
  "block w-full max-w-[340px] py-2 text-left font-semibold text-ink/60";

export const fieldInputClass =
  "h-[50px] w-full max-w-[350px] rounded-4xl border-[1.5px] border-ink/20 bg-[#f6f8fb] px-5 text-left text-sm text-ink shadow-[0_1px_2px_rgba(0,0,0,0.04)] outline-none placeholder:text-ink/50 transition-all hover:border-ink/35 focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/15";

export const fieldSelectClass =
  "w-full max-w-[350px] cursor-pointer rounded-4xl border-[1.5px] border-brand/55 bg-brand-soft/45 px-5 py-3.5 font-medium text-ink shadow-[0_1px_3px_rgba(8,116,242,0.08)] outline-none transition-all hover:border-brand hover:bg-white focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20";

export const Field = ({ label, id, className, children }) => {
  return (
    <div className={cn("w-full", className)}>
      <label htmlFor={id} className={fieldLabelClass}>
        {label}
      </label>
      {children}
    </div>
  );
};
