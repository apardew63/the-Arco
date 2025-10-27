import React from "react";
import Slider from "react-slick";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

import about1 from "../../assets/about1.png";
import about2 from "../../assets/about2.png";
import about3 from "../../assets/about3.png";

const NextArrow = ({ onClick }) => (
  <div
    onClick={onClick}
    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full cursor-pointer hover:bg-black/70 z-10"
  >
    <FaChevronRight size={18} />
  </div>
);

const PrevArrow = ({ onClick }) => (
  <div
    onClick={onClick}
    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full cursor-pointer hover:bg-black/70 z-10"
  >
    <FaChevronLeft size={18} />
  </div>
);

export default function AboutSlider() {
  const images = [about1, about2, about3];
  const dotColors = ["#9D684E", "#C99073", "#EEBEA6"];

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "25%",
    autoplay: true,
    autoplaySpeed: 3500,
    arrows: false,
    appendDots: (dots) => (
      <div className="absolute bottom-6 left-6 flex justify-end z-10">
        <ul className="flex space-x-1">{dots}</ul>
      </div>
    ),
    customPaging: (i) => (
      <div
        style={{
          width: "12px",
          height: "12px",
          borderRadius: "50%",
          backgroundColor: dotColors[i],
          transition: "all 0.3s ease",
        }}
      />
    ),
    responsive: [
      {
        breakpoint: 768,
        settings: {
          centerPadding: "15%",
        },
      },
      {
        breakpoint: 480,
        settings: {
          centerPadding: "10%",
        },
      },
    ],
  };
  return (
    <div className="relative w-screen -mx-4">
      <Slider {...settings}>
        {images.map((image, index) => (
          <div key={index} className="px-6">
            <img
              src={image}
              alt={`Slide ${index + 1}`}
              className="w-full h-[500px] object-cover rounded-2xl"
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}
