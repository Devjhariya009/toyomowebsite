import React, { useState } from 'react';

const PaymentPage = () => {
  const [paymentMode, setPaymentMode] = useState('');
  const [paymentDone, setPaymentDone] = useState(false);
  const [screenshot, setScreenshot] = useState(null);

  const qrImage =
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4l8lsOCh1RvzbQkk5KGstJHCRB8cva2fRdA&s';

  const handlePayment = () => {
    alert('Simulating Razorpay payment...');
    setTimeout(() => {
      setPaymentDone(true);
    }, 1000);
  };

  const handleScreenshotUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setScreenshot(URL.createObjectURL(file));
    }
  };

  return (
    <div className="min-h-screen px-4 py-8" style={{ backgroundColor: '#fefaf2' }}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left: Address + Payment */}
        <div className="md:col-span-2 bg-white p-6 rounded-2xl shadow-xl">
          <h2 className="text-2xl font-bold mb-6 text-center" style={{ color: '#a1572f' }}>
            🏠 Delivery & Payment
          </h2>

          {/* Delivery Address */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-4">Delivery Address</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium">Address</label>
                <textarea
                  rows="3"
                  placeholder="Full Address"
                  className="w-full border p-2 rounded-md"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#a1572f] text-white py-2 rounded-lg hover:bg-[#7c3c1c] transition"
              >
                Save Address
              </button>
            </form>
          </div>

          {/* Payment Mode Selector */}
          <div className="mb-6">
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
              <option value="qr">Pay with QR Code</option>
              <option value="razorpay">Pay with Razorpay</option>
            </select>
          </div>

          {/* QR Payment */}
          {paymentMode === 'qr' && !paymentDone && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Scan & Pay</h3>
              <div className="bg-gray-50 p-4 rounded-md flex flex-col items-center">
                <p className="text-sm text-gray-600 mb-2">Scan this QR Code</p>
                <img
                  src={qrImage}
                  alt="QR Code"
                  className="w-40 h-40 object-cover border border-gray-300 rounded-md"
                />
                <p className="text-xs mt-2 text-gray-500">UPI ID: tomoyokart@upi</p>
              </div>
              <label className="block text-sm font-medium">
                Upload Payment Screenshot:
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleScreenshotUpload}
                  className="mt-2 block"
                />
              </label>

              {screenshot && (
                <div>
                  <p className="text-sm text-gray-600 mb-1">Preview:</p>
                  <img
                    src={screenshot}
                    alt="Payment Screenshot"
                    className="w-full max-w-xs rounded-lg shadow"
                  />
                </div>
              )}

              <button
                onClick={() => setPaymentDone(true)}
                className="w-full bg-[#a1572f] text-white py-2 rounded-lg hover:bg-[#7c3c1c] transition"
              >
                Submit Payment
              </button>
            </div>
          )}

          {/* Razorpay Payment */}
          {paymentMode === 'razorpay' && !paymentDone && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Pay with Razorpay</h3>
              <p className="text-sm text-gray-600">
                Click below to simulate Razorpay payment.
              </p>
              <button
                onClick={handlePayment}
                className="w-full bg-[#a1572f] text-white py-2 rounded-lg hover:bg-[#7c3c1c] transition"
              >
                Pay with Razorpay
              </button>
            </div>
          )}

          {/* Payment Success */}
          {paymentDone && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-green-600">✅ Payment Confirmed</h3>
              <p className="text-sm text-gray-700">
                Thank you! Your payment is successful.
              </p>
            </div>
          )}
        </div>

        {/* Right: Static Cart Summary */}
        <div className="bg-white p-6 rounded-2xl shadow-xl">
          <h3 className="text-lg font-semibold mb-4" style={{ color: '#a1572f' }}>
            🛒 Cart Summary
          </h3>

          {/* Cart Items */}
          <div className="space-y-4 mb-4">
            <div className="flex items-center gap-4">
              <img
                src="/Images/Tower-Safety-Net.webp"
                alt="Helper Tower Safety Net"
                className="w-16 h-16 object-cover rounded-md"
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-[#a1572f]">Helper Tower Safety Net</p>
                <p className="text-sm text-[#a1572f]">₹2,957.15</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <img
                src="https://cdn-icons-png.flaticon.com/512/103/103110.png"
                alt="Package Protection"
                className="w-16 h-16 object-cover rounded-md"
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-[#a1572f]">Package Protection</p>
                <p className="text-sm text-[#a1572f]">₹9,784.69</p>
              </div>
            </div>
          </div>

          {/* Discount Code */}
       

          {/* Totals */}
          <div className="text-sm text-[#a1572f] mb-2">Subtotal · 2 items: ₹12,741.84</div>
          <div className="text-sm text-[#a1572f] mb-2">Shipping: Enter shipping address</div>
          <h4 className="text-lg font-semibold text-[#a1572f] mb-4">Total: ₹12,741.84</h4>

          {/* Pairs Well With */}
          <div className="border-t pt-4">
            <h4 className="text-sm font-semibold text-[#a1572f] mb-2">Pairs Well With</h4>
            <div className="flex items-center gap-4">
              <img
                src="/Images/Convertible-gray.webp"
                alt="Mini Chef Convertible Helper Tower"
                className="w-16 h-16 object-cover rounded-md"
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-[#a1572f]">Mini Chef Convertible Helper Tower</p>
                <p className="text-sm text-[#a1572f]">₹18,177.78</p>
              </div>
            </div>
            <div className="mt-2">
              <select className="w-full border p-2 rounded-md mb-2">
                <option>Birch</option>
                <option>Natural</option>
              </select>
              <button className="w-full bg-[#a1572f] text-white py-2 rounded-md hover:bg-[#7c3c1c] transition">
                Add
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
