import { FaTruck, FaLeaf, FaChild } from 'react-icons/fa';

export default function ScrollingBanner() {
  return (
    <div className="bg-[#fdf2e9] overflow-hidden h-20 flex items-center">
      <div className="flex whitespace-nowrap animate-scroll">
        {/* Repeat Items */}
        {Array(5).fill(
          <>
            <div className="flex items-center gap-3 mx-10">
              <FaChild className="text-[#a1572f] text-2xl" />
              <span className="text-[#a1572f] font-semibold text-xl">
                Made for Modern Living
              </span>
            </div>
            <div className="flex items-center gap-3 mx-10">
              <FaLeaf className="text-[#a1572f] text-2xl" />
              <span className="text-[#a1572f] font-semibold text-xl">
                Quality You Can Trust
              </span>
            </div>
            <div className="flex items-center gap-3 mx-10">
              <FaTruck className="text-[#a1572f] text-2xl" />
              <span className="text-[#a1572f] font-semibold text-xl">
                Your Home. Your Way.
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
