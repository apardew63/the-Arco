import React, { useState } from "react";
import { HiMenu } from "react-icons/hi";
import { AiOutlineHeart, AiOutlineBell } from "react-icons/ai";
import logo from "../assets/logo.png";
import icon1 from "../assets/icon/1.png";
import icon2 from "../assets/icon/2.png";

const Header = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <>
      <header className="fixed top-0 left-0 w-full bg-navy/80 backdrop-blur z-50 border-b border-[#FFFFFF40]">
        <div className="max-w-8xl mx-auto grid grid-cols-3 items-center p-2 sm:p-4">
          <div className="flex justify-start">
            <button
              onClick={toggleSidebar}
              className="text-white hover:text-copper transition"
            >
              <HiMenu size={24} />
            </button>
          </div>

          <div className="flex justify-center">
            <img src={logo} alt="logo" className="w-[60px] sm:w-[89px] h-[37px] sm:h-[55px]" />
          </div>

          <div className="flex justify-end items-center space-x-2 sm:space-x-6">
            <button className="hidden sm:flex items-center space-x-2 text-white hover:text-copper transition">
              <img src={icon2} alt="Byty" className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="text-xs sm:text-sm font-medium">Byty</span>
            </button>

            <button className="flex items-center space-x-1 sm:space-x-2 text-white hover:text-copper transition">
              <img src={icon1} alt="Kontakt" className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="text-xs sm:text-sm font-medium">Kontakt</span>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed top-0 left-0 h-full bg-navy z-40 transform transition-transform duration-300 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } w-4/5 sm:w-3/5 md:w-1/3`}
      >
        <div className="p-4 sm:p-6">
          <button
            onClick={toggleSidebar}
            className="text-white hover:text-copper mb-6 sm:mb-8 transition text-sm sm:text-base"
          >
            ✕ Close
          </button>
          <nav className="flex flex-col space-y-4 sm:space-y-6 text-base sm:text-lg">
            <a
              href="#about"
              className="text-white hover:text-copper"
              onClick={toggleSidebar}
            >
              About
            </a>
            <a
              href="#gallery"
              className="text-white hover:text-copper"
              onClick={toggleSidebar}
            >
              Gallery
            </a>
            <a
              href="#amenities"
              className="text-white hover:text-copper"
              onClick={toggleSidebar}
            >
              Amenities
            </a>
            <a
              href="#location"
              className="text-white hover:text-copper"
              onClick={toggleSidebar}
            >
              Location
            </a>
            <a
              href="#contact"
              className="text-white hover:text-copper"
              onClick={toggleSidebar}
            >
              Contact
            </a>
          </nav>
        </div>
      </div>

      {/* Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30"
          onClick={toggleSidebar}
        ></div>
      )}
    </>
  );
};

export default Header;
