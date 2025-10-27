import React from "react";
import icon1 from "../assets/icon/Vector.png";

const Location = () => {
  return (
    <section className="text-white px-4 md:px-8 lg:px-16 py-20 flex flex-col items-center text-center fade-in-up">

      <div
        className="relative w-full max-w-7xl py-12 px-6 md:px-12 text-[#0f1b30] shadow-lg z-10 overflow-hidden rounded-md text-center animate__animated animate__fadeInUp"
        style={{
          backgroundImage: `linear-gradient(to right, #996B55 18%, #E5AB8E 41%, #E5AB8E 60%, #996B55 84%)`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <h2 className="text-xl sm:text-2xl md:text-3xl font-light mb-6 z-10 relative">
          Are you interested in our project?
        </h2>
        <button className="bg-[#0f1b30] text-white px-4 sm:px-6 py-2 rounded-full border border-white hover:bg-white hover:text-[#0f1b30] transition text-xs sm:text-sm z-10 relative">
          Contact us →
        </button>
      </div>

      <div className="mt-16 sm:mt-28 w-full max-w-7xl flex flex-col gap-6 sm:gap-8">
        <div className="group flex flex-col md:flex-row items-center md:items-start justify-between animate__animated animate__fadeInUp bg-[#3c3a3e] text-white px-4 sm:px-6 py-6 sm:py-8 md:px-10 md:py-10 shadow-lg rounded-md text-center md:text-left transition duration-500 hover:bg-gradient-to-r hover:from-[#996B55] hover:via-[#E5AB8E] hover:to-[#996B55] hover:text-[#0f1b30]">
          <div className="flex-shrink-0 w-16 h-16 flex items-center justify-center mb-4 md:mb-0 md:mr-6">
            <img src={icon1} alt="" className="w-full h-full object-contain" />
          </div>
          <div className="flex flex-col md:flex-row md:justify-between md:items-center w-full gap-4 md:gap-0">
            <h3 className="text-[24px] sm:text-[32px] md:text-[42px] lg:text-[62px] libre-caslon-display-regular whitespace-nowrap">
              In New Town
            </h3>
            <p className="text-xs sm:text-sm max-w-lg mx-auto md:mx-0">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
        </div>

        <div className="group flex flex-col md:flex-row items-center animate__animated animate__fadeInUp md:items-start justify-between bg-gradient-to-r from-[#996B55] via-[#E5AB8E] to-[#996B55] text-[#0f1b30] px-4 sm:px-6 py-6 sm:py-8 md:px-10 md:py-10 shadow-lg rounded-md text-center md:text-left transition duration-500 hover:bg-[#3c3a3e] hover:text-white">
          <div className="flex-shrink-0 w-16 h-16 flex items-center justify-center mb-4 md:mb-0 md:mr-6">
            <img src={icon1} alt="" className="w-full h-full object-contain" />
          </div>
          <div className="flex flex-col md:flex-row md:justify-between md:items-center w-full gap-2 sm:gap-4 md:gap-0">
            <h3 className="text-[24px] sm:text-[32px] md:text-[42px] lg:text-[62px] libre-caslon-display-regular whitespace-nowrap">
              Smart living
            </h3>
            <p className="text-xs sm:text-sm max-w-lg mx-auto md:mx-0">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam.
            </p>
          </div>
        </div>
        <div className="group flex flex-col md:flex-row items-center animate__animated animate__fadeInUp md:items-start justify-between bg-gradient-to-r from-[#996B55] via-[#E5AB8E] to-[#996B55] text-[#0f1b30] px-6 py-8 md:px-10 md:py-10 shadow-lg rounded-md text-center md:text-left transition duration-500 hover:bg-[#3c3a3e] hover:text-white">
          <div className="flex-shrink-0 w-16 h-16 flex items-center justify-center mb-4 md:mb-0 md:mr-6">
            <img src={icon1} alt="" className="w-full h-full object-contain" />
          </div>
          <div className="flex flex-col md:flex-row md:justify-between md:items-center w-full gap-4 md:gap-0">
            <h3 className="text-[32px] md:text-[42px] lg:text-[62px] libre-caslon-display-regular whitespace-nowrap">
              Smart living
            </h3>
            <p className="text-sm max-w-lg mx-auto md:mx-0">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
