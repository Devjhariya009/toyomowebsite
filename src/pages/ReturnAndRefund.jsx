import React from 'react';
import TextScrollBanner from '../Home/TextScrollBanner';

const ReturnAndRefund = () => {
  return (
    <>
      <div className="bg-[#fdf2e9] text-[#333] min-h-screen px-6 py-10 md:px-20 md:py-16">
        <div className="max-w-4xl mx-auto pt-30">
          <h1 className="text-3xl md:text-4xl font-bold text-[#a1572f] mb-8 text-center">
            Return & Refund Policy
          </h1>

          <p className="mb-10 text-base text-gray-700 text-center">
            Effective Date: July 27, 2025
          </p>

          {sections.map((sec, idx) => (
            <Section key={idx} title={sec.title} content={sec.content} />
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
    title: '1. Overview',
    content: (
      <p>
        We want you to be completely satisfied with your purchase from TomoyoKart. If you receive a defective or damaged item, we are here to help.
      </p>
    ),
  },
  {
    title: '2. Eligibility for Return',
    content: (
      <ul className="list-disc pl-6 space-y-1">
        <li>Returns must be requested within 3 days of delivery.</li>
        <li>Products must be unused and returned in their original packaging.</li>
        <li>Proof of purchase must be provided.</li>
        <li>Custom or personalized items are non-returnable.</li>
      </ul>
    ),
  },
  {
    title: '3. Return Process',
    content: (
      <ul className="list-disc pl-6 space-y-1">
        <li>Contact our support team via email or phone (details below).</li>
        <li>Once approved, you will receive return shipping instructions.</li>
        <li>The customer is responsible for return shipping unless the item is defective or incorrect.</li>
      </ul>
    ),
  },
  {
    title: '4. Refunds',
    content: (
      <ul className="list-disc pl-6 space-y-1">
        <li>Once we receive and inspect the item, we will notify you of the refund approval or rejection.</li>
        <li>If approved, the refund will be processed to your original payment method within 7 business days.</li>
      </ul>
    ),
  },
  {
    title: '5. Exchanges',
    content: (
      <p>
        We currently do not offer product exchanges. You may return the product (if eligible) and place a new order separately.
      </p>
    ),
  },
  {
    title: '6. Contact Us',
    content: (
      <>
        <p className="mb-2">If you have any questions about our return and refund policy, please reach out to us:</p>
        <p>Email: <a className="text-blue-600 underline" href="mailto:info@tomoyokart.com">info@tomoyokart.com</a></p>
        <p>Phone: <a href="tel:+919689882035" className="text-gray-700 hover:underline">+91 96898 82035</a></p>
      </>
    ),
  },
];

export default ReturnAndRefund;
