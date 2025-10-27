import React, { useState } from "react";
import image1 from "../assets/projectimage.png";
import user from "../assets/user.png";

const slides = [
  {
    title: "Jessica Ondrejka",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    image: image1,
    userImage: user,
  },
  {
    title: "Robert Langdon",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
    image: image1,
    userImage: user,
  },
  {
    title: "Alice Moreau",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image: image1,
    userImage: user,
  },
];

const Project = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () =>
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  const nextSlide = () =>
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

  const currentSlide = slides[currentIndex];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 relative fade-in-up">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 sm:gap-12">
        <div className="flex flex-col justify-center gap-4 sm:gap-6 w-full md:w-1/2 text-white z-10">
          <div className="bg-[#071224]/70 w-full max-w-[700px] h-auto min-h-[300px] sm:h-[381px] backdrop-blur-md p-4 border-l-4 border-[#E4AA8D]">
            <p className="text-[18px] sm:text-[22px] md:text-[26px] leading-relaxed text-white">
              {currentSlide.description}
            </p>

            <div className="flex items-center gap-3 sm:gap-4 mt-6 sm:mt-8">
              <img
                src={currentSlide.userImage}
                alt={currentSlide.title}
                className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded-full border border-[#996B55]"
              />
              <div className="text-left">
                <h2 className="text-[18px] sm:text-[24px] font-semibold text-[#E5AB8E]">
                  {currentSlide.title}
                </h2>
                <p className="text-[14px] sm:text-[16px] text-white">
                  Product Manager at BrightApp
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 justify-center">
            <button
              onClick={prevSlide}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#996B55] text-white flex items-center justify-center hover:bg-[#E5AB8E] transition text-sm sm:text-base"
            >
              ←
            </button>
            <div className="flex gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`w-3 h-3 rounded-full transition ${
                    currentIndex === i ? "bg-[#996B55]" : "bg-gray-500"
                  }`}
                ></button>
              ))}
            </div>
            <button
              onClick={nextSlide}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#996B55] text-white flex items-center justify-center hover:bg-[#E5AB8E] transition text-sm sm:text-base"
            >
              →
            </button>
          </div>
        </div>

        {/* Image */}
        <div className="w-full md:w-1/2 flex justify-end relative z-0">
          <img
            src={currentSlide.image}
            alt={currentSlide.title}
            className="w-full max-w-[600px] sm:max-w-[900px] h-auto rounded-lg object-cover transition-all duration-500"
          />
        </div>
      </div>
    </section>
  );
};

export default Project;