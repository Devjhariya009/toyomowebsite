import React, { useEffect, useState } from "react";
import { getRequest } from "../apis/ApiInstence";

const HeroSlider = () => {
  const [banners, setBanners] = useState([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const res = await getRequest("banner");
        if (res?.data) {
          setBanners(res.data);
        }
      } catch (error) {
        console.error("Error fetching banners:", error);
      }
    };

    fetchBanners();
  }, []);

  // Auto slide every 3 seconds
  useEffect(() => {
    if (banners.length === 0) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [banners.length]);

  return (
<div className="relative w-full h-[260px] sm:h-[360px] md:h-[420px] lg:h-[500px] overflow-hidden bg-[#fdfaf3] mt-[100px]">

      {banners.length > 0 && (
        <>
         <img
  src={`${import.meta.env.VITE_IMAGE_BASE_URL}/${banners[current].image}`}
  alt={`Banner ${current}`}
  className="w-full h-full object-cover transition-all duration-700"
/>


          {/* Dots */}
          <div className="absolute bottom-3 sm:bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
            {banners.map((_, index) => (
              <span
                key={index}
                onClick={() => setCurrent(index)}
                className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full cursor-pointer transition-all ${current === index
                  ? "bg-white opacity-90"
                  : "bg-white opacity-40"
                  }`}
              ></span>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default HeroSlider;
