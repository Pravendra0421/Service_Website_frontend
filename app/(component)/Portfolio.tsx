import React from 'react';

// This component creates a page with a two-part layout,
// a new background color, and a fixed image gallery.

const Portfolio = () => {
  return (
    <div className="bg-red-500 text-white font-[Inter] min-h-screen">
      <div className="flex flex-col md:flex-row h-screen">
        {/* Left section with the image gallery */}
        <div className="relative flex-1 overflow-hidden md:w-1/2">
          {/* Main large image */}
          <div className="w-full h-full p-4 md:p-8">
            <img 
              src="https://conativeitsolutions.com/assets/imgupload/2023-3_about_home_8.jpg" 
              alt="Team at Conative IT Solutions" 
              className="w-full h-auto object-cover rounded-lg shadow-xl"
            />
            {/* The images are placeholders. Replace with your own image URLs. */}
            <div className="flex justify-between items-center mt-4">
              <img 
                src="https://placehold.co/200x150/ff6d00/white?text=Image+1" 
                alt="Placeholder 1" 
                className="w-1/3 h-auto object-cover rounded-lg shadow-md" 
              />
              <img 
                src="https://placehold.co/200x150/ff6d00/white?text=Image+2" 
                alt="Placeholder 2" 
                className="w-1/3 h-auto mx-2 object-cover rounded-lg shadow-md" 
              />
              <img 
                src="https://placehold.co/200x150/ff6d00/white?text=Image+3" 
                alt="Placeholder 3" 
                className="w-1/3 h-auto object-cover rounded-lg shadow-md" 
              />
            </div>
          </div>
        </div>
        
        {/* Right section with text and button */}
        <div className="flex-1 flex flex-col items-start justify-center p-8 md:w-1/2 bg-red-600">
          <div className="w-full text-left md:text-right">
            <h1 className="text-7xl font-bold opacity-10">Conative</h1>
            <h2 className="text-3xl font-light mt-4">Want to explore</h2>
            <h2 className="text-3xl font-light mt-2">more?</h2>
            <h2 className="text-5xl font-bold mt-8">
              Get insights into
            </h2>
            <h2 className="text-5xl font-bold">
              Life@Conative
            </h2>
            <button className="mt-12 px-8 py-3 border border-white rounded-full text-lg hover:bg-white hover:text-red-500 transition-colors">
              Our Culture <span className="ml-2">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
