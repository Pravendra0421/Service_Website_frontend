import React from "react";

// This component creates a dark-themed page based on the image provided.
// It is a single file, self-contained React component using Tailwind CSS for styling.

const CompanyPage = () => {
  return (
    <div className="bg-black text-white font-[Inter] min-h-screen">
      {/* Hero section */}
      <div className="container mx-auto px-4 py-16 flex flex-col md:flex-row items-center justify-between">
        {/* Left column: "We are a..." and "Tech Company" */}
        <div className="flex-1 max-w-lg mb-8 md:mb-0">
          <p className="text-gray-400 text-lg">We are a</p>
          <h1 className="text-5xl md:text-6xl font-bold text-red-500 mt-2">
            Tech Company
          </h1>
        </div>

        {/* Right column: Description */}
        <div className="flex-1 max-w-2xl">
          <p className="text-lg text-gray-300 leading-relaxed">
            Conative IT Solutions has worked with various businesses and
            organizations to provide instant services and web solutions that
            enable clients to quickly reconfigure and develop new business
            potential.
          </p>
        </div>
      </div>

      {/* Separator section */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 md:space-x-8 text-lg text-gray-400">
          <div className="flex items-center">
            <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>{" "}
            Learning Ambience
          </div>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>{" "}
            Building Relationships
          </div>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>{" "}
            Client Satisfaction
          </div>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span> Brand
            Exposure
          </div>
        </div>
      </div>

      {/* Main image section with footer-like content */}
      <div className="relative w-full overflow-hidden">
        <div className="container mx-auto px-4">
          <img
            src="https://conativeitsolutions.com/assets/imgupload/2023-3_about_home_8.jpg"
            alt="Office desk with a monitor"
            className="w-full h-auto object-cover rounded-lg shadow-xl"
          />
        </div>
      </div>
    </div>
  );
};

export default CompanyPage;
