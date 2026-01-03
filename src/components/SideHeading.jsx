import React from "react";

const SideHeading = ({ title, className = "" }) => {
  return (
    <h2
      className={`font-montserrat text-xl md:text-2xl font-semibold text-[#a1572f] mb-3 leading-snug ${className}`}
    >
      {title}
    </h2>
  );
};

export default SideHeading;
