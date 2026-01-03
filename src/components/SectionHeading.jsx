import React from "react";

const SectionHeading = ({ title, className = "" }) => {
  return (
    <h2
      className={`font-montserrat text-3xl md:text-4xl font-bold text-[#a1572f] mb-4 leading-snug text-center ${className}`}
    >
      {title}
    </h2>
  );
};

export default SectionHeading;
