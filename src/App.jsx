import React from "react";
import Hero from "./components/Hero";
import About from "./components/About.jsx";
import Gallery from "./components/Gallery.jsx";
import Amenities from "./components/Amenities";
import Location from "./components/Location";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Project from "./components/Project.jsx";
import section from "./assets/Section.png";
import Video from "./assets/video.mp4";

function App() {
  return (
    <div className="overflow-x-hidden relative">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="fixed top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src={Video} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div
        className="fixed top-0 left-0 w-full h-full z-[1]"
        style={{ backgroundColor: 'rgba(6, 22, 46, 0.5)' }}
      ></div>

      <div className="relative z-10 bg-[#06162e]/70">
        <Header />
        <Hero />
        <About />
        <Gallery />
        <Amenities />
        <Location />
        <div className="mt-10 mb-10">
          <img src={section} />
        </div>
        <Project /> 
        <Contact />
        <div className="mt-10 mb-10">
          <img src={section} />
        </div>
        <Footer />
      </div>
    </div>
  );
}

export default App;
