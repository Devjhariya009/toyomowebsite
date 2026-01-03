import React, { useState } from "react";
import { Link } from "react-router-dom";

// ✅ Product Data
const products = [
  {
    id: 1,
    title: "Mini Chef Foldable Helper Tower",
    price: "Rs. 20,785.77",
    badge: "BEST SELLER",
    images: {
      natural: "/Images/Foldable-gray.webp",
      white: "/Images/Grip-Slippers-banner.webp",
      black: "/Images/Foldable-black.webp",
      green: "/Images/Foldable-green.webp",
    },
    colors: ["white", "natural", "black", "green"],
    link: "/products/foldable-helper-tower",
  },
  {
    id: 2,
    title: "Mini Chef Convertible Helper Tower",
    price: "Rs. 18,176.68",
    badge: "BEST SELLER",
    images: {
      white: "/images/convertible-natural.webp",
      natural: "/Images/Convertible-gray.webp",
      black: "/Images/ConvertibleTower-black.webp",
      green: "/Images/ConvertibleTower-green.webp",
    },
    colors: ["white", "natural", "black", "green"],
    link: "/products/convertible-helper-tower",
  },
  {
    id: 3,
    title: "Helper Tower Safety Net",
    price: "Rs. 2,956.97",
    badge: "BEST SELLER",
    images: {
      natural: "/Images/Tower-Safety-Net.webp",
    },
    colors: ["natural"],
    link: "/products/helper-tower-safety-net",
  },
  {
    id: 4,
    title: "Mini Cutter",
    price: "Rs. 1,652.43",
    badge: "BEST SELLER",
    images: {
      natural: "/Images/Mini_Cutter.webp",
    },
    colors: ["natural"],
    link: "/products/mini-cutter",
  },
  {
    id: 5,
    title: "Mini Chef Apron & Hat Set",
    price: "Rs. 2,957.53",
    badge: "NEW",
    images: {
      natural: "/Images/Kids_Apron_High_Tide_gray.webp",
      white: "/images/apron-white.webp",
      blue: "/Images/Kids_Apron_High_Tide_Blue.webp",
    },
    colors: ["white", "natural", "blue"],
    link: "/products/apron-hat-set",
  },
  {
    id: 6,
    title: "Foldable Helper Tower Grip Slippers",
    price: "Rs. 1,652.74",
    badge: "NEW",
    images: {
      white: "",
      natural: "/Images/Grip-Slippers-gray.webp",
      black: "/Images/Grip-Slippers-black.webp",
      green: "/Images/Grip-Slippers-green.webp",
    },
    colors: ["white", "natural", "black", "green"],
    link: "/products/helper-tower-grip-slippers",
  },
  {
    id: 7,
    title: "Foldable Helper Tower Wall Hook",
    price: "Rs. 2,087.67",
    badge: "BEST SELLER",
    images: {
      white: "/Images/WallHook-white.webp",
      natural: "/Images/WallHook-gray.webp",
      green: "/Images/WallHook-black.webp",
    },
    colors: ["white", "natural", "green"],
    link: "/products/helper-tower-wall-hook",
  },
];

// ✅ Color mapping
const colorMap = {
  natural: "#e2c9a5",
  white: "#f0f0f0",
  black: "#000000",
  green: "#d6e3ac",
  blue: "#8eb8ce",
  grey: "#a8a8a8",
};

// ✅ Product Card Component
const ProductCard = ({ product }) => {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);

  return (
    <div className="min-w-[280px] sm:min-w-[300px] md:min-w-[320px] bg-[#fdfaf3] p-4 rounded-lg shadow hover:shadow-lg transition">
      <Link to={product.link}>
        <div className="relative">
          {product.badge && (
            <span className="absolute top-3 left-3 bg-[#737300] text-white text-xs px-2 py-1 rounded-full">
              {product.badge}
            </span>
          )}
          <img
            src={product.images[selectedColor]}
            alt={product.title}
            className="w-full h-[300px] object-contain rounded-lg"
          />
        </div>
        <h2 className="mt-4 text-lg font-medium text-[#a1572f]">
          {product.title}
        </h2>
        <p className="text-sm text-[#a1572f] mb-2">{product.price}</p>
      </Link>

      <div className="flex gap-3 mt-2">
        {product.colors.map((color) => (
          <button
            key={color}
            className={`w-5 h-5 rounded-full border-2 ${
              selectedColor === color ? "border-black" : "border-transparent"
            }`}
            style={{
              backgroundColor: colorMap[color],
            }}
            onClick={() => setSelectedColor(color)}
            aria-label={color}
          />
        ))}
      </div>
    </div>
  );
};

// ✅ Play Room Cards with Horizontal Scroll
export default function ScrollBar() {
  return (
    <div className="bg-[#fdfaf3] py-10">
      <div className="">
       
        <div className="flex overflow-x-auto gap-6">
          {products.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      </div>
    </div>
  );
}




 