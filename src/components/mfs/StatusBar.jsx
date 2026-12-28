export const StatusBar = () => {
  return (
    <div className="flex h-6 items-center justify-between text-black">
      <span className="text-[15px] font-semibold leading-none tracking-tight">9:14</span>
      <div className="flex items-center gap-1.5">
        <svg viewBox="0 0 18 14" fill="currentColor" aria-label="Cellular signal" role="img" className="h-[14px] w-[18px]">
          <rect x="1" y="9" width="3" height="4" rx="1" />
          <rect x="5.5" y="6.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3.5" width="3" height="9.5" rx="1" />
          <rect x="14.5" y="1" width="3" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 18 14" fill="none" aria-label="Wi-Fi" role="img" className="h-[14px] w-[18px]">
          <path d="M1.5 4.6a11.4 11.4 0 0 1 15 0M4.2 7.3a7.3 7.3 0 0 1 9.6 0M6.9 10a3.2 3.2 0 0 1 4.2 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="9" cy="12" r="1" fill="currentColor" />
        </svg>
        <svg viewBox="0 0 26 14" fill="none" aria-label="Battery" role="img" className="h-[14px] w-[26px]">
          <rect x="1" y="1.5" width="21" height="11" rx="3" stroke="currentColor" strokeWidth="1.4" />
          <path d="M24 5v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="3.5" y="4" width="15" height="6" rx="1.5" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
};
