import React from "react";

const GradientButton = ({ text = "Contact us", onClick, icon }) => {
  return (
    <button
      onClick={onClick}
      className="bg-gradient-to-r from-[#996B55] via-[#E5AB8E] via-[#E5AB8E] to-[#996B55] border border-[#996B55] text-[#2F1F1A] font-medium px-8 py-3 rounded-full shadow-md hover:opacity-90 transition-all duration-300 flex items-center justify-center gap-2"
    >
      <span>{text}</span>
      {icon && <span>{icon}</span>}
    </button>
  );
};

export default GradientButton;
