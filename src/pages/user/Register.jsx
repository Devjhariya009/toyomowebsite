import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { postRequest } from '../../apis/ApiInstence';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    address: '',
    password: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // ---------------------------
  // Input Change Handler
  // ---------------------------
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Mobile: digits only, max 10
    if (name === 'mobile') {
      const cleaned = value.replace(/[^\d]/g, '').slice(0, 10);
      setFormData({ ...formData, mobile: cleaned });
      return;
    }

    setFormData({ ...formData, [name]: value });
  };

  // ---------------------------
  // Submit Handler
  // ---------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, mobile, address, password } = formData;

    // Validation
    if (!name.trim()) {
      setError("Please enter your name");
      return;
    }

    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    if (!/^\d{10}$/.test(mobile)) {
      setError("Mobile number must be exactly 10 digits");
      return;
    }

    if (!address || address.length < 10) {
      setError("Please enter your full address");
      return;
    }

    if (!password || password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setError('');
    setLoading(true);

    try {
      const payload = { name, email, mobile, address, password };
      const res = await postRequest('customers', payload);

      // Success condition
      if (res?.data?.status === 'Success') {
        
        // ➜ Directly go to OTP screen (no alert)
        navigate(`/otp?username=${email}`);

      } else {
        setError(res?.data?.message || 'Registration failed');
      }

    } catch (err) {
      setError(err?.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[rgb(237,216,198)] px-6 pt-44 py-10">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">
        <h2 className="text-3xl font-bold text-center mb-6 text-[#a1572f]">Register</h2>

        {error && (
          <p className="text-red-600 text-sm mb-4 text-center bg-red-50 p-2 rounded-md">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input label="Name" name="name" value={formData.name} onChange={handleChange} />

          <Input
            label="Mobile"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            autoComplete="tel"
          />

          <Input label="Email" name="email" value={formData.email} type="email" onChange={handleChange} />

          <Input label="Address" name="address" value={formData.address} onChange={handleChange} />

          <Input label="Password" name="password" value={formData.password} type="password" onChange={handleChange} />

          <button
            type="submit"
            disabled={loading}
            className="w-full text-white py-2 rounded-lg transition duration-300"
            style={{ backgroundColor: '#a1572f' }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = 'rgb(120, 119, 40)')}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#a1572f')}
          >
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>

        <p className="mt-4 text-sm text-center">
          Already have an account?{' '}
          <Link to="/login" className="text-indigo-600 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

// ---------------------------
// Reusable Input Component
// ---------------------------
const Input = ({ label, name, value, onChange, type = 'text' }) => (
  <div>
    <label className="block text-sm font-medium mb-1">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
      placeholder={`Enter your ${name}`}
    />
  </div>
);

export default Register;
