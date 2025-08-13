import React from 'react';

const Features = () => {
  return (
    <div className="py-16 bg-gray-100 text-gray-800">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-8">Why Choose Us?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-2">Real-Time Availability</h3>
            <p>Our sensor network provides up-to-the-minute slot status.</p>
          </div>
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-2">Automated Confirmations</h3>
            <p>Receive instant booking confirmations via email.</p>
          </div>
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-2">Secure & Simple</h3>
            <p>A hassle-free experience from booking to departure.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;