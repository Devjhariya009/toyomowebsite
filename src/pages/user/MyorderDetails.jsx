import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import opdlogo from "../../assets/logo.png";
import { getRequest } from "../../apis/ApiInstence";

const MyorderDetails = () => {
  const [data, setData] = useState([]);
  const params = useParams();
  const contentRef = useRef(null);

  const calculateTotal = (items) => {
    return items
      ?.reduce((total, item) => total + item.price * item.quantity, 0)
      .toFixed(2);
  };

  useEffect(() => {
    if (params?.id) {
      getRequest(`order/order_details/${params?.id}`)
        .then((res) => {
          if (res?.data) {
            setData(res?.data);
          }
        })
        .catch((err) => console.error("Order fetch failed:", err));
    }
  }, [params?.id]);

  return (
    <div className="w-full max-w-6xl mx-auto my-10 px-4">
      <div className="flex justify-center items-center mb-6">
        <h2 className="text-3xl font-bold" style={{ color: "#a1572f" }}>
          Invoice
        </h2>
      </div>


      <div
        ref={contentRef}
        className="bg-white shadow-lg rounded-xl p-6 border border-gray-200"
      >
        {/* Logo */}
        <div className="flex justify-start mb-6">
          <img src={opdlogo} alt="logo" className="w-40 h-auto" />
        </div>

        {/* Invoice Header */}
        <div className="flex flex-wrap justify-between mb-6">
          <div>
            <h5 className="text-lg font-medium text-gray-700">
              Invoice ID:{" "}
              <span className="font-bold text-[#a1572f]">
                #{data?.order?.order_id}
              </span>
            </h5>
            <p className="text-gray-500 text-sm mt-1">
              Date:{" "}
              {data?.order?.createdAt &&
                new Date(data.order.createdAt).toLocaleDateString("en-IN", {
                  dateStyle: "medium",
                })}
            </p>
          </div>
          <div className="text-right">
            <h5 className="text-lg font-medium text-gray-700">From:</h5>
            <p className="text-[#a1572f] font-extrabold">TomyoKart</p>
          </div>
        </div>

        {/* Billing Info */}
        <div className="flex flex-wrap justify-between border-t border-b py-4 mb-6">
          <div>
            <h5 className="text-lg font-medium text-gray-700">Billing To:</h5>
            <p className="text-gray-600">
              {data?.customerData?.name} <br />
              {data?.customerData?.address} <br />
              Mobile: {data?.customerData?.mobile}
            </p>
          </div>
        </div>

        {/* Invoice Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#a1572f] text-white">
              <tr>
                <th className="p-3 border border-gray-300 text-left">
                  Product Name
                </th>
                <th className="p-3 border border-gray-300 text-center">
                  Quantity
                </th>
                <th className="p-3 border border-gray-300 text-right">
                  Price
                </th>
                <th className="p-3 border border-gray-300 text-right">
                  Total
                </th>
              </tr>
            </thead>
            <tbody>
              {data?.itemData1?.map((item, index) => (
                <tr key={index} className="hover:bg-[#a1572f]/10">
                  <td className="p-3 border border-gray-300 text-gray-700">
                    {item?.product?.name}
                  </td>
                  <td className="p-3 border border-gray-300 text-center text-gray-700">
                    {item.quantity}
                  </td>
                  <td className="p-3 border border-gray-300 text-right text-gray-700">
                    ₹{item.price}
                  </td>
                  <td className="p-3 border border-gray-300 text-right text-gray-800 font-medium">
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </td>
                </tr>
              ))}
              <tr className="bg-gray-100 font-semibold">
                <td colSpan="3" className="p-3 border border-gray-300 text-left">
                  Sub Total:
                </td>
                <td className="p-3 border border-gray-300 text-right">
                  ₹{data?.itemData1 && calculateTotal(data?.itemData1)}
                </td>
              </tr>
              <tr className="bg-gray-200 font-bold">
                <td colSpan="3" className="p-3 border border-gray-300 text-left">
                  Total Amount:
                </td>
                <td className="p-3 border border-gray-300 text-right text-black">
                  ₹{data?.itemData1 && calculateTotal(data?.itemData1)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MyorderDetails;
