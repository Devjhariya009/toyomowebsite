import React from 'react';
import TextScrollBanner from '../Home/TextScrollBanner';

const PrivacyPolicy = () => {
  return (
    <>
      <div className="bg-[#fdf2e9] text-[#333] min-h-screen px-6 py-10 md:px-20 md:py-16">
        <div className="max-w-4xl mx-auto pt-30">
          {/* Main Heading */}
          <h1 className="text-2xl md:text-3xl font-bold text-[#a1572f] mb-6 text-center">
            Privacy Policy
          </h1>

          <p className="mb-10 text-base text-gray-700 text-center">
            Learn how TomoyoKart collects, uses, and protects your personal data when you visit or make a purchase from our site.
          </p>

          {/* Sections */}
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

// ✅ Updated Policy Sections
const sections = [
  {
    title: '1. Introduction',
    content: (
      <p>
        TomoyoKart is committed to protecting your personal data. This Privacy Policy outlines how we collect, use, and safeguard your information when you visit our website or make a purchase.
      </p>
    ),
  },
  {
    title: '2. Information We Collect',
    content: (
      <ul className="list-disc pl-6 space-y-1">
        <li><strong>Personal Information:</strong> Name, address, email, phone number</li>
        <li><strong>Payment Details:</strong> Processed securely via third-party gateways</li>
        <li><strong>Browsing & Device Data:</strong> Collected via cookies and analytics tools</li>
      </ul>
    ),
  },
  {
    title: '3. How We Use Your Information',
    content: (
      <ul className="list-disc pl-6 space-y-1">
        <li>To process and fulfill orders</li>
        <li>To communicate updates, promotions, or support-related messages</li>
        <li>To improve website functionality and customer experience</li>
      </ul>
    ),
  },
  {
    title: '4. Information Sharing',
    content: (
      <ul className="list-disc pl-6 space-y-1">
        <li>We do not sell or rent your personal information.</li>
        <li>We may share data with trusted third-party service providers solely for order fulfillment and website functionality.</li>
        <li>We may disclose information if required by law or to protect our legal rights.</li>
      </ul>
    ),
  },
  {
    title: '5. Data Security',
    content: (
      <p>
        We implement industry-standard security measures to protect your data. However, no method of transmission over the internet is 100% secure.
      </p>
    ),
  },
  {
    title: '6. Your Rights',
    content: (
      <ul className="list-disc pl-6 space-y-1">
        <li>Access, correct, or delete your personal information by contacting us.</li>
        <li>Opt out of marketing emails by clicking the unsubscribe link.</li>
      </ul>
    ),
  },
  {
    title: '7. Cookies',
    content: (
      <p>
        Our website uses cookies to enhance user experience. By using our site, you consent to our use of cookies as outlined in this policy.
      </p>
    ),
  },
  {
    title: '8. Changes to This Policy',
    content: (
      <p>
        We reserve the right to update this Privacy Policy at any time. Updates will be posted on this page with the revised effective date.
      </p>
    ),
  },
  {
    title: '9. Contact Us',
    content: (
      <>
        <p>If you have any questions regarding this Privacy Policy, feel free to contact us:</p>
        <p>Email: <a href="mailto:info@tomoyokart.com" className="text-blue-600 underline">info@tomoyokart.com</a></p>
        <p>
          Phone: <a href="tel:9689882035" className="text-gray-700 hover:underline">96898 82035</a>
        </p>
      </>
    ),
  },
];

export default PrivacyPolicy;
