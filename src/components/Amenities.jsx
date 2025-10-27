import React from "react";
import image1 from "../assets/main.png";
import peak1 from "../assets/peek1.png";
import peekbg from "../assets/peekbg.png";

const Amenities = () => {
  return (
    <section className="text-white px-4 sm:px-6 md:px-16 py-20 sm:py-50 fade-in-up">
      <div className="w-full mx-auto flex flex-col md:flex-row items-center gap-8 sm:gap-12 relative">
        <div className="md:w-1/2 space-y-4 sm:space-y-6 text-center md:text-left">
          <div className="mb-10 sm:mb-100 animate__animated animate__fadeInLeft">
            <h2 className="text-[36px] sm:text-[48px] md:text-[60px] lg:text-[72px] libre-caslon-display-regular font-semibold mb-4 bg-gradient-to-r from-[#996B55] via-[#E5AB8E] to-[#996B55] bg-clip-text text-transparent">
              Investing in excellence
            </h2>

            <p className="text-[18px] sm:text-[20px] md:text-[24px] text-[#f8f5f0] leading-relaxed">
              The palm offers value that will not expire - in terms of location,
              design, and future potential.
            </p>
          </div>
          <div
            className="animate__animated animate__fadeInRight
    absolute bottom-[-100px] right-[600px] 
    w-[180px] sm:w-[300px] md:w-[420px] lg:w-[550px] 
    p-2 sm:p-3 rounded-xl
    bg-center bg-no-repeat
  "
            style={{
              backgroundImage: `url(${peekbg})`,
            }}
          >
            <div className="relative z-20 flex justify-start right-0">
              <img
                src={peak1}
                alt="Peek"
                className="w-[140px] sm:w-[250px] md:w-[350px] lg:w-[500px] 
                 relative z-20"
              />
            </div>
          </div>
        </div>

        <div className="md:w-1/2 relative flex justify-center">
          <div className="relative w-full">
            <img src={image1} alt="Main" className="w-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Amenities;
