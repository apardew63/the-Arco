import React from "react";
import gallery1 from "../assets/gallery1.png";
import gallery2 from "../assets/gallery2.png";
import gallery3 from "../assets/gallery3.png";
import GradientButton from "./ui/GradientButton";
import { HiArrowRight } from "react-icons/hi";

const galleryData = [
  {
    img: gallery1,
    title: "Ecology",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    img: gallery2,
    title: "Technologies",
    desc: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
  {
    img: gallery3,
    title: "Location",
    desc: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
];

const Gallery = () => {
  return (
    <section id="gallery" className="py-20 px-4 fade-in-up">
      <div className="w-full mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        {galleryData.map((item, i) => (
          <div
            key={i}
            className="relative group overflow-hidden rounded-xl shadow-lg"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-full object-cover transition-all duration-500 group-hover:blur-sm group-hover:scale-105"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6 transition-all duration-500">
              <h3 className="text-[32px] sm:text-[48px] md:text-[64px] font-semibold mb-4 sm:mb-6 z-10 transition-all duration-500">
                {item.title}
              </h3>

              <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center">
                <p className="text-gray-200 text-xs sm:text-sm mb-4 sm:mb-6 max-w-md mx-auto">
                  {item.desc}
                </p>
                <div className="flex justify-center">
                  <GradientButton
                    text="Learn More"
                    icon={<HiArrowRight size={18} />}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
