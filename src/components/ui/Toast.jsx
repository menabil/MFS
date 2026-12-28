import { cn } from "@/lib/utils";

const TONES = {
  success: "bg-emerald-600",
  error: "bg-red-500",
};

/**
 * Inline toast/banner used for success and error feedback.
 * @param {{ toast: { id: number, type: "success"|"error", message: string } | null, onDismiss: () => void }} props
 */
export const Toast = ({ toast, onDismiss }) => {
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4"
    >
      <div
        className={cn(
          "pointer-events-auto flex w-full max-w-[360px] items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-white shadow-lg",
          TONES[toast.type] ?? TONES.success,
        )}
      >
        <span className="flex-1 text-left">{toast.message}</span>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss"
          className="cursor-pointer opacity-70 transition-opacity hover:opacity-100"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden="true"
            className="size-4"
          >
            <line x1="18" x2="6" y1="6" y2="18" />
            <line x1="6" x2="18" y1="6" y2="18" />
          </svg>
        </button>
      </div>
    </div>
  );
};
