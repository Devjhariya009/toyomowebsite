import React from 'react';
import TextScrollBanner from '../Home/TextScrollBanner';

const TermsAndConditions = () => {
  return (
    <>
      <div className="bg-[#fdf2e9] text-[#333] min-h-screen px-6 py-10 md:px-20 md:py-16">
        <div className="max-w-5xl mx-auto pt-30">
          <h1 className="text-3xl md:text-4xl font-bold text-[#a1572f] mb-8 text-center">
            Terms and Conditions
          </h1>

          <p className="text-base text-gray-700 mb-10 text-center">
            Please read these terms carefully before using our site or purchasing products from TomoyoKart.
          </p>

          {sections.map((section, idx) => (
            <Section key={idx} title={section.title}>
              {section.content}
            </Section>
          ))}

         
        </div>
      </div>

      <TextScrollBanner />
    </>
  );
};

const Section = ({ title, children }) => (
  <div className="border-t border-gray-200 pt-6 mb-6">
    <h2 className="text-lg md:text-xl font-semibold text-[#a1572f] mb-3">{title}</h2>
    <div className="text-sm leading-7 text-gray-800 space-y-2">{children}</div>
  </div>
);

const sections = [
  {
    title: '1. Company Overview',
    content: (
      <p>
        TomoyoKart is engaged in the design, manufacture, and sale of handcrafted wooden toys. All products are made with an emphasis on safety, sustainability, and child-friendly aesthetics.
      </p>
    ),
  },
  {
    title: '2. Eligibility',
    content: (
      <p>
        Use of this website is limited to individuals who are at least 18 years of age and who can legally enter into binding contracts under applicable law. By using the website, you represent and warrant that you meet these requirements.
      </p>
    ),
  },
  {
    title: '3. Product Information and Pricing',
    content: (
      <ul className="list-disc pl-6 space-y-1">
        <li>All products listed on the website are subject to availability.</li>
        <li>We strive for accuracy but do not guarantee error-free product descriptions or images.</li>
        <li>We reserve the right to modify pricing, discontinue products, or update information without prior notice.</li>
      </ul>
    ),
  },
  {
    title: '4. Orders and Payments',
    content: (
      <ul className="list-disc pl-6 space-y-1">
        <li>All orders are subject to acceptance and product availability.</li>
        <li>We may refuse, limit, or cancel any order at our discretion.</li>
        <li>Payments must be made via supported gateways. Transactions are processed securely.</li>
        <li>In case of pricing or technical errors, TomoyoKart reserves the right to cancel and refund the order.</li>
      </ul>
    ),
  },
  {
    title: '5. Shipping and Delivery',
    content: (
      <ul className="list-disc pl-6 space-y-1">
        <li>Delivery timelines are estimated and not guaranteed.</li>
        <li>Delays due to third-party couriers or natural events are not our responsibility.</li>
        <li>Title and risk of loss pass to the customer upon delivery.</li>
      </ul>
    ),
  },
  {
    title: '6. Returns and Refunds',
    content: (
      <ul className="list-disc pl-6 space-y-1">
        <li>Returns are accepted only for defective or damaged items within 7 days of delivery.</li>
        <li>Products must be unused, in original packaging, and accompanied by proof of purchase.</li>
        <li>We reserve the right to inspect and reject returned items if they don't meet return criteria.</li>
        <li>Refunds (if approved) will be processed within 7 business days.</li>
        <li>Custom-made or personalized items are non-returnable and non-refundable.</li>
      </ul>
    ),
  },
  {
    title: '7. Intellectual Property',
    content: (
      <p>
        All content on this website, including text, graphics, logos, and product images, are the intellectual property of TomoyoKart. Unauthorized use, reproduction, or distribution is strictly prohibited.
      </p>
    ),
  },
  {
    title: '8. Privacy and Data Protection',
    content: (
      <p>
        We collect and process personal information in accordance with our Privacy Policy. By using our website, you consent to this processing.
      </p>
    ),
  },
  {
    title: '9. Limitation of Liability',
    content: (
      <p>
        To the extent permitted by law, TomoyoKart is not liable for indirect, incidental, or consequential damages, including loss of profits or data, arising from use of our site or products.
      </p>
    ),
  },
  {
    title: '10. Indemnification',
    content: (
      <p>
        You agree to indemnify and hold harmless TomoyoKart and its affiliates against any claims or liabilities arising from your violation of these terms or misuse of the website.
      </p>
    ),
  },
  {
    title: '11. Governing Law and Jurisdiction',
    content: (
      <p>
        These terms are governed by the laws of India. Any disputes will be subject to the jurisdiction of the courts in Delhi.
      </p>
    ),
  },
  {
    title: '12. Amendments',
    content: (
      <p>
        We reserve the right to revise these Terms at any time without notice. Continued use of the site means you accept the changes.
      </p>
    ),
  },
  {
    title: '13. Contact Information',
    content: (
      <>
        <p>For any questions, reach us at:</p>
        <p>Email: <a href="mailto:support@tomoyokart.com" className="text-blue-600 underline">support@tomoyokart.com</a></p>
        <p>Phone: <a href="tel:+919689882035" className="text-gray-700 hover:underline">+91 96898 82035</a></p>
      </>
    ),
  },
];

export default TermsAndConditions;
