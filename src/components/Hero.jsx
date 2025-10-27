import React from "react";
import heroImage from "../assets/hero.png";
import GradientButton from "./ui/GradientButton";
import { HiArrowRight } from "react-icons/hi";
import CopperButton from "./ui/CopperButton";

const Hero = () => {
  return (
    <section
      className="relative h-[100vh] flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative text-center z-10 px-4 max-w-4xl mx-auto">
        <h1 className="text-[40px] sm:text-[60px] md:text-6xl lg:text-[80px] font-medium text-white libre-caslon-display-regular mb-8 animate__animated animate__fadeInUp">
          Driver Revenue Digital <br /> Marketing Agency That
        </h1>

        <div className="flex justify-center items-center gap-4 sm:gap-6 flex-wrap fade-in-delay-1">
          <GradientButton icon={<HiArrowRight size={18} />} />
          <CopperButton icon={<HiArrowRight size={18} />} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
