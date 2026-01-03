import React from 'react';
import RotatingBanner from '../Home/RotatingBanner';
import MegaMenu from '../components/Header';
import TextScrollBanner from '../Home/TextScrollBanner';
import Footer from '../components/Footer';

const Partners = () => {
  return (
    <>
      <RotatingBanner />
      <MegaMenu />

      {/* Hero */}
      <section className="bg-[#fdf2e9] text-[#333] py-20 px-6 md:px-20 text-center">
        <h1 className="text-5xl font-bold text-[#e6c7b4] mb-4">Partner with Tomoyokart</h1>
        <p className="text-lg max-w-2xl mx-auto">
          Join hands with us to promote sustainable, safe, and inspiring toys. Whether you're a store, school, or creator, we welcome meaningful collaborations.
        </p>
      </section>

      {/* Partnership Types */}
      <section className="bg-white py-20 px-6 md:px-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-[#e6c7b4] text-center mb-10">Ways You Can Partner</h2>
          <div className="grid md:grid-cols-3 gap-10 text-left">
            <PartnerCard
              title="Retail & Reseller"
              desc="Stock Tomoyokart products in your stores or websites and offer your customers thoughtful alternatives."
            />
            <PartnerCard
              title="Schools & Montessori"
              desc="Equip your classrooms and learning spaces with toys rooted in real, hands-on education principles."
            />
            <PartnerCard
              title="Affiliate Creators"
              desc="Work with us as a content creator or educator and earn through our affiliate and referral programs."
            />
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-[#fff7f0] py-20 px-6 md:px-20 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="text-3xl font-bold text-[#e6c7b4] mb-4">Let’s Build Together</h2>
          <p className="text-lg mb-6">
            If you share our values of simplicity, sustainability, and child-led play — we want to hear from you.
          </p>
          <a
            href="mailto:partners@tomoyokart.com"
            className="bg-[#e6c7b4] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#d4ae99] transition"
          >
            Contact Us
          </a>
        </div>
      </section>

      {/* Testimonial Block */}
      <section className="bg-white py-20 px-6 md:px-20">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[#e6c7b4] mb-10">Partner Voices</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Testimonial
              quote="Tomoyokart's wooden toys are a hit in our store. Parents love the craftsmanship and safety."
              name="Arti Mehra, Retail Partner - Mumbai"
            />
            <Testimonial
              quote="We use Tomoyokart toys in our Montessori center. Kids engage deeply without any batteries or noise!"
              name="Ms. Radhika, Early Educator - Bengaluru"
            />
          </div>
        </div>
      </section>

      <TextScrollBanner />
      <Footer />
    </>
  );
};

const PartnerCard = ({ title, desc }) => (
  <div className="bg-[#fdf2e9] rounded-xl p-6 shadow-md hover:shadow-lg transition">
    <h3 className="text-xl font-semibold text-[#e6c7b4] mb-2">{title}</h3>
    <p className="text-gray-700">{desc}</p>
  </div>
);

const Testimonial = ({ quote, name }) => (
  <div className="bg-[#fff7f0] p-6 rounded-xl shadow-sm">
    <p className="italic text-gray-700 mb-3">“{quote}”</p>
    <p className="text-sm font-semibold text-[#e6c7b4]">{name}</p>
  </div>
);

export default Partners;
