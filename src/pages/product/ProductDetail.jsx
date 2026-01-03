import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ScrollingBanner from "../../Home/ScrollingBanner";
import SimilarProduct from "./SimilarProduct";
import { FaStar, FaTruck } from "react-icons/fa";
import { getRequest } from "../../apis/ApiInstence";
import PairsWellWith from "./PairsWellWith";
import ReactMarkdown from "react-markdown";
import { useDispatch } from 'react-redux';
import { addProduct } from '../../slice/cartSlice';

const colorMap = {
  natural: "#e2c9a5",
  black: "#000000",
  green: "#d6e3ac",
  blue: "#8eb8ce",
  white: "#f0f0f0",
};

const getAllImages = (images) => {
  if (!images) return [];
  try {
    const parsed = JSON.parse(images);
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch (err) {
    return images.replace(/\[|\]|"/g, "").split(",").map(str => str.trim());
  }
  return [];
};

const ProductDetail = () => {
  const { id } = useParams();
  const thumbRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [selectedColor, setSelectedColor] = useState("natural");
  const [quantity, setQuantity] = useState(1);


  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await getRequest(`products/one/${id}`);
        const data = res?.data;
        if (data) {
          setProduct({
            ...data,
            colors: data.colors ? data.colors.split(",") : ["natural"],
          });
          setSelectedColor(data.colors?.split(",")[0] || "natural");
        }
      } catch (error) {
        console.error("❌ Error fetching product:", error);
      }
    };

    if (id) fetchProduct();
  }, [id]);

const handleAddToCart = () => {
  if (!product) return;

  const item = {
    id: product.id,
    title: product.name,
    price: product.selling_price,
    qty: quantity,
    images: getAllImages(product.images), 
    color: selectedColor,
  };

  dispatch(addProduct(item));
  navigate('/mycart');
};


  if (!product) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p className="text-gray-500">Loading product details...</p>
      </div>
    );
  }

  return (
    <>
      <div className="bg-[#fefaf2] min-h-screen  p-4 sm:p-6 md:p-12">
      <div className="flex flex-col md:flex-row gap-6 md:gap-14 mt-34">
          {/* Left - Images */}
          <div className="flex-1">
            <div className="grid grid-cols-2 gap-4">
              {getAllImages(product.images).length >= 1 && (
                <img
                  src={`${import.meta.env.VITE_PRODUCT_IMAGE_BASE_URL}/${getAllImages(product.images)[0]}`}
                  alt={product.name}
                   loading="lazy"
                  className="w-full h-[300px] sm:h-[400px] md:h-[700px] object-cover col-span-2 rounded"
                />
              )}
              <div className="grid grid-cols-1 gap-3 mt-4">
                {getAllImages(product.images).slice(1, 3).map((img, idx) => (
                  <img
                    key={idx}
                    ref={idx === 0 ? thumbRef : null}
                    src={`${import.meta.env.VITE_PRODUCT_IMAGE_BASE_URL}/${img}`}
                    alt={`Thumbnail ${idx + 2}`}
                    className="w-full h-[180px] sm:h-[200px] md:h-[300px] object-cover rounded"
                  />
                ))}
              </div>


            </div>
          </div>

          {/* Right - Product Info */}
          <div className="flex-1 space-y-6">
            <div>
              {product.badge && (
                <span className="text-xs text-lg px-6 py-2 rounded-full font-medium bg-[#798400]">
                  {product.badge}
                </span>
              )}

              <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mt-5 text-[#9A502B]">
                {product.name}
              </h1>
              <p className="text-lg md:text-xl font-semibold text-[#9A502B] mt-3">
                Rs. {product.selling_price}
              </p>
            </div>

            <hr className="my-8 border-t border-[#E0DAD3]" />

            <div className="space-y-2 text-md text-gray-700">
              <ReactMarkdown
                components={{
                  h1: ({ node, ...props }) => <h1 className="text-2xl font-bold" {...props} />,
                  h2: ({ node, ...props }) => <h2 className="text-xl font-semibold" {...props} />,
                  p: ({ node, ...props }) => <p className="mb-2 text-gray-700" {...props} />,
                  ul: ({ node, ...props }) => <ul className="list-disc list-inside" {...props} />,
                  li: ({ node, ...props }) => <li className="mb-1" {...props} />,
                }}
              >
                {product.description || "Product description goes here."}
              </ReactMarkdown>
            </div>

            <p className="flex items-center gap-2 text-[#9A502B] text-base font-medium mt-4">
              <FaTruck className="text-3xl sm:text-5xl md:text-6xl" />
              Ships Free in 7–10 Business Days
            </p>

            {/* Color Options */}
            <div>
              <h3 className="font-bold mb-4">Color</h3>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <div
                    key={color}
                    onClick={() => {
                      setSelectedColor(color);
                      thumbRef.current?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className={`w-3 h-3 rounded-full border transition-all duration-200 ${selectedColor === color
                      ? "border-[#9A502B]"
                      : "border-gray-300"
                      }`}
                    style={{ backgroundColor: colorMap[color] || "#ccc" }}
                  ></div>
                ))}
              </div>
            </div>

            {/* Add to Cart */}
            <div className="mt-6">
              <button
                onClick={handleAddToCart}
                className="w-full bg-[#9A502B] text-white text-sm sm:text-base font-semibold py-2 sm:py-3 rounded-full hover:bg-[#7c3c1c]"
              >
                Add to cart
              </button>

            </div>

            <PairsWellWith currentProduct={product} />
          </div>
        </div>
      </div>

      <SimilarProduct />
      <ScrollingBanner />
    </>
  );
};

export default ProductDetail;
