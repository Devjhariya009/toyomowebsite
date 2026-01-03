import React, { Suspense, lazy } from 'react';
import { Routes, Route } from "react-router-dom";
import ScrollToTop from './components/ScrollToTop';
import PromoPopup from './components/PromoPopup';
import useAnalytics from './hook/useAnalytics';

// ✅ Lazy load pages
const Home = lazy(() => import('./pages/Home'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const FAQ = lazy(() => import('./pages/FAQ'));
const TermsAndConditions = lazy(() => import('./pages/Terms'));
const ReturnAndRefund = lazy(() => import('./pages/ReturnAndRefund'));
const ShippingAndDelivery = lazy(() => import('./pages/ShippingAndDelivery'));
const Disclaimer = lazy(() => import('./pages/Disclaimer'));
const Blog = lazy(() => import('./pages/Blog'));
const Offers = lazy(() => import('./pages/Offers'));
const Contact = lazy(() => import('./pages/Contact'));
const Partners = lazy(() => import('./pages/Partners'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const Products = lazy(() => import('./pages/product/Products'));
const ProductDetail = lazy(() => import('./pages/product/ProductDetail'));
const Register = lazy(() => import('./pages/user/Register'));
const Login = lazy(() => import('./pages/user/Login'));
const MyCart = lazy(() => import('./pages/Mycart'));
const Checkout = lazy(() => import('./pages/chekout/Checkout'));
const MyOrder = lazy(() => import('./pages/user/MyOrder'));
const MyProfile = lazy(() => import('./pages/user/MyProfile'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Otp = lazy(() => import('./pages/user/OTP'));
const MyOrderDetails = lazy(() => import('./pages/user/MyOrderDetails'));
const ForgotPassword = lazy(() => import('./pages/user/ForgotPassword'));

// ✅ Non-lazy small components (load fast, used globally)
import MegaMenu from './components/Header';
import RotatingBanner from './Home/RotatingBanner';
import Footer from './components/Footer';
import PrivateRouter from './routers/PrivateRouter';

import './index.css';

const App = () => {
  useAnalytics();

  return (
    <div>
      <PromoPopup />
      <div className="fixed top-0 left-0 right-0 z-50">
        <RotatingBanner />
        <MegaMenu />
      </div>

      <ScrollToTop />

      {/* ✅ Suspense wraps all lazy routes */}
      <Suspense fallback={<div className="text-center p-6">Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Footer Pages */}
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/partner" element={<Partners />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/terms" element={<TermsAndConditions />} />
          <Route path="/return-refund" element={<ReturnAndRefund />} />
          <Route path="/shipping" element={<ShippingAndDelivery />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/offers" element={<Offers />} />

          {/* Product Pages */}
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetail />} />

          <Route path="/mycart" element={<MyCart />} />
          <Route path="/checkout" element={<Checkout />} />

          {/* Others */}
          <Route path="/faqs" element={<FAQ />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* User */}
          <Route path="/login" element={<Login />} />
          <Route path="/otp" element={<Otp />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes */}
          <Route element={<PrivateRouter />}>
            <Route path="/myorder" element={<MyOrder />} />
            <Route path="/myprofile" element={<MyProfile />} />
            <Route path="/myorderdetails/:id" element={<MyOrderDetails />} />
          </Route>
        </Routes>
      </Suspense>

      <Footer />
    </div>
  );
};

export default App;
