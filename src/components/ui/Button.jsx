import { cn } from "@/lib/utils";

export const buttonStyles =
  "inline-flex h-14 w-full max-w-[350px] cursor-pointer items-center justify-center rounded-4xl bg-brand px-4 text-xl font-semibold text-white transition-colors duration-200 hover:bg-brand/90 active:translate-y-px";

export const Button = ({ children, className = "", type = "button", ...props }) => {
  return (
    <button type={type} className={cn(buttonStyles, className)} {...props}>
      {children}
    </button>
  );
};
