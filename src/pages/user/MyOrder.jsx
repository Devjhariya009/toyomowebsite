import React, { useEffect, useState } from 'react';
import { getRequest, patchRequest } from '../../apis/ApiInstence'; // Added deleteRequest
import { useSelector } from 'react-redux';
import generalImge from '../../assets/general.jpg';
import AdminTable from '../../common/AdminTable';
import { useNavigate } from 'react-router-dom';
import { FaEye, FaTrash } from "react-icons/fa";
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const MyOrder = () => {
  const [order, setOrder] = useState([]);
  const navigate = useNavigate();
  const MySwal = withReactContent(Swal);

  const user = useSelector(state => state.user?.response || {});
  const customerID = user?.id;

  const fetchOrders = async () => {
    try {
      const res = await getRequest(`order/${customerID}`);
      if (res?.data) setOrder(res.data);
    } catch (err) {
      console.error('Order fetch failed:', err);
    }
  };

  const handleCancelOrder = async (id) => {
    if (!id) return console.error("Invalid order ID");

    const confirmResult = await MySwal.fire({
      title: 'Are you sure?',
      text: 'Do you want to cancel this order?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, cancel it!',
      cancelButtonText: 'No',
    });

    if (confirmResult.isConfirmed) {
      try {
        const response = await patchRequest(`/order/${id}`, { status: 'cancelByUser' });
        console.log("Cancel order success:", response.data);

        MySwal.fire({
          title: 'Cancelled!',
          text: response.data.message,
          icon: 'success',
        });

        fetchOrders(); // refresh order list
      } catch (error) {
        console.error("Cancel order failed:", error.response?.data || error);

        MySwal.fire({
          title: 'Failed!',
          text: error.response?.data?.message || 'Could not cancel the order.',
          icon: 'error',
        });
      }
    }
  };



  const tableHeaders = [
    { Header: 'ID', accessor: 'id' },
    { Header: 'Order ID', accessor: 'order_id' },
    { Header: 'Shipping Address', accessor: 'shipping_address' },
    { Header: 'Total Amount', accessor: 'total_amount' },
    { Header: 'Shipping Date', accessor: 'createdAt' },
    { Header: 'Status', accessor: 'status'
      , Cell: ({ value }) => (
        <span className={`px-2 py-1 rounded-full text-white ${value === 'cancelByUser' ? 'bg-red-500' : 'bg-green-500'}`}>
          {value === 'cancelByUser' ? 'Cancelled By You' : value.charAt(0).toUpperCase() + value.slice(1)}
        </span>
      )   
     },
    {
      Header: 'Actions',
      accessor: 'actions',
      Cell: ({ row }) => (
        <div className="flex justify-center gap-2">
          <button
            onClick={() => navigate(`/myorderdetails/${row.original.id}`)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-md hover:from-emerald-600 hover:to-green-700 hover:scale-105 transition-all duration-300"
          >
            <FaEye className="text-sm" />
            <span className="font-semibold">View</span>
          </button>

          <button
            onClick={() => handleCancelOrder(row.original.id)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-red-500 to-red-600 text-white shadow-md hover:from-red-600 hover:to-red-700 hover:scale-105 transition-all duration-300"
          >
            <FaTrash className="text-sm" />
            <span className="font-semibold">Cancel</span>
          </button>
        </div>
      ),
    }

  ];

  useEffect(() => {
    if (customerID) fetchOrders();
  }, [customerID]);

  if (!order) return <div className="text-center py-10">Loading your order details...</div>;

  return (
    <div className="min-h-screen px-4 pt-44 py-10" style={{ backgroundColor: 'rgb(237,216,198)' }}>
      <div className="max-w-12xl mx-auto bg-white p-6 rounded-2xl shadow-xl">
        <h2 className="text-2xl font-bold text-center mb-6" style={{ color: '#a1572f' }}>
          📦 Order List
        </h2>
        {order.length > 0 ? (
          <AdminTable tableHeaders={tableHeaders} tableData={order} />
        ) : (
          <p>No orders available</p>
        )}
      </div>
    </div>
  );
};

export default MyOrder;
