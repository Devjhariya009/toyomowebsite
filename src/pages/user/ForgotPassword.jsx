import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { postRequest } from "../../apis/ApiInstence";

const MySwal = withReactContent(Swal);

// ✅ Declare Input outside, so it doesn't re-create every render
const Input = ({ label, name, value, onChange, type = "text", placeholder, error }) => (
  <div>
    {label && (
      <label className="block text-sm font-medium mb-1 text-gray-700">
        {label}
      </label>
    )}
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-150 ease-in-out"
      placeholder={placeholder}
    />
    {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
  </div>
);

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Enter Username, 2: Verify OTP and Reset Password
  const [formData, setFormData] = useState({
    username: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {
    const tempErrors = {};
    if (step === 1) {
      if (!formData.username)
        tempErrors.username = "Username (email or mobile) is required.";
    } else if (step === 2) {
      if (!formData.otp) tempErrors.otp = "OTP is required.";
      if (!formData.newPassword)
        tempErrors.newPassword = "New password is required.";
      if (formData.newPassword !== formData.confirmPassword)
        tempErrors.confirmPassword = "Passwords do not match.";
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSendOtp = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      const response = await postRequest("customers/forgot-password", {
        username: formData.username,
      });
      if (response.status === 200) {
        await MySwal.fire({
          title: "Success",
          text: response.data.message,
          icon: "success",
        });
        setStep(2);
      } else {
        MySwal.fire(
          "Error",
          response.data.message || "Something went wrong.",
          "error"
        );
      }
    } catch (error) {
      MySwal.fire(
        "Error",
        error.response?.data?.message ||
          "Failed to send OTP. Please check your username.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const response = await postRequest("customers/reset-password", {
        username: formData.username,
        otp: formData.otp,
        newPassword: formData.newPassword,
      });
      if (response.status === 200) {
        await MySwal.fire({
          title: "Success",
          text: response.data.message,
          icon: "success",
        });
        navigate("/login");
      } else {
        MySwal.fire(
          "Error",
          response.data.message || "Something went wrong.",
          "error"
        );
      }
    } catch (error) {
      MySwal.fire(
        "Error",
        error.response?.data?.message ||
          "Failed to reset password. Please check your OTP.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 pt-40 bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-gray-200">
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
          {step === 1 ? "Forgot Password" : "Reset Password"}
        </h2>
        <p className="text-sm text-center text-gray-600 mb-6">
          {step === 1
            ? "Enter your email to receive a verification code."
            : "Enter the OTP and your new password."}
        </p>

        {step === 1 && (
          <>
            <Input
              label="Email or Mobile"
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter your Email"
              error={errors.username}
            />
            <button
              type="button"
              onClick={handleSendOtp}
              disabled={loading}
              className="w-full mt-3 py-2 bg-[#a1572f] text-white rounded-lg hover:bg-yellow-700"
            >
              {loading ? "Sending OTP..." : "Send OTP"}
            </button>
          </>
        )}

        {step === 2 && (
          <form onSubmit={handleResetPassword} className="space-y-6">
            <Input
              label="OTP"
              type="tel"
              name="otp"
              value={formData.otp}
              onChange={handleChange}
              placeholder="Enter the 6-digit OTP"
              error={errors.otp}
            />
            <Input
              label="New Password"
              type="password"
              name="newPassword"
              value={formData.newPassword}
              onChange={handleChange}
              placeholder="Enter your new password"
              error={errors.newPassword}
            />
            <Input
              label="Confirm New Password"
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your new password"
              error={errors.confirmPassword}
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 bg-[#a1572f] text-white rounded-lg hover:bg-yellow-700"
            >
              {loading ? "Resetting Password..." : "Reset Password"}
            </button>
          </form>
        )}

        <p className="mt-6 text-sm text-center text-gray-600">
          Remember your password?{" "}
          <Link to="/login" className="text-blue-500 hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
