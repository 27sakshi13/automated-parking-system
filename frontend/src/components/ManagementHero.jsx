// src/components/ManagementHero.jsx
import React from 'react';

const ManagementHero = () => {
  return (
    <div className="bg-gray-800 text-white">
      <div className="container mx-auto px-6 py-20 grid md:grid-cols-2 gap-8 items-center">
        {/* Left Side Text */}
        <div>
          <h1 className="text-5xl font-bold mb-4">Parking management software</h1>
          <p className="text-xl mb-8">
            Flexible, efficient, and stress-free. Reduce car park admin by up to 93%.
          </p>
          <div className="flex items-center space-x-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg">
              Benefits
            </button>
            <button className="border-2 border-gray-400 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-700">
              Book a demo
            </button>
          </div>
        </div>

        {/* Right Side Image Placeholder */}
        <div className="hidden md:block">
          <div className="bg-white bg-opacity-10 h-80 rounded-lg p-4 flex items-center justify-center">
            <p className="text-gray-400">Parking Lot Diagram</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagementHero;