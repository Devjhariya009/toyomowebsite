import React, { useEffect, useState } from "react";
import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";
import { getRequest } from "../apis/ApiInstence";

// ✅ Get image base URL like in HeroSlider
const IMAGE_BASE_URL = import.meta.env.VITE_IMAGE_BASE_URL;

const Gallery = () => {
  const [galleryImages, setGalleryImages] = useState([]);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const response = await getRequest("galleries");
        if (response.status === 200 && Array.isArray(response.data)) {
          setGalleryImages(response.data);
        }
      } catch (error) {
        console.error("Error fetching gallery:", error);
      }
    };

    fetchGallery();
  }, []);

  return (
    <div className="py-10 px-4 bg-gray-100">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Image Gallery
        </h2>

        <PhotoProvider>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {galleryImages.map((img, index) => {
              const imagePath = `${IMAGE_BASE_URL}/${img.image}`;
              return (
                <PhotoView key={index} src={imagePath}>
                  <img
                    src={imagePath}
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-64 object-cover rounded-lg shadow-md hover:scale-105 transition-transform duration-300 cursor-pointer"
                    onError={(e) => {
                      e.target.src = "/Images/default.jpg"; // fallback image
                    }}
                  />
                </PhotoView>
              );
            })}
          </div>
        </PhotoProvider>
      </div>
    </div>
  );
};

export default Gallery;
