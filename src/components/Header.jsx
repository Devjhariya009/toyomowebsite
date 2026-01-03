import React, { useEffect, useState, useRef } from "react";
import { FaUser, FaSearch, FaShoppingBag, FaTimes } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../slice/userSlice";
import Logo from "../assets/logo.png";
import tomoyokartlogo from "../assets/tomoyokart.png";
import { getRequest } from "../apis/ApiInstence";

export default function MegaMenu() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const profileMenuRef = useRef(null);
  const shopMenuRef = useRef(null);
  const pagesMenuRef = useRef(null);
  const searchBoxRef = useRef(null);

  const [searchOpen, setSearchOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const [pagesDropdownOpen, setPagesDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileView, setMobileView] = useState("MAIN");
  // MAIN | SHOP_ALL

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [noResult, setNoResult] = useState(false);

  const isLoggedIn = useSelector((state) => state.user.isLogin);
  const cartCount = useSelector((state) => state.cart?.length);

  // Debounce Search
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (query.trim() !== "") {
        handleSearch(query);
      } else {
        setResults([]);
        setNoResult(false);
      }
    }, 300);
    return () => clearTimeout(delayDebounce);
  }, [query]);

  // Close dropdowns if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
      if (shopMenuRef.current && !shopMenuRef.current.contains(event.target)) {
        setShopDropdownOpen(false);
      }
      if (pagesMenuRef.current && !pagesMenuRef.current.contains(event.target)) {
        setPagesDropdownOpen(false);
      }
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const handleSearch = async (searchTerm) => {
    try {
      setLoading(true);
      setNoResult(false);
      const res = await getRequest(`products/search?query=${encodeURIComponent(searchTerm)}`);
      if (res.data.length > 0) {
        setResults(res.data);
        setNoResult(false);
      } else {
        setResults([]);
        setNoResult(true);
      }
    } catch (error) {
      console.error("Search error:", error);
      setResults([]);
      setNoResult(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* PROMO BAR */}
      < div className="bg-[#cdbb77] text-black text-sm text-center py-2" >
        Free delivery on all US Contiguous orders.{" "}
        <span className="font-medium underline cursor-pointer">
          Shop now →
        </span>
      </div >
      {/* MOBILE HEADER */}
      <div className="md:hidden bg-[#fdfaf3] border-b border-[#e2dcd1]">
        <div className="flex items-center justify-between px-4 py-3">

          {/* Left: Hamburger */}
          <button onClick={() => setMobileMenuOpen(true)}>

            <svg
              className="w-6 h-6 text-[#a1572f]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Center: Logo */}
          <Link to="/">
            <img
              src={tomoyokartlogo}
              alt="Logo"
              className="h-10 object-contain"
            />
          </Link>


          {/* Right: Search + Cart */}
          <div className="flex items-center gap-4 text-[#a1572f]">
            <FaSearch
              className="text-lg cursor-pointer"
              onClick={() => setSearchOpen(true)}
            />

            <Link to="/mycart" className="relative">
              <FaShoppingBag className="text-lg" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

        </div>
      </div>
      {/* MOBILE SLIDE MENU */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[999] md:hidden">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => {
              setMobileMenuOpen(false);
              setMobileView("MAIN");
            }}
          />

          {/* Drawer */}
          <div className="relative bg-[#fdfaf3] w-[85%] max-w-sm h-full p-6 overflow-y-auto">

            {/* HEADER */}
            <div className="flex items-center mb-6">
              {mobileView === "SHOP_ALL" && (
                <button
                  onClick={() => setMobileView("MAIN")}
                  className="mr-3 text-xl"
                >
                  ←
                </button>
              )}

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setMobileView("MAIN");
                }}
                className="ml-auto text-2xl"
              >
                ✕
              </button>
            </div>

            {/* ================= MAIN MENU ================= */}
            {mobileView === "MAIN" && (
              <ul className="space-y-6 text-[#4b2e1e] text-lg font-medium">

                <li
                  className="flex justify-between items-center cursor-pointer"
                  onClick={() => setMobileView("SHOP_ALL")}
                >
                  <span>Shop All</span>
                  <span>›</span>
                </li>

                <li>
                  <Link
                    to="/products?tag=best-seller"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Best Sellers
                  </Link>
                </li>

              </ul>
            )}

            {/* ================= SHOP ALL VIEW ================= */}
            {mobileView === "SHOP_ALL" && (
              <div className="grid grid-cols-2 gap-6 text-[#a1572f]">

                {/* BY AGE */}
                <div>
                  <h3 className="font-bold mb-4">BY AGE</h3>
                  <ul className="space-y-3">
                    {["0-1", "1-2", "2-3", "3-4", "4+"].map(age => (
                      <li key={age}>
                        <Link
                          to={`/products?age_group=${age}`}
                          onClick={() => {
                            setMobileMenuOpen(false);
                            setMobileView("MAIN");
                          }}
                        >
                          {age}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* BY CATEGORY */}
                <div>
                  <h3 className="font-bold mb-4">BY CATEGORY</h3>
                  <ul className="space-y-3">
                    {[
                      "Stacking, Sorting, Nesting",
                      "Wheel & Motors / Transport Toys",
                      "Push & Pull Toys",
                      "Shapes",
                      "Ride Ons",
                      "Other",
                    ].map(cat => (
                      <li key={cat}>
                        <Link
                          to={`/products?category=${encodeURIComponent(cat)}`}
                          onClick={() => {
                            setMobileMenuOpen(false);
                            setMobileView("MAIN");
                          }}
                        >
                          {cat}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            )}
          </div>
        </div>
      )}

      {/* DESKTOP HEADER */}
      < div className="hidden md:block" >
        <div className="relative bg-[#fdfaf3] border-b border-[#e2dcd1]">

          <div className="flex justify-between items-center px-4 md:px-10 py-2">
            {/* Left: Shop All + Pages Dropdown */}
            <div className="flex items-center gap-6">
              {/* Shop All Dropdown */}
              <div className="relative" ref={shopMenuRef}>
                <button
                  onClick={() => setShopDropdownOpen((prev) => !prev)}
                  aria-expanded={shopDropdownOpen}
                  className="text-[#a1572f] font-medium hover:border-b-2 hover:border-[#a1572f]"
                >
                  Shop All
                </button>
                {shopDropdownOpen && (
                  <div className="absolute top-10 left-0 w-screen max-w-[1100px] bg-[#fdfaf3] shadow-lg border border-gray-200 rounded-lg px-4 md:px-10 py-6 md:py-8 z-50">
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-3 gap-6 md:gap-10">
                      <div>
                        <h3 className="text-lg font-bold text-[#a1572f] mb-4">BY AGE</h3>
                        <ul className="space-y-3 text-[#a1572f]">
                          {["0-1", "1-2", "2-3", "3-4", "4+"].map((age) => (
                            <li key={age}>
                              <Link
                                to={{ pathname: "/products", search: `?age_group=${encodeURIComponent(age)}` }}
                                onClick={() => setShopDropdownOpen(false)}
                              >
                                {age}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-lg font-bold text-[#a1572f] mb-4">BY CATEGORY</h3>
                        <ul className="space-y-3 text-[#a1572f]">
                          {[
                            "Stacking, Sorting, Nesting",
                            "Wheel & Motors / Transport Toys",
                            "Push & Pull Toys",
                            "Shapes",
                            "Ride Ons",
                            "Other"
                          ].map((cat) => (
                            <li key={cat}>
                              <Link
                                to={`/products?category=${encodeURIComponent(cat)}`}
                                onClick={() => setShopDropdownOpen(false)}
                              >
                                {cat}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex gap-6 md:gap-10">
                        <div className="text-center">
                          <Link to="/" onClick={() => setShopDropdownOpen(false)}>
                            <img
                              src={Logo}
                              alt="Helper Towers"
                              className="rounded-lg w-[300px] md:w-[290px] h-[110px] md:h-[190px] object-contain"
                            />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Pages Dropdown */}
              <div className=" ">
                <ul className="flex space-x-6 text-[#a1572f] font-medium">
                  <li>
                    <Link to="/">Home</Link>
                  </li>
                </ul>
              </div>

            </div>

            {/* Center Logo */}
            <div className="flex items-center">
              <Link to="/">
                <img
                  src={tomoyokartlogo}
                  alt="Tomoyo Kart Logo"
                  className="h-20 w-auto object-contain"
                />
              </Link>

            </div>

            {/* Right Icons */}
            <div className="flex items-center gap-6 text-[#a1572f] text-lg relative">
              {!isLoggedIn ? (
                <Link to="/login">
                  <FaUser className="cursor-pointer hover:scale-110 transition" />
                </Link>
              ) : (
                <div className="relative" ref={profileMenuRef}>
                  <FaUser
                    className="cursor-pointer hover:scale-110 transition"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    aria-expanded={dropdownOpen}
                  />
                  {dropdownOpen && (
                    <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded shadow-md z-50">
                      <Link
                        to="/myprofile"
                        className="block px-4 py-2 text-[#a1572f] hover:bg-[#f5f2ed]"
                        onClick={() => setDropdownOpen(false)}
                      >
                        My Profile
                      </Link>
                      <Link
                        to="/myorder"
                        className="block px-4 py-2 text-[#a1572f] hover:bg-[#f5f2ed]"
                        onClick={() => setDropdownOpen(false)}
                      >
                        My Orders
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-[#a1572f] hover:bg-[#f5f2ed]"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              )}

              <button onClick={() => setSearchOpen(!searchOpen)}>
                <FaSearch className="cursor-pointer hover:scale-110 transition" />
              </button>

              <Link to="/mycart">
                <FaShoppingBag className="cursor-pointer hover:scale-110 transition" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Search Input */}
          {searchOpen && (
            <div className="bg-[#fdfaf3] px-4 md:px-10 py-6 relative z-50" ref={searchBoxRef}>
              <div className="flex items-center w-full">
                <FaSearch className="text-[#a1572f] text-xl mr-3" />
                <input
                  type="text"
                  placeholder="Search for..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full text-[#a1572f] placeholder-[#a1572f] text-2xl font-semibold bg-transparent focus:outline-none"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                />
                <button onClick={() => setSearchOpen(false)} className="ml-3">
                  <FaTimes className="text-[#a1572f] text-2xl cursor-pointer" />
                </button>
              </div>

              {/* Search Results */}
              {(results.length > 0 || noResult) && (
                <div className="absolute left-0 right-0 mx-4 md:mx-10 bg-white border border-gray-200 rounded shadow-md mt-3 z-50">
                  {loading && <p className="p-4 text-[#a1572f]">Loading...</p>}
                  {!loading &&
                    results?.map((item) => (
                      <Link
                        key={item.id}
                        to={`/product/${item.id}`}
                        onClick={() => {
                          setSearchOpen(false);
                          setQuery("");
                        }}
                        className="block px-4 py-3 hover:bg-[#fdfaf3] border-b last:border-b-0 text-[#a1572f]"
                      >
                        {item.name}
                      </Link>
                    ))}
                  {!loading && noResult && <p className="p-4 text-[#a1572f]">No results found</p>}
                </div>
              )}
            </div>
          )}
        </div>
      </div >
    </>
  );
}
