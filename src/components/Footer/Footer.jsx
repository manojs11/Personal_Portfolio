import React from "react";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  // Smooth scroll function
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="text-white py-6 sm:py-8 px-4 sm:px-6 md:px-10 lg:px-12">
      <div className="max-w-5xl mx-auto text-center">
        {/* Name / Logo */}
        <h2 className="text-lg sm:text-xl font-semibold text-purple-500">Manoj S</h2>

        {/* Navigation Links - Responsive */}
        <nav className="flex flex-wrap justify-center gap-x-4 gap-y-2 sm:gap-x-6 mt-3">
          {[
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            { name: "Experience", id: "experience" },
            { name: "Projects", id: "work" },
            { name: "Education", id: "education" },
          ].map((item, index) => (
            <button
              type="button"
              key={index}
              onClick={() => handleScroll(item.id)}
              className="hover:text-purple-500 text-xs sm:text-sm my-1"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social Media Icons - Responsive */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-5 mt-5">
          {[
            { icon: <FaFacebook />, link: "#", label: "Facebook" },
            { icon: <FaTwitter />, link: "#", label: "Twitter" },
            { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/manojs11", label: "LinkedIn" },
            { icon: <FaInstagram />, link: "#", label: "Instagram" },
            { icon: <FaYoutube />, link: "#", label: "YouTube" },
            
          ].map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              className="text-lg sm:text-xl hover:text-purple-500 transition-transform transform hover:scale-110"
            >
              {item.icon}
            </a>
          ))}
        </div>

        {/* Copyright Text */}
        <p className="text-xs sm:text-sm text-gray-400 mt-5">
          © 2026 Manoj S. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
