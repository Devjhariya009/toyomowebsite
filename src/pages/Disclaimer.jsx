import React from 'react';
import TextScrollBanner from '../Home/TextScrollBanner';

const Disclaimer = () => {
  return (
    <>
      <div className="bg-[#fdf2e9] text-[#333] min-h-screen px-6 py-10 md:px-20 md:py-16">
        <div className="max-w-4xl mx-auto pt-30">
          <h1 className="text-3xl md:text-4xl font-bold text-[#a1572f] mb-8 text-center">
            Disclaimer
          </h1>

          <p className="mb-10 text-base text-gray-700 text-center">
            Please read this disclaimer carefully before using our website or purchasing our products.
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
    title: '1. General Disclaimer',
    content: (
      <p>
        All information provided on this website is for general informational purposes only. While we strive to keep content accurate and updated, TomoyoKart makes no guarantees of any kind regarding completeness, reliability, or accuracy.
      </p>
    ),
  },
  {
    title: '2. Product Use',
    content: (
      <p>
        Toys should be used under adult supervision. TomoyoKart is not liable for any misuse of its products or failure to follow safety guidelines provided.
      </p>
    ),
  },
  {
    title: '3. Liability',
    content: (
      <p>
        To the fullest extent permitted by law, TomoyoKart disclaims all liability for any direct, indirect, incidental, or consequential damages arising from the use of our website or products.
      </p>
    ),
  },
  {
    title: '4. External Links',
    content: (
      <p>
        Our website may contain links to third-party sites. TomoyoKart is not responsible for the content or practices of any linked websites.
      </p>
    ),
  },
];

export default Disclaimer;
