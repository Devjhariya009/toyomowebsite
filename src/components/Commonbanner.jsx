import React from "react";

const Commonbanner = ({
  heading,
  subheading,
  bgColor = "#FFF5ED", // light default background
  textColor = "#AF6136", // Tomoyokart branding color
  padding = "py-10" // smaller vertical padding
}) => {
  return (
    <div
      className={`w-full ${padding} min-h-[180px] flex items-center justify-center text-center px-4`}
      style={{ backgroundColor: bgColor }}
    >
      <div className="max-w-3xl">
        <h1
          className="text-1xl md:text-2xl font-semibold mb-2"
          style={{ color: textColor }}
        >
          {heading}
        </h1>
        {subheading && (
          <p
            className="text-sm md:text-base opacity-90"
            style={{ color: textColor }}
          >
            {subheading}
          </p>
        )}
      </div>
    </div>
  );
};

export default Commonbanner;
