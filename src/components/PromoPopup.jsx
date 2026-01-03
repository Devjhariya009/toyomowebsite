import React, { useEffect, useState } from "react";
import { postRequest } from "../apis/ApiInstence";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);

function PromoPopup() {
  const [showPopup, setShowPopup] = useState(false);
  const [email, setEmail] = useState("");
  const [birthday, setBirthday] = useState("");
  const [loading, setLoading] = useState(false);

useEffect(() => {
  const today = new Date().toLocaleDateString("en-CA"); 
  const savedDate = localStorage.getItem("promoPopupDate");

  if (savedDate !== today) {
    setShowPopup(true);
    localStorage.setItem("promoPopupDate", today);
  }
}, []);


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !birthday) {
      MySwal.fire({
        icon: "warning",
        title: "Missing Fields",
        text: "Please enter both email and birthday!",
        confirmButtonColor: "#a1572f",
      });
      return;
    }

    setLoading(true);

    try {
      console.log("Sending payload:", { email, birthday });
      const response = await postRequest("promousers", { email, birthday });

      if (response.status === 201 || response.data?.success) {
        await MySwal.fire({
          icon: "success",
          title: "Thank You 🎉",
          text: "Your info has been submitted successfully!",
          confirmButtonColor: "#a1572f",
        });

        setShowPopup(false);
        // ✅ Keep localStorage flag so popup never shows again
      } else {
        MySwal.fire({
          icon: "error",
          title: "Submission Failed",
          text:
            response.data?.message ||
            "Something went wrong. Please check your input.",
          confirmButtonColor: "#d33",
        });
      }
    } catch (err) {
      console.error("Promo submit error:", err.response?.data || err.message);
      MySwal.fire({
        icon: "error",
        title: "Error",
        text: err.response?.data?.message || "Error submitting data.",
        confirmButtonColor: "#d33",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {showPopup && (
        <div className="fixed inset-0 bg-[#a1572f]/60 flex items-center justify-center z-50">
          <div className="relative bg-[#fdfaf3] border-2 border-[#737300] rounded-2xl shadow-2xl p-8 w-[500px] max-w-[95%] text-center animate-[fadeInScale_0.4s_ease]">
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 text-[#a1572f] text-1xl font-bold hover:text-[#737300] transition"
            >
              ✖
            </button>

            <h2 className="text-2xl font-bold text-[#a1572f] mb-3">
              ✨ Welcome to the World of Play ✨
            </h2>

            <p className="text-lg text-[#737300] font-medium mb-4">
              Get <span className="text-[#a1572f] font-bold">10% OFF</span> your
              first order!
            </p>

            <p className="text-gray-700 mb-6 text-sm">
              Share your child's birthday for a special discount 🎂
            </p>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col items-center gap-4 mb-6"
            >
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-[#737300] rounded-md px-3 py-2 text-sm text-center focus:outline-none focus:ring-2 focus:ring-[#a1572f]"
                required
              />

              <input
                type="date"
                value={birthday}
                onChange={(e) => setBirthday(e.target.value)}
                className="w-full border border-[#737300] rounded-md px-3 py-2 text-sm text-center focus:outline-none focus:ring-2 focus:ring-[#a1572f]"
                required
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#a1572f] text-white font-semibold px-4 py-2 rounded-md hover:bg-[#737300] transition"
              >
                {loading ? "Submitting..." : "SUBMIT"}
              </button>
            </form>

            <small className="text-gray-600 text-xs">
              ✨ No spam. Only joyful updates & exclusive deals!
            </small>
          </div>

          <style>
            {`
              @keyframes fadeInScale {
                0% { opacity: 0; transform: scale(0.85); }
                100% { opacity: 1; transform: scale(1); }
              }
            `}
          </style>
        </div>
      )}
    </>
  );
}

export default PromoPopup;
