import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getRequest } from "../../apis/ApiInstence";

const PairsWellWith = ({ currentProduct }) => {
  const [pairProduct, setPairProduct] = useState(null);

  useEffect(() => {
    if (!currentProduct?.category || !currentProduct?.id) return;

    const fetchPairProduct = async () => {
      try {
        const res = await getRequest(
          `products/pairwith?category=${encodeURIComponent(currentProduct.category)}&excludeId=${currentProduct.id}`
        );
        const firstProduct = res?.data?.data?.[0];
        if (firstProduct) {
          setPairProduct(firstProduct);
        }
      } catch (err) {
        console.error("Error fetching paired product:", err);
      }
    };

    fetchPairProduct();
  }, [currentProduct]);

  if (!pairProduct) return null;

  const image = JSON.parse(pairProduct.images || "[]")[0];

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

  return (
    <div className="bg-[#fffaf4] p-4 md:p-6 rounded-lg border border-[#f0e7dd] mt-10">
      <h3 className="uppercase text-[12px] text-[#9A502B] font-semibold mb-4 tracking-wide">
        Pairs Well With
      </h3>

    <Link
  to={`/product/${pairProduct.id}`}
  className="block bg-white border border-[#eee2d3] rounded-lg p-6 min-h-[120px] hover:shadow-md transition-all duration-200"
>
  <div className="flex justify-between items-center">
    <div className="flex gap-4 items-start">
      <img
        src={`${import.meta.env.VITE_PRODUCT_IMAGE_BASE_URL}/${image}`}
        alt={pairProduct.name}
         loading="lazy"
        className="w-16 h-16 rounded object-cover"
      />
 <div>
  {/* Product name */}
<h4 className="text-sm font-semibold text-[#9A502B]">
  {pairProduct?.name || pairProduct?.name || "No Name"}
</h4>


  {/* Always just Learn more */}
  <p className="text-xs text-[#9A502B] underline">
    Learn more
  </p>
</div>

    </div>

    <div className="flex flex-col items-end">
      <p className="text-sm font-semibold text-[#9A502B] mb-2">
        ₹{pairProduct.selling_price}
      </p>
      <button
        type="button"
        onClick={() => (window.location.href = `/product/${pairProduct.id}`)}
        className="bg-[#9A502B] text-white text-xs px-4 py-1.5 rounded-full hover:bg-[#7c3c1c]"
      >
        View
      </button>
    </div>
  </div>
</Link>

    </div>
  );
};

export default PairsWellWith;
