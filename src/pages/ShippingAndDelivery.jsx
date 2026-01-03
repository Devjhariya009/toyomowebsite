import React from 'react';
import TextScrollBanner from '../Home/TextScrollBanner';

const ShippingAndDelivery = () => {
  return (
    <>
      <div className="bg-[#fdf2e9] text-[#333] min-h-screen  px-6 py-10 md:px-20 md:py-16">
        <div className="max-w-4xl mx-auto pt-30">
          <h1 className="text-3xl md:text-4xl font-bold text-[#a1572f] mb-8 text-center">
            Shipping & Delivery Policy
          </h1>

          <p className="mb-10 text-base text-gray-700 text-center">
            This policy outlines our shipping process, timelines, and related details to ensure a smooth experience.
          </p>

          {sections.map((sec, index) => (
            <Section key={index} title={sec.title} content={sec.content} />
          ))}

          
        </div>
      </div>

      <TextScrollBanner />
    </>
  );
};

const Section = ({ title, content }) => (
  <div className="border-t border-gray-200 pt-6 mb-6">
    <h2 className="text-lg md:text-xl font-semibold text-[#a1572f] mb-3">{title}</h2>
    <div className="text-sm leading-7 text-gray-800 space-y-3">{content}</div>
  </div>
);

const sections = [
  {
    title: '1. Delivery Coverage',
    content: (
      <p>
        We currently ship across all major cities and towns in India. If your delivery location is not serviceable, our team will contact you promptly.
      </p>
    ),
  },
  {
    title: '2. Processing Time',
    content: (
      <ul className="list-disc pl-6 space-y-1">
        <li>Orders are processed within 5 business days after payment confirmation.</li>
        <li>Custom orders may require additional time as specified on the product page.</li>
      </ul>
    ),
  },
  {
    title: '3. Delivery Time & Charges',
    content: (
      <ul className="list-disc pl-6 space-y-1">
        <li>Standard delivery takes 4–8 business days depending on your location.</li>
        <li>Shipping charges (if applicable) will be displayed at checkout.</li>
      </ul>
    ),
  },
  {
    title: '4. Tracking Information',
    content: (
      <p>
        Once your order is shipped, you will receive an email or SMS with tracking details to monitor the delivery status.
      </p>
    ),
  },
  {
    title: '5. Delays',
    content: (
      <p>
        TomoyoKart is not responsible for delivery delays caused by courier partners, weather disruptions, natural calamities, or other unforeseen circumstances.
      </p>
    ),
  },
  {
    title: '6. Contact Us',
    content: (
      <>
        <p>If you have any questions regarding shipping or delivery, please contact us:</p>
        <p>Email: <a className="text-blue-600 underline" href="mailto:info@tomoyokart.com">info@tomoyokart.com</a></p>
        <p>Phone: <a href="tel:+919689882035" className="text-gray-700 hover:underline">+91 96898 82035</a></p>
      </>
    ),
  },
];

export default ShippingAndDelivery;
