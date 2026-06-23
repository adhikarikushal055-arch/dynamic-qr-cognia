export default function PhonePreview() {
  return (
    <div className="bg-[#edf1f9] rounded-2xl overflow-hidden h-full flex flex-col">
      <div className="flex items-center justify-between px-6 pt-6 pb-4 shrink-0">
        <span className="text-[16px] text-[#45546c]" style={{ fontFamily: "Aileron, DM Sans, sans-serif" }}>
          Review
        </span>
        <div className="flex gap-2">
          <button className="border border-[#e2ecff] rounded-full px-3 py-1 flex items-center justify-center">
            <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5">
              <rect x="2" y="2" width="6" height="6" rx="1" stroke="#45546c" strokeWidth="1.5" />
              <rect x="12" y="2" width="6" height="6" rx="1" stroke="#45546c" strokeWidth="1.5" />
              <rect x="2" y="12" width="6" height="6" rx="1" stroke="#45546c" strokeWidth="1.5" />
              <rect x="12" y="12" width="3" height="3" rx="0.5" fill="#45546c" />
              <rect x="16" y="12" width="2" height="2" rx="0.5" fill="#45546c" />
              <rect x="12" y="16" width="2" height="2" rx="0.5" fill="#45546c" />
              <rect x="15" y="15" width="3" height="3" rx="0.5" fill="#45546c" />
            </svg>
          </button>
          <button className="bg-[#003399] rounded-full px-3 py-1 flex items-center justify-center">
            <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5">
              <rect x="2" y="2" width="16" height="4" rx="1" fill="white" opacity="0.8" />
              <rect x="2" y="8" width="16" height="10" rx="1" stroke="white" strokeWidth="1.5" />
              <rect x="5" y="11" width="10" height="4" rx="0.5" fill="white" opacity="0.5" />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center pb-6 px-6">
        {/* Phone mockup */}
        <div className="relative w-[230px] h-[460px]">
          {/* Phone shell */}
          <div className="absolute inset-0 bg-[#1a1a1a] rounded-[36px] shadow-xl" />
          <div className="absolute inset-[2px] bg-[#111] rounded-[34px]" />
          {/* Screen */}
          <div className="absolute inset-[10px] rounded-[28px] overflow-hidden"
            style={{
              background: "linear-gradient(180deg, rgba(34,94,102,0.2) 5.7%, rgba(153,227,196,0.2) 94.8%), linear-gradient(90deg, #003399 0%, #003399 100%)",
            }}
          >
            {/* QR code */}
            <div className="absolute inset-0 flex items-center justify-center">
              <svg viewBox="0 0 120 120" fill="none" className="w-28 h-28" xmlns="http://www.w3.org/2000/svg">
                <rect x="4" y="4" width="46" height="46" rx="4" stroke="white" strokeWidth="4" fill="none" />
                <rect x="14" y="14" width="26" height="26" rx="2" fill="white" />
                <rect x="70" y="4" width="46" height="46" rx="4" stroke="white" strokeWidth="4" fill="none" />
                <rect x="80" y="14" width="26" height="26" rx="2" fill="white" />
                <rect x="4" y="70" width="46" height="46" rx="4" stroke="white" strokeWidth="4" fill="none" />
                <rect x="14" y="80" width="26" height="26" rx="2" fill="white" />
                <rect x="70" y="70" width="14" height="14" rx="1" fill="white" />
                <rect x="88" y="70" width="14" height="14" rx="1" fill="white" />
                <rect x="70" y="88" width="14" height="14" rx="1" fill="white" />
                <rect x="88" y="88" width="14" height="14" rx="1" fill="white" />
                <rect x="106" y="70" width="10" height="10" rx="1" fill="white" />
                <rect x="106" y="84" width="10" height="10" rx="1" fill="white" />
                <rect x="70" y="106" width="10" height="10" rx="1" fill="white" />
                <rect x="88" y="106" width="10" height="10" rx="1" fill="white" />
                <rect x="106" y="100" width="10" height="16" rx="1" fill="white" />
              </svg>
            </div>
          </div>
          {/* Notch */}
          <div className="absolute top-[14px] left-1/2 -translate-x-1/2 w-[60px] h-[22px] bg-[#1a1a1a] rounded-full z-10" />
        </div>
      </div>
    </div>
  );
}
