export const StatusBar = () => {
  return (
    <div className="flex items-center justify-between">
      <div className="text-black">9:14</div>
      <div className="flex gap-2 text-black">
        <div className="flex items-center" aria-label="Signal">
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="size-4">
            <rect x="1" y="10" width="2.5" height="5" rx="1" />
            <rect x="5" y="7.5" width="2.5" height="7.5" rx="1" />
            <rect x="9" y="5" width="2.5" height="10" rx="1" />
            <rect x="13" y="2" width="2.5" height="13" rx="1" />
          </svg>
        </div>
        <div className="flex items-center" aria-label="Wifi">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="size-4"
          >
            <path d="M12 20h.01" />
            <path d="M2 8.82a15 15 0 0 1 20 0" />
            <path d="M5 12.859a10 10 0 0 1 14 0" />
            <path d="M8.5 16.429a5 5 0 0 1 7 0" />
          </svg>
        </div>
        <div className="flex items-center" aria-label="Battery">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="size-4"
          >
            <rect width="16" height="10" x="2" y="7" rx="2" ry="2" />
            <line x1="22" x2="22" y1="11" y2="13" />
            <line x1="6" x2="6" y1="11" y2="13" />
            <line x1="10" x2="10" y1="11" y2="13" />
            <line x1="14" x2="14" y1="11" y2="13" />
          </svg>
        </div>
      </div>
    </div>
  );
};
