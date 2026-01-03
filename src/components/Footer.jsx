import { FaFacebookF, FaInstagram, FaPinterestP, FaYoutube, FaTwitter } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-[#737300] text-white px-6 md:px-16 lg:px-24 py-12">
      {/* Grid Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* Tomoyokart Brand Info */}
        <div className="px-4">
          <h2 className="text-2xl font-bold mb-4">Tomoyokart</h2>
          <p className="mb-4 text-sm leading-relaxed">
            Welcome to Tomoyokart — a proudly Indian brand crafting eco-friendly, high-quality wooden toys that inspire imagination and learning.
          </p>
          <div className="space-y-2 text-sm">
            <p>
              <strong>Phone:</strong>{' '}
              <a href="tel:+919689882035" className="text-white hover:underline">
                +91 96898 82035
              </a>
            </p>
            <p>
              <strong>Email:</strong>{' '}
              <a href="mailto:info@tomoyokart.com" className="text-white hover:underline">
                info@tomoyokart.com
              </a>
            </p>
          </div>
        </div>


        {/* Learn */}
        <div className="px-4">
          <h2 className="text-2xl font-bold mb-4">Quick Links</h2>
          <ul className="space-y-3 text-sm">
            <li><a href="/" className="hover:underline">Home</a></li>
            <li><a href="/about" className="hover:underline">About Us</a></li>
            <li><a href="/products" className="hover:underline">All Products</a></li>
            {/* <li><a href="/gallery" className="hover:underline">Gallery</a></li> */}
            <li><a href="/contact" className="hover:underline">Contact</a></li>
            <li><a href="/faqs" className="hover:underline">Faq's</a></li>

          </ul>
        </div>

        {/* Help */}
        <div className="px-4">
          <h2 className="text-2xl font-bold mb-4">Policies</h2>
          <ul className="space-y-3 text-sm">
            <li><a href="/shipping" className="hover:underline">Shipping & Delivery</a></li>
            <li><a href="/return-refund" className="hover:underline">Return & Refund</a></li>
            <li><a href="/privacy" className="hover:underline">Privacy Policy</a></li>
            <li><a href="/terms" className="hover:underline">Terms of Service</a></li>
            <li><a href="/disclaimer" className="hover:underline">Disclaimer</a></li>
          </ul>
        </div>

        {/* Follow Us */}
        <div className="px-4">
          <h2 className="text-2xl font-bold mb-4">Follow Us</h2>
          <div className="flex space-x-5 text-xl">
            <a href="" className="hover:text-yellow-200 transition"><FaFacebookF /></a>
            <a href="https://www.instagram.com/tomoyokart/" className="hover:text-yellow-200 transition"><FaInstagram /></a>
            <a href="" className="hover:text-yellow-200 transition"><FaYoutube /></a>
            <a href="" className="hover:text-yellow-200 transition"><FaTwitter /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-center text-sm md:text-base">
        <p>© {new Date().getFullYear()} Tomoyokart.com All rights reserved</p>
        <p className="mt-2 md:mt-0">
          Created by <a href="https://yashsoftsolution.com/" target="_blank" className="text-white-700 font-semibold">Yashsoft Solution</a>
        </p>
      </div>
    </footer>
  );
}
