import React from 'react';

const Hero = () => {
  return (
    <div className="bg-gray-800 text-white text-center py-20 px-4">
      <h1 className="text-5xl font-bold mb-4">The Future of Parking is Here</h1>
      <p className="text-xl mb-8">Seamless, efficient, and automated parking solutions at your fingertips.</p>
      <a href="#parking-map" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg">
        Find a Spot
      </a>
    </div>
  );
};

export default Hero;