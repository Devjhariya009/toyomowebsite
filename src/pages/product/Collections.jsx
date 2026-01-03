import React, { useRef, useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const categoryCollections = [
  { title: "Stacking / Sorting / Nesting", image: 'Images/tomoyo1.webp' },
  { title: "Wheel & Transport Toys", image: 'Images/tomoyo1.webp' },
  { title: "Push & Pull Toys", image: 'Images/tomoyo1.webp' },
  { title: "Shapes", image: 'Images/tomoyo1.webp' },
  { title: "Ride Ons", image: 'Images/tomoyo1.webp' },
  { title: "Other", image: 'Images/tomoyo1.webp' },
];

const ScrollableRow = ({ data }) => {
  const navigate = useNavigate();
  const scrollRef = useRef(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setShowLeft(el.scrollLeft > 0);
    setShowRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 5);
  };

  const scroll = (dir) => {
    const container = scrollRef.current;
    if (!container) return;
    const cardWidth = container.querySelector(".card")?.offsetWidth || 300;
    container.scrollBy({
      left: dir === "right" ? cardWidth * 1.2 : -cardWidth * 1.2,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", handleScroll);
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <h2 className="text-2xl md:text-3xl text-center font-bold text-[#a1572f] mb-15">
        Our Collections


      </h2>
      <div className="relative w-full overflow-visible py-5">
        {showLeft && (
          <button
            onClick={() => scroll("left")}
            className="absolute top-1/2 left-4 transform -translate-y-1/2 z-10 bg-white p-3 rounded-full shadow-md text-xl text-[#9A502B] hover:bg-gray-100"
          >
            <FaChevronLeft />
          </button>
        )}
        {showRight && (
          <button
            onClick={() => scroll("right")}
            className="absolute top-1/2 right-4 transform -translate-y-1/2 z-10 bg-white p-3 rounded-full shadow-md text-xl text-[#9A502B] hover:bg-gray-100"
          >
            <FaChevronRight />
          </button>
        )}

        <div className="px-6">
          <div
            ref={scrollRef}
            className="flex overflow-x-auto scroll-smooth no-scrollbar gap-6"
          >
            {data.map((item, index) => (
              <div
                key={index}
                onClick={() => navigate("/products")}
                className="card flex-shrink-0 w-[75vw] sm:w-[45vw] md:w-[28vw] lg:w-[22vw] rounded-2xl border border-[#d7d7d7] bg-white shadow-sm hover:shadow-md transition-transform transform hover:scale-105 duration-300 cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                   loading="lazy"
                  className="w-full h-[240px] object-cover object-center rounded-t-2xl"
                />
                <div className="text-center px-4 pt-4 pb-6">
                  <div className="bg-[#798400] text-white px-4 py-2 rounded-full font-medium text-sm inline-block shadow-sm">
                    {item.title}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

const Collections = () => {
  return (
    <div className="bg-white py-16">
      <ScrollableRow data={categoryCollections} />
    </div>
  );
};

export default Collections;