import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getRequest } from '../../apis/ApiInstence';

const colorMap = {
  natural: '#e2c9a5',
  white: '#f0f0f0',
  black: '#000000',
  green: '#d6e3ac',
  blue: '#8eb8ce',
};

const getValidImage = (images) => {
  if (!images) return 'default.jpg';
  try {
    const parsed = JSON.parse(images);
    if (Array.isArray(parsed)) return parsed[0];
  } catch {
    return images.replace(/\[|\]|"/g, '');
  }
  return images;
};

const SimilarProduct = () => {
  const { id } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchSimilarProducts = async () => {
      try {
        const res = await getRequest('products');
        const all = res?.data || [];

        const formatted = all.map((product) => ({
          ...product,
          colors: product.colors ? product.colors.split(',') : ['natural'],
          badge: product.badge || '',
        }));

        const filtered = formatted
          .filter((product) => product.id !== parseInt(id))
          .slice(0, 4);

        setProducts(filtered);
      } catch (error) {
        console.error('Error fetching similar products:', error);
      }
    };

    fetchSimilarProducts();
  }, [id]);

  if (!products.length) return null;

  return (
  <div className="my-12 px-4 md:px-10">
  <h2 className="text-xl md:text-2xl text-center font-bold text-[#a1572f] mb-10">
    You may also like
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
    {products.map((product) => (
      <Link to={`/product/${product.id}`} key={product.id} className="w-full h-full">
        <div className="flex flex-col h-[300px] sm:h-[330px] md:h-[360px] bg-white p-3 rounded-lg shadow-sm hover:shadow-md transition-all duration-200">
          {/* ↑ Card is taller now */}

          {/* Make image container taller: */}
          <div className="relative w-full h-[180px] sm:h-[200px] md:h-[220px]">
            {product.badge && (
              <span className="absolute top-2 left-2 bg-[#737300] text-white text-[10px] px-2 py-0.5 rounded-full tracking-wide">
                {product.badge}
              </span>
            )}
            <img
              src={`${import.meta.env.VITE_PRODUCT_IMAGE_BASE_URL}/${getValidImage(product.images)}`}
              alt={product.name}
               loading="lazy"
              className="w-full h-full object-cover rounded-md"
            />
          </div>

          <div className="flex flex-col justify-between mt-3 flex-1">
            <div>
              <h2 className="text-sm font-semibold text-[#a1572f] truncate">
                {product.name}
              </h2>
              <p className="text-xs text-[#a1572f] mb-1">
                Rs. {product.selling_price}
              </p>
            </div>

            <div className="flex gap-1 mt-auto">
              {product.colors.map((color) => (
                <div
                  key={color}
                  className="w-3 h-3 rounded-full border"
                  style={{ backgroundColor: colorMap[color] || '#ccc' }}
                  title={color}
                />
              ))}
            </div>
          </div>
        </div>
      </Link>
    ))}
  </div>
</div>

  );
};

export default SimilarProduct;
