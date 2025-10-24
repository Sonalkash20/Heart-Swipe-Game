export function IPhoneFrame({ children }) {
  return (
    <div className="relative">
      {/* iPhone 16 Pro Frame */}
      <div className="relative w-[393px] h-[852px] bg-gradient-to-b from-gray-800 to-gray-900 rounded-[60px] p-[14px] shadow-2xl">
        {/* Volume Buttons */}
        <div className="absolute left-[-3px] top-[120px] w-[3px] h-[50px] bg-gray-700 rounded-l-lg"></div>
        <div className="absolute left-[-3px] top-[180px] w-[3px] h-[50px] bg-gray-700 rounded-l-lg"></div>
        <div className="absolute left-[-3px] top-[240px] w-[3px] h-[80px] bg-gray-700 rounded-l-lg"></div>

        {/* Power Button */}
        <div className="absolute right-[-3px] top-[200px] w-[3px] h-[80px] bg-gray-700 rounded-r-lg"></div>

        {/* Screen */}
        <div className="relative w-full h-full bg-white rounded-[46px] overflow-hidden">
          {/* Dynamic Island */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[126px] h-[37px] bg-black rounded-b-[20px] z-50"></div>

          {/* Content */}
          <div className="w-full h-full overflow-y-auto relative">
            {children}
          </div>

          {/* Home Bar */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[134px] h-[5px] bg-white rounded-full z-50 shadow-lg"></div>
        </div>
      </div>
    </div>
  );
}
