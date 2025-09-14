"use client";
import React, { useState, useEffect } from "react";

// This is the single file component for the Hero section with a rotating carousel.
// It is designed to be self-contained and easily integrated into a Next.js page.
// The component includes all JSX, styling (via Tailwind CSS), and logic.

// const images = [
//   // "https://placehold.co/400x600/1e293b/ffffff?text=Webpage+1",
//   // "https://placehold.co/400x600/1e293b/ffffff?text=Webpage+2",
//   // "https://placehold.co/400x600/1e293b/ffffff?text=Webpage+3",
//   // "https://placehold.co/400x600/1e293b/ffffff?text=Webpage+4",
//   // "https://placehold.co/400x600/1e293b/ffffff?text=Webpage+5",
// ];

const HeroCarousel = () => {
  const [rotation, setRotation] = useState(0);

  // Use a useEffect hook to create a rotating animation.
  // The cleanup function is important to prevent memory leaks.
  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prevRotation) => prevRotation + 0.05); // Adjust rotation speed here
    }, 50);

    return () => clearInterval(interval);
  }, []);

  // Inline SVG for the arrow icon to replace the problematic import
  const ArrowUpRightIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="ml-2"
    >
      <path d="M7 17L17 7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  );

  return (
    <div className="bg-gray-950 text-white font-[Inter] min-h-screen flex items-center justify-center p-8 overflow-hidden">
      {/* Container for the entire section, ensuring full viewport height */}
      <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between">
        {/* Left side: Text and buttons */}
        <div className="flex-1 max-w-2xl text-left mb-12 lg:mb-0 relative">
          {/* Large background text for a creative effect */}
          <h1 className="text-8xl md:text-9xl lg:text-[180px] font-extrabold text-gray-800 opacity-20 absolute -top-16 -left-10 lg:-left-20 tracking-wider select-none z-0">
            Creative
          </h1>

          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              <span className="text-white">We Believe In</span> <br />
              <span className="text-red-500">Innovation</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-300 max-w-md mb-8">
              We offer the best Web & App services and are committed to
              providing quick solutions to our customers problems.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-black font-semibold py-3 px-6 rounded-lg shadow-lg hover:bg-gray-200 transition-colors flex items-center justify-center">
                START A PROJECT <ArrowUpRightIcon />
              </button>
              <button className="bg-transparent text-white border-2 border-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:bg-white hover:text-black transition-colors flex items-center justify-center">
                GROW CAREER WITH US <ArrowUpRightIcon />
              </button>
            </div>
          </div>
        </div>

        {/* Right side: Tilted Rotating Carousel */}
        <div className="flex-1 flex items-center justify-center lg:justify-end">
          <div
            className="relative w-full max-w-[600px] h-[400px] md:h-[500px] lg:h-[600px]"
            style={{
              transform: `rotate(${rotation}deg) perspective(1000px) rotateY(${
                rotation / 2
              }deg)`,
              transformStyle: "preserve-3d",
              transition: "transform 0.05s linear",
            }}
          >
            {/* {images.map((src, index) => {
              // Calculate position and depth for each image to create a layered effect
              const position = (index / images.length) * 360;
              const zIndex = images.length - index;

              return (
                <div
                  key={index}
                  className="absolute inset-0 flex items-center justify-center"
                  style={{
                    transform: `rotateZ(${position}deg) translateZ(${
                      150 + index * 10
                    }px)`,
                    transformStyle: "preserve-3d",
                    zIndex: zIndex,
                  }}
                >
                  <img
                    src={src}
                    alt={`Carousel Item ${index + 1}`}
                    className="w-full h-full object-cover rounded-3xl shadow-2xl transition-transform duration-300 hover:scale-105"
                    style={{
                      transform: "rotateY(-20deg) rotateX(10deg)", // Initial tilt for each image
                      boxShadow: "0 20px 50px rgba(0, 0, 0, 0.5)",
                    }}
                  />
                </div>
              );
            })} */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroCarousel;
