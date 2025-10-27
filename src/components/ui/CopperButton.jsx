import React from "react";

const CopperButton = ({ text = "Apartment Offer", onClick, icon }) => {
  return (
    <button
      onClick={onClick}
      className="bg-[#996B55]/20 text-white font-medium px-8 py-3 rounded-full border-1 border-[#996B55] hover:bg-[#8b604c] transition-all duration-300 flex items-center justify-center gap-2"
    >
      <span>{text}</span>
      {icon && <span>{icon}</span>}
    </button>
  );
};

export default CopperButton;
