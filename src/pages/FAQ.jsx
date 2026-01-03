import React, { useState } from 'react';
import TextScrollBanner from '../Home/TextScrollBanner';

const Faqs = () => {
  const faqData = [
    {
      question: 'What is special about TomoyoKart toys?',
      answer:
        'TomoyoKart is a wooden toy brand that designs and sells handcrafted, eco-friendly toys inspired by nature and made for joy. We focus on quality, safety, and sustainable play.',
    },
    {
      question: 'Are the toys safe for children?',
      answer:
        'Yes. All our toys are made from child-safe wood like neem, ivory or rubberwood and are finished with non-toxic, lead-free paints that meet child safety standards.',
    },
    {
      question: 'What age group are the toys suitable for?',
      answer:
        'Our toys are primarily designed for children aged 0 to 6 years. Each product includes specific age recommendations.',
    },
    {
      question: 'Do you offer customization?',
      answer:
        'Yes, we offer name engraving and custom gift packaging on select products. Please check the product page or contact us for more details.',
    },
    {
      question: 'How do I place an order?',
      answer:
        'You can browse our catalog and add products to your cart. Once you\'re ready, proceed to checkout and follow the instructions to complete your order securely.',
    },
    {
      question: 'What payment methods do you accept?',
      answer:
        'We accept all major debit/credit cards, UPI, net banking, and wallet payments through our secure payment gateway.',
    },
    {
      question: 'Do you ship across India?',
      answer:
        'Yes, we ship to all major cities and towns across India. Delivery timelines vary based on location and will be provided at checkout.',
    },
    {
      question: 'Can I track my order?',
      answer:
        'Yes. Once your order is shipped, you will receive a tracking number via email or SMS.',
    },
    {
      question: 'What if I receive a damaged product?',
      answer:
        'In the rare event that your product is damaged in transit, please contact us within 3 days of delivery with the opening video of the product. We will arrange for a replacement or refund as per our Return Policy.',
    },
    {
      question: 'How can I contact customer support?',
      answer: (
        <span>
          You can reach us at:<br />
          Email: <a href="mailto:info@tomoyokart.com" className="text-blue-600 underline">info@tomoyokart.com</a><br />
          Phone: <a href="tel:+919689882035" className="text-gray-700 underline">+91 96898 82035</a>
        </span>
      ),
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <>
      <div className="bg-[#fdf2e9] text-[#333] min-h-screen p-6 md:p-16">
        <div className="max-w-5xl mx-auto pt-30">
          <h1 className="text-3xl md:text-4xl font-bold text-center text-[#a1572f] mb-10">
            Frequently Asked Questions
          </h1>

          {faqData.map((item, index) => (
            <Accordion
              key={index}
              index={index}
              isOpen={openIndex === index}
              question={item.question}
              answer={item.answer}
              onToggle={handleToggle}
            />
          ))}
        </div>
      </div>

      <TextScrollBanner />
    </>
  );
};

const Accordion = ({ index, isOpen, question, answer, onToggle }) => {
  return (
    <div
      className="mb-4 border-b pb-3 cursor-pointer"
      onClick={() => onToggle(index)}
    >
      <div className="flex justify-between items-center">
        <h2 className="text-lg md:text-xl font-semibold text-[#a1572f]">
          {question}
        </h2>
        <span className="text-xl text-[#a1572f]">{isOpen ? '−' : '+'}</span>
      </div>
      {isOpen && <div className="mt-2 text-base leading-7 text-gray-800">{answer}</div>}
    </div>
  );
};

export default Faqs;
