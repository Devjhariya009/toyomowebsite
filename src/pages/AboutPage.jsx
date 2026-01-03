import React from 'react';
import { PiCertificateFill } from "react-icons/pi";
import { SiAmazongames } from "react-icons/si";
import { MdSmartToy } from "react-icons/md";
import ScrollingBanner from '../Home/ScrollingBanner';
import SectionHeading from "../components/SectionHeading";
import SideHeading from "../components/SideHeading";

export default function AboutPage() {
  return (
    <>

      <div className="bg-[#fdfaf3] pt-[140px] ">
        {/* Header Section */}
        <section className="bg-[#fde6d7] w-full text-center py-14">
          <SectionHeading title="Welcome to Tomoyokart" />
          <p className="max-w-4xl mx-auto text-black text-base md:text-lg leading-relaxed">
            Welcome to <strong>Tomoyokart</strong> — a proudly Indian brand dedicated to crafting premium-quality wooden toys for children. At Tomoyokart, we blend imagination, sustainability, and safety to create eco-friendly toys that spark creativity and support early childhood development.
          </p>
          <p className="max-w-4xl mx-auto text-black text-base md:text-lg leading-relaxed mt-4">
            Each toy is meticulously handmade using durable, sustainably sourced wood and finished with non-toxic, child-safe materials. Our thoughtfully designed collection encourages open-ended play, nurtures cognitive development, and promotes hands-on learning.
          </p>
          <p className="max-w-4xl mx-auto text-black text-base md:text-lg leading-relaxed mt-4">
            We proudly support local artisans and are committed to delivering toys that are not only safe and educational but also timeless in their appeal. Whether you're a parent, teacher, or gift-giver, Tomoyokart toys are perfect for inspiring creativity and bringing joy to growing minds.
          </p>
        </section>


        {/* Intro Split Section */}
        <section className="flex flex-col md:flex-row items-center justify-center px-6 py-16 gap-10 max-w-7xl mx-auto">
          {/* Logo / Image */}
          <div className="w-full md:w-[38%]">
            <img
              src="/Images/logo.png"
              alt="Eco-friendly handmade wooden toys for kids"
               loading="lazy"
              className="rounded-xl w-full h-auto object-contain max-h-[500px]"
            />
          </div>

          {/* Content */}
          <div className="w-full md:w-1/2 text-left flex flex-col justify-center h-full">
            <SideHeading title="Eco-Friendly Wooden Toys That Inspire Young Minds" />

            <p className="text-black text-base text-justify md:text-lg leading-relaxed">
              Tomoyokart is a proudly Indian brand committed to creating eco-friendly wooden toys that are safe, sustainable, and packed with imaginative potential. Each toy is carefully handcrafted using high-quality wood and finished with non-toxic materials, ensuring a safe play experience for children.
            </p>

            <p className="text-black text-base text-justify md:text-lg leading-relaxed mt-4">
              Our thoughtfully designed collection promotes early childhood development through open-ended play. From Montessori-inspired learning tools to classic favorites, our toys spark creativity and encourage hands-on discovery and growth.
            </p>

            <p className="text-black text-base text-justify md:text-lg leading-relaxed mt-4">
              Every Tomoyokart product meets BIS and international safety standards, making it a trusted choice for conscious parents and educators who value both quality and sustainability.
            </p>
          </div>
        </section>


        {/* Values Section */}
        <section id="values" className="bg-[#fffaf2]">
          <div className="bg-[#fde6d7] py-6 md:py-10 lg:py-16 px-3 md:px-6 text-center">
            <SectionHeading title="Why Families Choose Tomoyokart" />
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
              <div className="flex flex-col items-center px-4">
                <PiCertificateFill className="text-[#a1572f] text-5xl mb-4" />
                <h3 className="font-semibold text-lg mb-2">Certified Child-Safe</h3>
                <p className="text-sm text-black text-justify">
                  All our toys meet global safety standards — made without sharp edges, toxic paints, or harmful chemicals.
                </p>
              </div>

              <div className="flex flex-col items-center px-4">
                <SiAmazongames className="text-[#a1572f] text-5xl mb-4" />
                <h3 className="font-semibold text-lg mb-2">Play That Teaches</h3>
                <p className="text-sm text-black text-justify">
                  From puzzles to balance boards, our toys are built to boost motor skills, imagination, and independent thinking.
                </p>
              </div>

              <div className="flex flex-col items-center px-4">
                <MdSmartToy className="text-[#a1572f] text-5xl mb-4" />
                <h3 className="font-semibold text-lg mb-2">Sustainably Crafted</h3>
                <p className="text-sm text-black text-justify">
                  We use responsibly sourced wood and water-based finishes to make toys that are safe for children and kind to nature.
                </p>
              </div>
            </div>
          </div>


          {/* Safety Section */}
          <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10 px-6 py-20 max-w-7xl mx-auto">
            {/* Text Section */}
            <div className="w-full md:w-1/2">
              <SideHeading title="Play, Learn, Imagine — With Tomoyokart’s Sustainable Wooden Toy Collection" />
              <p className="text-black text-base md:text-lg leading-relaxed text-justify mt-4">
                Tomoyokart toys grow with your child — durable, timeless, and joyful. From toddlers to preschoolers, we craft toys for every stage of childhood. Tomoyokart encourages learning through exploration, not instructions. We offer toys for creativity, movement, roleplay, and everyday fun.
              </p>
              <p className="mt-4 text-black text-base md:text-lg text-justify">
                Tomoyokart stands for values like sustainability, learning, and joy. We create products that connect children with nature and imagination.
              </p>
            </div>

            {/* Image Section */}
            <div className="w-full md:w-[40%]">
              <img
                src="/Images/Pull_along.png"
                alt="Child playing with wooden toy"
                 loading="lazy"
                className="rounded-xl w-full h-auto max-h-[420px] object-contain"
              />
            </div>
          </div>


          {/* Second Story Section */}
          <section className="flex flex-col md:flex-row items-center justify-center px-3 md:px-6 py-8 md:py-12 lg:py-16 gap-8 max-w-7xl mx-auto">
            <div className="w-full md:w-[35%] h-[240px] sm:h-[300px] md:h-auto max-h-[400px]">
              <img
                src="/Images/Small_Vehicle1.png"
                alt="Wooden toys room"
                 loading="lazy"
                className="rounded-xl w-full h-full object-cover"
              />
            </div>

            <div className="w-full md:w-1/2 text-left mt-6 md:mt-0">
              <SideHeading title="Tomoyokart Designs Thoughtful Toys for Mindful, Creative Young Minds" />
              <p className="text-black text-base md:text-lg leading-relaxed text-justify mt-2">
                Tomoyokart is where wooden toys meet imagination and craftsmanship. We at Tomoyokart believe that childhood should be playful, creative, and natural. Every toy from Tomoyokart is designed to nurture learning through fun. Our toys are made from eco-friendly wood, safe for both kids and the environment.
              </p>
              <p className="text-black text-base md:text-lg leading-relaxed text-justify mt-4">
                Tomoyokart is committed to blending learning with fun and nature. We deliver toys that are timeless, educational, and environmentally responsible.
              </p>
            </div>
          </section>


          {/* Final Safety Repeat Section */}
          <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-8 px-4 md:px-6 mt-10 md:mt-20 py-12 md:py-20 max-w-7xl mx-auto">
            <div className="w-full md:w-1/2">
              <SideHeading title="Discover Tomoyokart: Wooden Toys for Imaginative, Safe Childhood Play" />
              <p className="text-black text-base md:text-lg leading-relaxed mt-4 md:mt-0">
                Our toys have no sharp edges and are completely free of harmful chemicals or synthetic materials.
                Tomoyokart inspires screen-free, imagination-driven play for infants, toddlers, and young kids.
              </p>
              <p className="mt-4 text-black text-base md:text-lg">
                All Tomoyokart toys are proudly made in India by skilled artisans.
                Our designs are inspired by nature and built to last across generations.
                We prioritize sustainable sourcing and ethical production at every step.
              </p>
            </div>

            <div className="w-full md:w-[40%]">
              <img
                src="/Images/staker.png"
                alt="Child playing with wooden toy"
                 loading="lazy"
                className="rounded-xl w-full h-[280px] sm:h-[320px] md:h-[360px] object-cover"
              />
            </div>
          </div>

        </section>
      </div>
      <ScrollingBanner />
    </>
  );
}
