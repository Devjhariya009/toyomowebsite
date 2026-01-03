import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getRequest } from "../apis/ApiInstence"; 


const colorMap = {
  natural: "#e2c9a5",
  white: "#f0f0f0",
  black: "#000000",
  green: "#d6e3ac",
  blue: "#8eb8ce",
};

const getValidImage = (images) => {
  if (!images) return "default.jpg";
  try {
    const parsed = JSON.parse(images);
    if (Array.isArray(parsed)) return parsed[0];
  } catch {
    return images.replace(/\[|\]|"/g, "");
  }
  return images;
};

const ProductCard = ({ product }) => {
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || "natural");

  return (
    <Link to={`/product/${product.id}`} className="w-full h-full">
      <div className="flex flex-col h-full bg-white p-4 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200">
        <div className="relative w-full h-[280px]">
          {product.badge && (
            <span className="absolute top-3 left-3 bg-[#737300] text-white text-[10px] px-2 py-1 rounded-full tracking-wide">
              {product.badge}
            </span>
          )}
          <img
            src={`${import.meta.env.VITE_PRODUCT_IMAGE_BASE_URL}/${getValidImage(product.images)}`}
            alt={product.name}
            className="w-full h-full object-cover rounded-md"
          />
        </div>

        <div className="flex flex-col flex-1 justify-between mt-4">
          <div>
            <h2 className="text-lg font-semibold text-[#a1572f]">{product.name}</h2>
            <p className="text-sm text-[#a1572f] mb-3">₹{product.selling_price}</p>
          </div>

          <div className="flex gap-2 mt-auto">
            {product.colors?.map((color) => (
              <button
                key={color}
                className="w-5 h-5 rounded-full"
                style={{
                  backgroundColor: colorMap[color] || "#ccc",
                  boxShadow: selectedColor === color ? "0 0 0 2px #d1d5db" : "none",
                }}
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedColor(color);
                }}
                aria-label={color}
              />
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default function AllProductPage() {
  const [activeTab, setActiveTab] = useState("");
  const [productsByCategory, setProductsByCategory] = useState({});
  const categories = Object.keys(productsByCategory);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await getRequest("products/latest-by-category");
        const result = res?.data || {};

        // Format and normalize product objects
        const formatted = {};
        for (const [category, products] of Object.entries(result)) {
          formatted[category] = products.map((p) => ({
            ...p,
            colors: p.colors ? p.colors.split(",") : ["natural"],
            badge: p.badge || (p.status === "active" ? "ACTIVE" : "")
          }));
        }

        setProductsByCategory(formatted);
        if (Object.keys(formatted).length > 0) {
          setActiveTab(Object.keys(formatted)[0]);
        }
      } catch (err) {
        console.error("❌ Failed to fetch latest category products:", err);
      }
    };

    fetchProducts();
  }, []);

  const visibleProducts = productsByCategory[activeTab] || [];

  return (
    <>
      <div className="bg-[#fdfaf3]  pb-16">
        

        {/* Tabs */}
        <div className="flex gap-6 justify-center mb-10 border-b pb-4 flex-wrap pt-6">
          {categories.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-md font-semibold ${
                activeTab === tab ? "text-[#737300] underline" : "text-[#a1572f]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Products */}
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {visibleProducts.length > 0 ? (
            visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="col-span-full text-center text-gray-500">No products available.</div>
          )}
        </div>

        {/* View All Link */}
        <div className="mt-20 flex justify-center">
          <Link
            to="/products"
            className="bg-[#a1572f] text-white py-3 px-6 rounded-full text-md font-semibold hover:bg-[#8d4320] transition"
          >
            View all products
          </Link>
        </div>
      </div>

    
    </>
  );
}
