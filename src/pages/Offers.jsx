import React from 'react';

import TextScrollBanner from '../Home/TextScrollBanner';


const offers = [
  {
    id: 1,
    title: "Buy 2, Get 1 Free",
    description: "Add any 3 toys to your cart and get the lowest-priced item absolutely free!",
    validity: "Valid till July 31, 2025",
    image: "/images/offers/buy2get1.jpg",
    tag: "LIMITED TIME",
  },
  {
    id: 2,
    title: "Flat 15% OFF on Wooden Play Sets",
    description: "Celebrate creativity with a flat 15% off on all wooden play sets.",
    validity: "Offer valid this week only!",
    image: "/images/offers/wooden-sale.jpg",
    tag: "HOT DEAL",
  },
  {
    id: 3,
    title: "Free Shipping on Orders ₹999+",
    description: "Enjoy free shipping across India when your order total exceeds ₹999.",
    validity: "No coupon needed. Auto-applied at checkout.",
    image: "/images/offers/freeshipping.jpg",
    tag: "ONGOING",
  },
];

const Offers = () => {
  return (
    <>

      <div className="bg-[#fdf2e9] text-[#333] min-h-screen p-6 md:p-16">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-[#e6c7b4] mb-10">
            Current Offers on Tomoyokart
          </h1>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {offers.map((offer) => (
              <div key={offer.id} className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col">
                <img src={offer.image} alt={offer.title} className="w-full h-48 object-cover" />
                <div className="p-5 flex flex-col justify-between flex-grow">
                  <span className="text-xs text-white bg-[#e6c7b4] px-3 py-1 rounded-full inline-block w-max mb-2">
                    {offer.tag}
                  </span>
                  <h2 className="text-xl font-semibold text-[#e6c7b4] mb-2">{offer.title}</h2>
                  <p className="text-gray-700 mb-4">{offer.description}</p>
                  <p className="text-sm text-gray-500">{offer.validity}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <TextScrollBanner />
    </>
  );
};

export default Offers;
