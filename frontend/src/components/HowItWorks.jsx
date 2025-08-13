import React from 'react';

const HowItWorks = () => {
  return (
    <div className="py-16 bg-white text-gray-800">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-8">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-2">1. Find a Slot</h3>
            <p>Use our real-time map to find an available parking spot instantly.</p>
          </div>
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-2">2. Book & Pay</h3>
            <p>Reserve your spot and pay securely through our integrated system.</p>
          </div>
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-2">3. Park with Ease</h3>
            <p>Arrive and park in your reserved spot. We handle the rest.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;