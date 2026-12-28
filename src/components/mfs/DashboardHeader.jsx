import Image from "next/image";
import { StatusBar } from "@/components/mfs/StatusBar";

export const DashboardHeader = ({ balance, onLogout }) => {
  return (
    <div className="border-b-2 border-ink/10 bg-white p-5 sm:p-6">
      <StatusBar />
      <div className="mt-5 flex flex-wrap items-start justify-between gap-3 text-black">
        <div className="flex">
          <Image src="/images/group.png" alt="" width={51} height={48} />
          <div className="pl-2">
            <h3 className="text-start text-[18px] font-bold">
              $<span>{balance}</span>
            </h3>
            <p className="text-ink/50">Available Balance</p>
          </div>
        </div>

        <div className="ml-auto">
          <button
            type="button"
            onClick={onLogout}
            className="cursor-pointer rounded-2xl border-2 border-ink/10 px-4 py-2 text-[14px] text-ink/50"
          >
            Log Out&nbsp;
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="inline size-3.5 align-[-2px] text-[#666768]"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" x2="9" y1="12" y2="12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};
