import { useEffect, useState } from "react";
import { assets } from "../assets/assets";

export default function Navbar() {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  useEffect(() => {
    if (showMobileMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showMobileMenu]);

  return (
    <div className="absolute top-0 left-0 w-full z-50">

      {/* Top Navbar */}
      <div className="flex items-center justify-between px-6 py-4">
        
        {/* Logo */}
        <img src={assets.logo} alt="Logo" className="h-8 cursor-pointer" />

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-8 text-white font-medium">
          <li><a href="#Header" className="hover:text-gray-300 transition">Home</a></li>
          <li><a href="#About" className="hover:text-gray-300 transition">About</a></li>
          <li><a href="#Projects" className="hover:text-gray-300 transition">Projects</a></li>
          <li><a href="#Testimonials" className="hover:text-gray-300 transition">Testimonials</a></li>
        </ul>

        {/* Desktop Button */}
        <button className="bg-blue-500 hidden md:block text-white px-8 py-2 rounded-full hover:bg-gray-700 transition ">
          Sign Up
        </button>

        {/* Mobile Menu Icon */}
        <img
          src={assets.menu_icon}
          className="md:hidden w-7 cursor-pointer"
          alt="Menu"
          onClick={() => setShowMobileMenu(true)}
        />
      </div>

      {/* Overlay */}
      <div
        className={`md:hidden fixed inset-0 bg-black/30 backdrop-blur-sm transition-opacity duration-300 ${
          showMobileMenu ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setShowMobileMenu(false)}
      ></div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-0 right-0 h-full w-72 bg-white/20 backdrop-blur-xl shadow-xl transform transition-transform duration-500 ${
          showMobileMenu ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close Button */}
        <div className="flex justify-end p-6">
          <img
            src={assets.cross_icon}
            className="w-6 cursor-pointer"
            alt="Close"
            onClick={() => setShowMobileMenu(false)}
          />
        </div>

        {/* Mobile Links */}
        <h4 className="text-2xl font-bold text-white text-center mb-8">Explore </h4>
        <ul className="flex flex-col items-center gap-8 mt-16 text-lg font-medium text-gray-800">
          {["Header", "About", "Projects", "Testimonials"].map((item, index) => (
            <li key={index}>
              <a
                href={`#${item}`}
                onClick={() => setShowMobileMenu(false)}
                className="text-white px-6 py-2 rounded-full hover:bg-white/40 transition duration-300"
              >
                {item === "Header" ? "Home" : item}
              </a>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}
