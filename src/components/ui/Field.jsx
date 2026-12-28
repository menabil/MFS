import { cn } from "@/lib/utils";

export const fieldLabelClass =
  "block w-full max-w-[340px] py-2 text-left font-semibold text-ink/70";

export const fieldInputClass =
  "h-[50px] w-full max-w-[350px] rounded-4xl bg-surface px-5 text-left text-sm text-ink outline-none placeholder:text-ink/50";

export const fieldSelectClass =
  "w-full max-w-[350px] rounded-4xl bg-surface px-5 py-3.5 font-light text-ink outline-none";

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
