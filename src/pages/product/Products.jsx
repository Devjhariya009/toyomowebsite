import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import ScrollingBanner from "../../Home/ScrollingBanner";
import { getRequest } from "../../apis/ApiInstence";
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
    if (Array.isArray(parsed)) {
      return parsed[0];
    }
  } catch {
    return images.replace(/\[|\]|"/g, "");
  }
  return images;
};

// ProductCard component remains unchanged in logic
const ProductCard = ({ product }) => {
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || "natural");

  return (
    <Link to={`/product/${product.id}`} className="w-full h-full ">
      <div className="flex flex-col h-full bg-white p-4 rounded-2xl shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-300">
        <div className="relative w-full aspect-[4/4] overflow-hidden rounded-lg bg-white">
          {product.badge && (
            <span className="absolute top-3 left-3 bg-[#737300] text-white text-[10px] px-2 py-1 rounded-full tracking-wide">
              {product.badge}
            </span>
          )}
          <img
            src={`${import.meta.env.VITE_PRODUCT_IMAGE_BASE_URL}/${getValidImage(product.images)}`}
            alt={product.name}
             loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col flex-1 justify-between mt-4">
          <div>
            <h2 className="text-lg font-semibold text-[#a1572f]">{product.name}</h2>
            <p className="text-sm text-[#a1572f] mb-3">Rs. {product.selling_price}</p>
          </div>

          <div className="flex gap-2 mt-auto">
            {product.colors?.map((color) => (
              <button
                key={color}
                className="w-5 h-5 rounded-full border border-gray-200"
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


const Products = () => {
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();

  const ageGroupFilter = searchParams.get("age_group");
  const categoryFilter = searchParams.get("category");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await getRequest("products");
        const raw = Array.isArray(res?.data) ? res.data : res?.data?.data || [];

        const formatted = raw.map((product) => ({
          ...product,
          colors: product.colors ? product.colors.split(",") : ["natural"],
          badge: product.badge || "",
        }));

        const filtered = formatted.filter((product) => {
          const matchesAge =
            !ageGroupFilter || product.age_group?.toLowerCase() === ageGroupFilter.toLowerCase();
          const matchesCategory =
            !categoryFilter || product.category?.trim().toLowerCase() === categoryFilter.trim().toLowerCase();

          return matchesAge && matchesCategory;
        });

        setProducts(filtered);
      } catch (err) {
        console.error("❌ Failed to fetch products:", err);
      }
    };

    fetchProducts();
  }, [ageGroupFilter, categoryFilter]);


  return (
    <>
      <div className="bg-[#fefaf2] pt-34 pb-16">
        <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">

          {products.length > 0 ? (
            products.map((item) => <ProductCard key={item.id} product={item} />)
          ) : (
            <div className="col-span-full text-center text-gray-500">No products found.</div>
          )}
        </div>
      </div>
      <ScrollingBanner />
    </>
  );
};

export default Products;
