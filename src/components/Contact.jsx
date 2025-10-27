import React from "react";
import palm from "../assets/palm.png";
import icon1 from "../assets/icon/1.png";
import CopperButton from "./ui/CopperButton";
import { HiArrowRight } from "react-icons/hi";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-10 max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center text-white text-center space-y-6 sm:space-y-10 fade-in-up"
    >
      <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-semibold bg-gradient-to-r from-[#996B55] via-[#E5AB8E] to-[#996B55] bg-clip-text text-transparent leading-tight libre-caslon-display-regular">
        Are you interested in our project<br></br>and do you have questions?
      </h1>

      <h2 className="text-[32px] sm:text-[40px] md:text-[48px] lg:text-[64px] text-[#fff] font-normal">
        Contact Us
      </h2>

      <div className="flex justify-center">
        <img
          src={palm}
          alt="Palm"
          className="max-w-[200px] sm:max-w-xs md:max-w-sm opacity-80"
        />
      </div>

      <div className="space-y-2 text-base sm:text-lg">
        <div className="flex justify-center items-center gap-2 sm:gap-3">
          <img src={icon1} alt="Phone Icon" className="w-5 h-5 sm:w-6 sm:h-6" />
          <span>+123 123 123 123</span>
        </div>
        <div>
          <span className="text-[#fff]">Arc123@gmail.com</span>
        </div>
      </div>

      <h2 className="text-[32px] sm:text-[40px] md:text-[48px] lg:text-[64px] text-[#fff] font-normal">
        Or write to us
      </h2>
      <form className="space-y-4 sm:space-y-6 w-full max-w-3xl">
        <div className="grid grid-cols-1 gap-4 sm:gap-6">
          <input
            type="text"
            placeholder="Full Name"
            className="p-3 rounded-[12px] border-1 border-[#FFFFFF]/15 bg-[#12203C] w-full focus:outline-none placeholder:text-white/60 text-[16px] sm:text-[18px]"
          />
          <input
            type="email"
            placeholder="Email"
            className="p-3 rounded-[12px] border-1 border-[#FFFFFF]/15 bg-[#12203C] w-full focus:outline-none placeholder:text-white/60 text-[16px] sm:text-[18px]"
          />
          <input
            type="tel"
            placeholder="Phone"
            className="p-3 rounded-[12px] border-1 border-[#FFFFFF]/15 bg-[#12203C] w-full focus:outline-none placeholder:text-white/60 text-[16px] sm:text-[18px]"
          />
        </div>
        <textarea
          placeholder="Your Message"
          rows="4"
          className="w-full p-3 rounded-[12px] border-1 border-[#FFFFFF]/15 bg-[#12203C] focus:outline-none placeholder:text-white/60 text-[16px] sm:text-[18px]"
        ></textarea>
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
          <input
            type="checkbox"
            id="agree"
            className="w-4 h-4 accent-[#12203C] cursor-pointer"
          />
          <label
            htmlFor="agree"
            className="text-white/50 text-[14px] sm:text-[16px] md:text-[18px] font-regular cursor-pointer"
          >
            I agree to the terms and conditions
          </label>
          <CopperButton icon={<HiArrowRight size={18} />} />
        </div>
      </form>
    </section>
  );
};

export default Contact;
