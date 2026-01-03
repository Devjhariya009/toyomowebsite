import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const messages = [
 {
  text: 'Eco-friendly wooden toys, made in India.',
  linkText: 'Explore',
  linkHref: '/products',
},
{
  text: 'Safe, durable & sustainable toys for all ages.',
  linkText: 'Browse',
  linkHref: '/products',
},

];

const RotatingBanner = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 4000); // change every 4 sec
    return () => clearInterval(interval);
  }, []);

  const { text, linkText, linkHref } = messages[index];

  return (
    <div className="bg-[#AF6136] text-white text-center py-2 h-12 text-sm font-medium flex items-center justify-center gap-2 px-4">
      <span>{text}</span>
      <Link to={linkHref} className="underline hover:text-yellow-200 transition">
        {linkText}
      </Link>
    </div>
  );
};

export default RotatingBanner;
