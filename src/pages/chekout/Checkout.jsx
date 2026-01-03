import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import RenderRazorpay from '../../components/payment/RenderRazorpay';
import { generateOrderID } from '../../common/CommonFun';
import { postRequest } from '../../apis/ApiInstence';
import { clearCart } from '../../slice/cartSlice';
import statesWithCities from '../../common/data/citydata.json'
import { Link } from 'react-router-dom';


const Checkout = () => {
    const cartData = useSelector((state) => state.cart);
    const user = useSelector((state) => state.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const MySwal = withReactContent(Swal);

    const [paymentMode, setPaymentMode] = useState('');
    const [paymentDone, setPaymentDone] = useState(false);
    const [guestCheckout, setGuestCheckout] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);


    // Delivery form fields

    const [flatNo, setFlatNo] = useState('');
    const [guestName, setGuestName] = useState('');

    const [landmark, setLandmark] = useState('');
    const [city, setCity] = useState('');
    const [state, setState] = useState('');
    const [pincode, setPincode] = useState('');
    const [phone, setPhone] = useState('');

    const [searchCity, setSearchCity] = useState("");

    // Filter cities based on search
    const filteredCities =
        state && statesWithCities[state]
            ? statesWithCities[state].filter((c) =>
                c.toLowerCase().includes(searchCity.toLowerCase())
            )
            : [];

    const calculateTotal = (items) =>
        items.reduce((total, item) => total + item.price * item.qty, 0).toFixed(2);

    const handlePlaceOrder = async () => {
        // Validation
        if (!user?.response?.id) {
            if ((!guestName.trim() || !flatNo.trim() || !city.trim() || !state.trim() || !pincode.trim() || !phone.trim())) {
                MySwal.fire({
                    title: 'Missing Fields',
                    text: 'Please fill in all required delivery details.',
                    icon: 'warning',
                });
                return;
            }
        }

        if (cartData.length === 0) {
            MySwal.fire({
                title: 'Empty Cart',
                text: 'Please add items to your cart before proceeding.',
                icon: 'warning',
            });
            return;
        }


        // Build order payload
        const orderDetails = {
            orderID: generateOrderID(),
            customerID: user?.response?.id,
            totalAmount: parseFloat(calculateTotal(cartData)),
            shippingAddress: `${flatNo}, ${landmark ? landmark + ', ' : ''}${city}, ${state} - ${pincode}`,
            orderCustype: guestCheckout ? 'guest' : 'registered',
            flatno: flatNo,
            landmark,
            city,
            state,
            pincode,
            phone,
            guestName,
            paymentMethod: paymentMode,
            item_details: cartData.map((item) => ({
                product_id: item.id,
                product_name: item.title,
                price: item.price,
                quantity: item.qty,
                total: item.price * item.qty,
            })),
            status: 'placed',
            orderDate: new Date().toISOString(),
        };

        try {
            const response = await postRequest('order', orderDetails);

            if (response?.status === 200 || response?.status === 201 || response?.data?.success) {
                dispatch(clearCart());
                localStorage.removeItem('cartItems');
                MySwal.fire({
                    title: '✅ Order Placed!',
                    text: 'Your order was placed successfully.',
                    icon: 'success',
                    confirmButtonText: 'Go to My Orders',
                }).then(() => navigate('/myorder'));
            } else {
                throw new Error(response?.data?.message || 'Unknown error');
            }
        } catch (error) {
            console.error('Order Error:', error);
            MySwal.fire({
                title: '❌ Order Failed',
                text: error?.message || 'Something went wrong while placing the order.',
                icon: 'error',
            });
        }
    };

    return (
        <div className="bg-[#fefaf2] min-h-screen pt-[170px] px-4 py-8">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

                {/* Delivery & Payment Form */}
                <div className="md:col-span-2 bg-white p-6 rounded-2xl shadow-xl">
                    <h2 className="text-2xl font-bold mb-6 text-center text-[#a1572f]">
                        🏠 Delivery & Payment
                    </h2><hr />

                    {!user?.response?.id &&
                        <div>
                            <div className="flex items-center justify-center gap-4 my-5">
                                {/* Login Button */}
                                <Link to="/login" className="bg-[#a1572f] text-white py-2 px-6 rounded-md">
                                    Login
                                </Link>

                                {/* OR separator */}
                                <div className="text-gray-500 font-semibold">OR</div>

                                {/* Guest Button */}
                                <button
                                    className="bg-[#a1572f] text-white py-2 px-6 rounded-md"
                                    onClick={() => setGuestCheckout(!guestCheckout)}
                                >
                                    Continue as Guest
                                </button>
                            </div>

                            {
                                !user?.response?.id && guestCheckout && <form className="space-y-4" >

                                    <input
                                        type="text"
                                        value={guestName}
                                        onChange={(e) => setGuestName(e.target.value)}
                                        placeholder="Full Name"
                                        className="w-full border border-gray-400 p-2 rounded-md focus:outline-none focus:ring-1 focus:ring-[#a1572f] focus:border-[#a1572f]"
                                    />


                                    <input
                                        type="text"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        placeholder="Mobile Number"
                                        className="w-full border border-gray-400 p-2 rounded-md focus:outline-none focus:ring-1 focus:ring-[#a1572f] focus:border-[#a1572f]"
                                    />
                                </form>
                            }
                        </div>
                    }

                    <form className="space-y-4" >

                        <input
                            type="text"
                            value={flatNo}
                            onChange={(e) => setFlatNo(e.target.value)}
                            placeholder="Flat / House No / Building Name / Street / Area"
                            className="w-full border border-gray-400 p-2 rounded-md focus:outline-none focus:ring-1 focus:ring-[#a1572f] focus:border-[#a1572f]"
                        />
                        <input
                            type="text"
                            value={landmark}
                            onChange={(e) => setLandmark(e.target.value)}
                            placeholder="Landmark (Optional)"
                            className="w-full border border-gray-400 p-2 rounded-md focus:outline-none focus:ring-1 focus:ring-[#a1572f] focus:border-[#a1572f]"
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* State Dropdown */}
                            <select
                                value={state}
                                onChange={(e) => {
                                    setState(e.target.value);
                                    setCity("");
                                    setSearchCity("");
                                }}
                                className="w-full border border-gray-400 p-2 rounded-md focus:outline-none focus:ring-1 focus:ring-[#a1572f] focus:border-[#a1572f]"
                            >
                                <option value="">Select State</option>
                                {Object.keys(statesWithCities).map((st) => (
                                    <option key={st} value={st}>
                                        {st}
                                    </option>
                                ))}
                            </select>

                            {/* City Dropdown with Search */}
                            <div className="relative">
                                <input
                                    type="text"
                                    value={searchCity}
                                    onChange={(e) => {
                                        setSearchCity(e.target.value);
                                        setShowDropdown(true); // 👈 open dropdown when typing
                                    }}
                                    placeholder="Search City"
                                    className="w-full border border-gray-400 p-2 rounded-md focus:outline-none focus:ring-1 focus:ring-[#a1572f] focus:border-[#a1572f]"
                                    disabled={!state}
                                    onFocus={() => setShowDropdown(true)} // 👈 open on focus
                                />

                                {showDropdown && searchCity && filteredCities.length > 0 && (
                                    <ul className="absolute bg-white border border-gray-300 rounded-md mt-1 max-h-40 w-full overflow-y-auto z-10">
                                        {filteredCities.map((c) => (
                                            <li
                                                key={c}
                                                onClick={() => {
                                                    setCity(c);
                                                    setSearchCity(c);
                                                    setShowDropdown(false); // 👈 close dropdown after selection
                                                }}
                                                className="p-2 cursor-pointer hover:bg-gray-200"
                                            >
                                                {c}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </div>
                        <input
                            type="text"
                            value={pincode}
                            onChange={(e) => setPincode(e.target.value)}
                            placeholder="Pincode"
                            className="w-full border border-gray-400 p-2 rounded-md focus:outline-none focus:ring-1 focus:ring-[#a1572f] focus:border-[#a1572f]"
                        />

                    </form>



                    {
                        user?.response?.id || guestCheckout ? <div className="mt-6 mb-6">
                            <h3 className="text-lg font-semibold mb-2">Select Payment Method</h3>
                            <select
                                value={paymentMode}
                                onChange={(e) => {
                                    setPaymentMode(e.target.value);
                                    setPaymentDone(false);
                                }}
                                className="w-full border p-2 rounded-md"
                            >
                                <option value="">-- Select --</option>
                                <option value="cod">Cash on Delivery</option>
                                <option value="razorpay">Pay with Razorpay</option>
                            </select>
                        </div> : ''
                    }


                    {paymentMode === 'cod' && !paymentDone && (
                        <div className="space-y-4">
                            <p className="text-sm text-gray-600">You will pay at the time of delivery.</p>
                            <button
                                onClick={handlePlaceOrder}
                                className="w-full bg-[#a1572f] text-white py-2 rounded-lg hover:bg-[#7c3c1c] transition"
                            >
                                Place Order
                            </button>
                        </div>
                    )}

                    {paymentMode === 'razorpay' && !paymentDone && (
                        <RenderRazorpay
                            keyId="rzp_test_jL3UplbraK01a5"
                            keySecret="0rbAAXWTiONv2UY37kiQgQmUdx"
                            currency="INR"
                            amount={calculateTotal(cartData) * 100}
                            setPaymentOption={() => {
                                setPaymentDone(true);
                                handlePlaceOrder();
                            }}
                        />
                    )}

                    {paymentDone && (
                        <div className="mt-6">
                            <h3 className="text-lg font-semibold text-green-600">✅ Payment Confirmed</h3>
                            <p className="text-sm text-gray-700">Thank you! Your payment is successful.</p>
                        </div>
                    )}
                </div>

                {/* Cart Summary */}
                <div className="bg-white p-6 rounded-2xl shadow-xl">
                    <h3 className="text-lg font-semibold mb-4 text-[#a1572f]">🛒 Cart Summary</h3>
                    <div className="space-y-4">
                        {cartData.map((item, index) => {
                            let imagePath = '';
                            try {
                                const parsedImages = typeof item.images === 'string' ? JSON.parse(item.images) : item.images;
                                imagePath = Array.isArray(parsedImages) && parsedImages.length > 0 ? parsedImages[0] : '';
                            } catch (error) {
                                imagePath = item.images?.toString().replace(/[\[\]"]+/g, '').split(',')[0] || '';
                            }

                            const finalUrl = imagePath
                                ? `${import.meta.env.VITE_PRODUCT_IMAGE_BASE_URL}/${imagePath}`
                                : '/default-image.png';

                            return (
                                <div key={index} className="flex items-center gap-4">
                                    <img
                                        src={finalUrl}
                                        alt={item.title}
                                        className="w-16 h-16 object-cover rounded-md"
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src = '/default-image.png';
                                        }}
                                    />
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-[#a1572f]">{item.title}</p>
                                        <p className="text-sm text-[#a1572f]">
                                            ₹{(item.price * item.qty).toFixed(2)} ({item.qty} × ₹{item.price})
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="text-sm text-[#a1572f] mt-4">
                        <div>
                            Subtotal: ₹{cartData.reduce((total, item) => total + item.price * item.qty, 0).toFixed(2)}
                        </div>
                        <div className="font-semibold">
                            Total: ₹{cartData.reduce((total, item) => total + item.price * item.qty, 0).toFixed(2)}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Checkout;
