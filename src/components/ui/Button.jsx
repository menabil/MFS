import { cn } from "@/lib/utils";

export const buttonStyles =
  "inline-flex h-14 w-full max-w-[350px] cursor-pointer items-center justify-center rounded-4xl bg-brand px-4 text-xl font-semibold text-white shadow-[0_4px_12px_rgba(8,116,242,0.28)] transition-all duration-200 hover:bg-[#0666d8] hover:shadow-[0_6px_16px_rgba(8,116,242,0.34)] active:translate-y-px";

export const Button = ({ children, className = "", type = "button", ...props }) => {
  return (
    <button type={type} className={cn(buttonStyles, className)} {...props}>
      {children}
    </button>
  );
};
