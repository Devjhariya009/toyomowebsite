import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { removeProduct, updateQty } from '../slice/cartSlice';

const MyCart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart);

  const imageBaseUrl = import.meta.env.VITE_PRODUCT_IMAGE_BASE_URL;

  const handleCheckout = () => {
    navigate('/checkout');
  };

  const updateQuantity = (id, delta) => {
    dispatch(updateQty({ id, delta }));
  };

  const removeItem = (id) => {
    dispatch(removeProduct(id));
  };

  const getImage = (images) => {
    if (!images) return null;

    try {
      // Handle stringified JSON like '["img1.jpg", "img2.jpg"]'
      const parsed = typeof images === 'string' ? JSON.parse(images) : images;
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed[0];
      }
    } catch (err) {
      // Fallback for non-JSON strings like "img1.jpg"
      const fallback = images.toString().replace(/\[|\]|"/g, '').split(',')[0];
      return fallback;
    }

    return null;
  };

  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className=" px-4 py-20 pt-44" style={{ backgroundColor: '#fefaf2' }}>
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-xl">
        <h2 className="text-2xl font-bold text-center mb-6" style={{ color: '#a1572f' }}>
          🛒 My Cart
        </h2>

        {cartItems.length === 0 ? (
          <p className="text-center text-gray-600">Your cart is empty.</p>
        ) : (
          <>
            <div className="space-y-6">
              {cartItems.map((item) => {
                const imagePath = getImage(item.images);
                const finalUrl = imagePath ? `${imageBaseUrl}/${imagePath}` : '/default-image.png';

                return (
                  <div
                    key={item.id}
                    className="flex flex-col md:flex-row items-center gap-4 border-b pb-4"
                  >
                    <img
                      src={finalUrl}
                      alt={item.title}
                      className="w-24 h-24 object-cover rounded"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = '/default-image.png';
                      }}
                    />

                    <div className="flex-1 space-y-1">
                      <h3 className="font-semibold text-[#a1572f]">{item.title}</h3>
                      <p className="text-[#a1572f] font-medium">₹{item.price}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                        >
                          −
                        </button>
                        <span>{item.qty}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="flex items-center gap-1 text-lg text-red-500 font-medium hover:text-red-600 hover:underline transition"
                    >
                       Remove
                    </button>

                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex justify-between items-center">
              {/* Continue Shopping (left side) */}
              <button
                className="flex items-center text-[#737300] font-medium  hover:underline"
                onClick={() => (window.location.href = "/products")}
              >
                <span className="mr-2">←</span> Continue Shopping
              </button>

              {/* Total + Checkout (right side) */}
              <div className="text-right">
                <h3 className="text-lg font-semibold text-[#a1572f]">
                  Total: ₹{total}
                </h3>
                <button
                  className="mt-2 bg-[#a1572f] text-white px-6 py-2 rounded-lg hover:bg-[#7c3c1c] transition"
                  onClick={handleCheckout}
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>

          </>
        )}
      </div>
    </div>
  );
};

export default MyCart;
