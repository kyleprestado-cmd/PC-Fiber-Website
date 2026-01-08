import React from "react";

const Button = ({ children, variant = "primary", className = "", onClick }) => {
  const baseStyle =
    "px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2";

  const variants = {
    // Primary CTA is now PC RED
    primary: "bg-brand-red text-white hover:bg-red-600 hover:shadow-red-500/30",
    // Secondary is Navy
    secondary:
      "bg-brand-navy text-white hover:bg-slate-800 hover:shadow-slate-500/30",
    // Outline is Navy border
    outline:
      "border-2 border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white",
    ghost: "bg-transparent text-brand-navy hover:bg-gray-100 shadow-none",
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
