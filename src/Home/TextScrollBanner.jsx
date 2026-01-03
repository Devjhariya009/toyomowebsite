import { FaRegSun } from 'react-icons/fa';

export default function TextScrollBanner() {
  return (
    <div className="bg-[#b6683b] overflow-hidden h-16 flex items-center">
      <div className="flex whitespace-nowrap animate-scroll">
        {/* Repeat Items */}
        {Array(6).fill(
          <>
            <div className="flex items-center gap-3 mx-10">
              <span className="text-white font-semibold text-xl">
                Design Meets Functionality
              </span>
              <FaRegSun className="text-[#ffe3d3] text-2xl" />
            </div>

            <div className="flex items-center gap-3 mx-10">
              <span className="text-white font-semibold text-xl">
                Smart. Simple. Sustainable.
              </span>
              <FaRegSun className="text-[#ffe3d3] text-2xl" />
            </div>

            <div className="flex items-center gap-3 mx-10">
              <span className="text-white font-semibold text-xl">
                Built to Last Longer
              </span>
              <FaRegSun className="text-[#ffe3d3] text-2xl" />
            </div>

            <div className="flex items-center gap-3 mx-10">
              <span className="text-white font-semibold text-xl">
                Elevate Everyday Living
              </span>
              <FaRegSun className="text-[#ffe3d3] text-2xl" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
