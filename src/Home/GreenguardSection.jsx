import React from 'react';
import { Link } from 'react-router-dom';

export default function GreenguardSection() {
    return (
        <div className="bg-white py-12">
            <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-8 lg:gap-0">
                {/* Left Image */}
                <div className="w-full lg:w-1/2">
                    <img
                        src="/Images/logo.png"
                        alt="Healthy home"
                        className="w-full sm:w-auto h-[300px] sm:h-[220px] md:h-[260px] lg:h-[500px] object-contain object-center rounded-xl px-4 sm:px-0 mx-auto"
                    />

                </div>

                {/* Right Content */}
                <div className="w-full lg:w-1/2 p-6 md:p-12 flex flex-col justify-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#6b7200] mb-5 leading-snug">
                        Welcome to Tomoyokart.com
                    </h2>
                    <p className="text-[#6b7200] text-base md:text-lg mb-6 leading-relaxed">
                        At Tomoyokart, we believe in creating a playful world for children that’s safe, eco-friendly, and rooted in Indian craftsmanship.
                        We specialize in handmade wooden toys designed to spark creativity, curiosity, and learning.
                        Every toy is made from sustainable materials, ensuring safety for your little ones while supporting an environmentally responsible future.
                        <br /><br />
                        Our mission is to offer high-quality, toxin-free toys that nurture imagination and support holistic growth in children.
                        Each product is crafted with precision, passion, and a commitment to sustainability.
                        Tomoyokart stands not only for quality but also for values—Made in India, made with care.
                    </p>

                    <Link
                        to="/products"
                        className="inline-block bg-[#737300] text-white px-5 py-3 rounded-full font-semibold hover:bg-[#5c5e00] transition"
                    >
                        Explore Our Toy Collection
                    </Link>
                </div>
            </div>
        </div>
    );
}
