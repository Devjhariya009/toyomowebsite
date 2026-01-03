import React from 'react';
import RotatingBanner from '../Home/RotatingBanner';
import MegaMenu from '../components/Header';
import TextScrollBanner from '../Home/TextScrollBanner';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const blogPosts = [
  {
    id: 1,
    title: "Why Wooden Toys Are Better for Your Kids",
    excerpt: "Discover the benefits of wooden toys and how they support eco-friendly, creative play for your child’s development.",
    date: "June 25, 2025",
    link: "/blog/wooden-toys-benefits",
    image: "/images/blog/wooden-toys.jpg",
  },
  {
    id: 2,
    title: "Minimalist Toy Design: Less is More",
    excerpt: "Explore how minimalist design in toys encourages focus, imagination, and calm playtime environments.",
    date: "May 18, 2025",
    link: "/blog/minimalist-toy-design",
    image: "/images/blog/minimalist-toys.jpg",
  },
  {
    id: 3,
    title: "Montessori Play at Home",
    excerpt: "Learn how to introduce Montessori principles through everyday toys and play areas in your home.",
    date: "April 10, 2025",
    link: "/blog/montessori-play-home",
    image: "/images/blog/montessori-play.jpg",
  },
];

const Blog = () => {
  return (
    <>
      <RotatingBanner />
      <MegaMenu />
      <div className="bg-[#fdf2e9] text-[#333] p-6 md:p-16 min-h-screen">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-[#e6c7b4] mb-10">
            Our Blog
          </h1>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <div key={post.id} className="bg-white rounded-2xl shadow-md overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
                <div className="p-5">
                  <p className="text-sm text-gray-500 mb-2">{post.date}</p>
                  <h2 className="text-xl font-semibold text-[#e6c7b4] mb-2">{post.title}</h2>
                  <p className="text-gray-700 mb-4">{post.excerpt}</p>
                  <Link to={post.link} className="text-blue-600 underline text-sm">
                    Read More →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <TextScrollBanner />
      <Footer />
    </>
  );
};

export default Blog;
