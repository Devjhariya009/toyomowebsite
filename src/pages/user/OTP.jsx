import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { signin } from '../../slice/userSlice';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { useLocation } from 'react-router-dom';
import { postRequest } from '../../apis/ApiInstence';

const MySwal = withReactContent(Swal);

const Otp = () => {
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [loginSuccessShown, setLoginSuccessShown] = useState(false);
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const username = queryParams.get('username');

  const [formData, setFormData] = useState({ username: username, otp: '' });


  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userdata = useSelector((store) => store.user);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.otp) {
      tempErrors.otp = 'OTP is required';
    } else if (!/^\d{6}$/.test(formData.otp)) {
      tempErrors.otp = 'OTP must be 6 digits';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    try {
      const response = await postRequest('customers/otp-verify', formData);
      if (response?.status === 200 && response?.data?.status === 'verified') {
        MySwal.fire({
          title: 'Registration Successful',
          text: 'You Have Been Registered Successfully!',
          icon: 'success',
          confirmButtonText: 'Continue',
        }).then(() => {
          window.location.href = "/login";
        });
      } else {
        setErrors({ otp: response?.data?.message || 'Invalid OTP' });
      }
    } catch (error) {
      console.error('Error during OTP submission:', error);
    }
  };

  // useEffect(() => {
  //   if (userdata?.isLogin && !loginSuccessShown) {
  //     setLoginSuccessShown(true);
  //     MySwal.fire({
  //       title: 'Login Successful',
  //       text: 'You have been logged in successfully!',
  //       icon: 'success',
  //       confirmButtonText: 'Continue',
  //     }).then((response) => {
  //       localStorage.setItem("userdata", JSON.stringify(response.data));
  //       window.location.href = "/myprofile";
  //     });

  //   } else if (userdata?.message && !userdata?.isLogin) {
  //     MySwal.fire('Error', userdata.message || 'Invalid login', 'error');
  //   }
  //   setLoading(false);
  // }, [userdata, navigate, formData.mobile, loginSuccessShown]);

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 pt-44"
      style={{ backgroundColor: 'rgb(237, 216, 198)' }}
    >
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">
        <h2 className="text-3xl font-bold text-center mb-6" style={{ color: '#a1572f' }}>
          Enter OTP
        </h2>

        {Object.keys(errors).length > 0 && (
          <div className="mb-4 text-red-500 text-sm text-center">
            {Object.values(errors).map((err, i) => (
              <div key={i}>{err}</div>
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Enter OTP"
            type="tel"
            name="otp"
            value={formData.otp}
            onChange={handleChange}
            placeholder="Enter your OTP"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full text-white py-2 rounded-lg transition duration-300"
            style={{ backgroundColor: '#a1572f' }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = 'rgb(120, 119, 40)')}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#a1572f')}
          >
            {loading ? 'Logging in...' : 'Verify OTP'}
          </button>
        </form>

        <p className="mt-4 text-sm text-center">
          Don’t have an account?{' '}
          <Link to="/register" className="text-indigo-600 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

const Input = ({ label, name, value, onChange, type = 'text', placeholder }) => (
  <div>
    <label className="block text-sm font-medium mb-1">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
      placeholder={placeholder}
    />
  </div>
);

export default Otp;
