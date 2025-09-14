"use client";
import React, { useState, useEffect } from "react";
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  // useEffect hook to add and clean up the scroll event listener
  useEffect(() => {
    const handleScroll = () => {
      // Set scrolled to true if user scrolls more than 50px, otherwise false
      setScrolled(window.scrollY > 50);
    };

    // Add event listener when the component mounts
    window.addEventListener("scroll", handleScroll);

    // Cleanup function to remove the event listener when the component unmounts
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []); // Empty dependency array means this effect runs only once on mount

  return (
    // Navigation Bar
    // - The `group` class is used by Tailwind to style children based on parent state.
    // - We conditionally add the `scrolled` class based on our state.
    // - Children elements use `group-[.scrolled]:...` to change their style when the nav has the `scrolled` class.
    <nav
      className={`group fixed top-0 left-0 right-0 bg-black z-50 transition-all duration-300 ease-in-out shadow-sm ${
        scrolled ? "scrolled" : ""
      }`}
    >
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo and Tagline */}
        <div className="flex items-center space-x-4">
          {/* Main Logo - Conditionally hidden */}
          <div
            className={`transition-opacity duration-300 ${
              scrolled ? "opacity-0 hidden" : "opacity-100"
            }`}
          >
            <a href="#" className="text-4xl font-extrabold tracking-tight">
              <span className="text-white">Zen</span>
              <span className="text-orange-500">v</span>
              <span className="text-white">ith</span>
            </a>
            <p className="text-xs font-bold text-gray-500 tracking-widest mt-1">
              INNOVATION • PASSION • DEDICATION
            </p>
          </div>
          {/* Icon Logo - Conditionally shown */}
          <div
            className={`transition-opacity duration-300 ${
              scrolled ? "opacity-100" : "opacity-0 hidden"
            }`}
          >
            <a
              href="#"
              className="text-3xl font-extrabold tracking-tight bg-black text-white rounded-full h-12 w-12 flex items-center justify-center"
            >
              <span>c</span>
              <span className="text-orange-500">a</span>
            </a>
          </div>
        </div>

        {/* Right Side: Contact, Work Button, Menu */}
        <div className="flex items-center space-x-6">
          {/* Contact Info - hidden on smaller screens */}
          <div className="hidden lg:flex items-center space-x-6">
            {/* HR Email */}
            <a
              href="mailto:hr@conative.in"
              className="flex items-center space-x-2 group/item"
            >
              <svg
                className="w-6 h-6 text-red-500 group-hover/item:text-red-700 transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                ></path>
              </svg>
              <span className="text-sm font-semibold text-gray-300 group-hover/item:text-white transition-all duration-300 ease-in-out max-w-[200px] whitespace-nowrap group-[.scrolled]:max-w-0 group-[.scrolled]:opacity-0 group-[.scrolled]:ml-0">
                hr@conative.in
              </span>
            </a>
            {/* Info Email */}
            <a
              href="mailto:info@conative.in"
              className="flex items-center space-x-2 group/item"
            >
              <svg
                className="w-6 h-6 text-red-500 group-hover/item:text-red-700 transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                ></path>
              </svg>
              <span className="text-sm font-semibold text-gray-300 group-hover/item:text-white transition-all duration-300 ease-in-out max-w-[200px] whitespace-nowrap group-[.scrolled]:max-w-0 group-[.scrolled]:opacity-0 group-[.scrolled]:ml-0">
                info@conative.in
              </span>
            </a>
            {/* Phone */}
            <a
              href="tel:+91-8269788173"
              className="flex items-center space-x-2 group/item"
            >
              <svg
                className="w-6 h-6 text-red-500 group-hover/item:text-red-700 transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                ></path>
              </svg>
              <span className="text-sm font-semibold  text-gray-300 group-hover/item:text-white transition-all duration-300 ease-in-out max-w-[200px] whitespace-nowrap group-[.scrolled]:max-w-0 group-[.scrolled]:opacity-0 group-[.scrolled]:ml-0">
                +91-8269788173
              </span>
            </a>
          </div>

          {/* Our Work Button */}
          <a
            href="#"
            className="bg-white text-black px-5 py-3 rounded-md flex items-center space-x-2 transition-all duration-300 ease-in-out hover:bg-gray-800 group-[.scrolled]:px-3"
          >
            <span className="font-bold text-sm transition-all duration-300 ease-in-out max-w-[100px] whitespace-nowrap group-[.scrolled]:max-w-0 group-[.scrolled]:opacity-0 group-[.scrolled]:overflow-hidden">
              Our Work
            </span>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              ></path>
            </svg>
          </a>

          {/* Hamburger Menu */}
          <button className="w-14 h-12 flex items-center justify-center bg-red-500 -skew-x-15 hover:bg-red-600 transition-colors duration-300 ease-in-out">
            <div className="skew-x-15 space-y-1.5">
              <span className="block w-6 h-0.5 bg-white"></span>
              <span className="block w-6 h-0.5 bg-white"></span>
            </div>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
