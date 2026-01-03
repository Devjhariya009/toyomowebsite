import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { signin } from '../../slice/userSlice';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const MySwal = withReactContent(Swal);

const Login = () => {
  const [formData, setFormData] = useState({ mobile: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [loginSuccessShown, setLoginSuccessShown] = useState(false);

  const dispatch = useDispatch();
  const userdata = useSelector((store) => store.user);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // only allow 10 digit number
    if (name === "mobile") {
      if (/^\d{0,10}$/.test(value)) {
        setFormData({ ...formData, mobile: value });
      }
      return;
    }

    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    const temp = {};

    if (!formData.mobile) {
      temp.mobile = "Mobile number is required";
    } else if (!/^\d{10}$/.test(formData.mobile)) {
      temp.mobile = "Mobile number must be exactly 10 digits";
    }

    if (!formData.password) {
      temp.password = "Password is required";
    }

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    dispatch(signin(formData));
  };

  useEffect(() => {
    if (userdata?.isLogin && !loginSuccessShown) {
      setLoginSuccessShown(true);

      MySwal.fire({
        title: 'Login Successful',
        text: 'You have been logged in successfully!',
        icon: 'success',
        confirmButtonText: 'Continue',
        customClass: {
          confirmButton:
            'bg-[#a1572f] hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-semibold',
        },
        buttonsStyling: false,
      }).then(() => {
        localStorage.setItem("userdata", JSON.stringify(userdata));

        // Redirect to HOME
        window.location.href = "/";
      });
    }

    if (userdata?.message && !userdata?.isLogin) {
      MySwal.fire('Error', userdata.message || 'Invalid login', 'error');
    }

    setLoading(false);
  }, [userdata, loginSuccessShown]);

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 pt-44"
      style={{ backgroundColor: 'rgb(237, 216, 198)' }}
    >
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">
        <h2
          className="text-3xl font-bold text-center mb-6"
          style={{ color: '#a1572f' }}
        >
          Login
        </h2>

        {Object.keys(errors).length > 0 && (
          <div className="mb-4 text-red-500 text-sm text-center">
            {Object.values(errors).map((msg, i) => (
              <div key={i}>{msg}</div>
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Mobile Number"
            type="tel"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            placeholder="Enter your 10-digit mobile number"
            required
          />

          <Input
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full text-white py-2 rounded-lg transition duration-300"
            style={{ backgroundColor: '#a1572f' }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = 'rgb(120, 119, 40)')
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = '#a1572f')
            }
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="mt-4 text-sm text-center">
          Forgot your password?{' '}
          <Link to="/forgot-password" className="text-indigo-600 hover:underline">
            Reset it
          </Link>
        </p>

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

const Input = ({ label, name, type, value, onChange, placeholder }) => (
  <div>
    <label className="block text-sm font-medium mb-1">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
    />
  </div>
);

export default Login;
