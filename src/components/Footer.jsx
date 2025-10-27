import React from "react";
import palm from "../assets/palm.png";
import CopperButton from "./ui/CopperButton";
import Icon1 from "../assets/icon/1.png";

const Footer = () => {
  return (
    <>
      <div className="px-4 md:px-8 lg:px-16 py-10 sm:py-20 text-white fade-in-up">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 sm:gap-10">
          <div className="flex-shrink-0">
            <img
              src={palm}
              alt="palm"
              className="max-w-[150px] sm:max-w-[180px] md:max-w-[220px]"
            />
          </div>

          <div className="flex flex-col items-center md:items-end gap-4 sm:gap-6">
            <div className="flex flex-wrap justify-center md:justify-end gap-2 sm:gap-4">
              <CopperButton text="Instagram" />
              <CopperButton text="Facebook" />
              <CopperButton text="LinkedIn" />
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-center md:justify-between gap-4 sm:gap-6 mt-4 text-[14px] sm:text-[16px] text-white/80">
          <div className="flex items-center gap-2">
            <img src={Icon1} alt="phone icon" className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>+421 903 253 981</span>
          </div>
          <div className="flex items-center gap-2">
            <img src={Icon1} alt="email icon" className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>hello@urbanhaven.com</span>
          </div>
          <div className="flex items-center gap-2">
            <img src={Icon1} alt="address icon" className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>123 Main Street, New Town</span>
          </div>
        </div>
      </div>
      <hr className="border-t border-dotted border-[#E5AB8E]/50 px-4 md:px-8 lg:px-16" />

      <footer className="bg-[#08152A] py-6 sm:py-10 text-center text-gray-400 px-4 md:px-8 lg:px-16">
        <div className="flex flex-col sm:flex-row justify-center sm:justify-between space-y-2 sm:space-y-0 sm:space-x-6 mt-4">
          <a href="#" className="hover:text-[#E5AB8E] transition text-sm sm:text-base">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-[#E5AB8E] transition text-sm sm:text-base">
            Terms
          </a>
          <a href="#" className="hover:text-[#E5AB8E] transition text-sm sm:text-base">
            Contact
          </a>
        </div>
      </footer>
    </>
  );
};

export default Footer;
