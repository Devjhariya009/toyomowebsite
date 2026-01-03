import { FaInstagram } from 'react-icons/fa';

export default function InstagramGallery() {
  const images = [
    {
      src: '/Images/Shape_sorter_truck1.png',
      link: 'https://www.instagram.com/p/DMzzq1zPYjk/?img_index=1',
    },
    {
      src: '/Images/flock_men_stacker.png',
      link: 'https://www.instagram.com/p/DMzzNAEPZUt/',
    },
    {
      src: '/Images/Shapes2.png',
      link: 'https://www.instagram.com/p/DMzyr9js8mC/?img_index=1',
    },
    {
      src: '/Images/Pull_along.png',
      link: 'https://www.instagram.com/p/DMzz3EyvgOR/?img_index=1',
    },
    {
      src: '/Images/Vehicle3.png',
      link: 'https://www.instagram.com/p/DMzyNFpvPxl/?img_index=2',
    },
  ];

  return (
    <div className="bg-[#fdfaf3] py-10 sm:py-16">
      <div className="container mx-auto px-4 text-center">
        {/* Instagram handle */}
        <a
          href="https://www.instagram.com/tomoyokart/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#b6683b] font-medium mb-2 text-sm sm:text-base inline-block hover:underline"
        >
          @tomoyokart
        </a>

        {/* Heading */}
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-[#a1572f] mb-8 sm:mb-10">
          Tomoyokart in action
        </h2>

        {/* Image grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {images.map((item, index) => (
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              key={index}
              className="relative group overflow-hidden rounded-lg shadow-md bg-white"
            >
              <img
                src={item.src}
                alt={`Pic ${index + 1}`}
                className="w-full h-56 sm:h-60 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#af613640] opacity-0 group-hover:opacity-100 flex items-center justify-center transition duration-500">
                <FaInstagram className="text-[#af6136] text-4xl sm:text-5xl drop-shadow-md" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
