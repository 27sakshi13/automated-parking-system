// src/pages/AboutPage.jsx

import React from 'react';

const AboutPage = () => {
  // Sample team member data
  const teamMembers = [
    { name: 'Jane Doe', role: 'CEO & Founder' },
    { name: 'John Smith', role: 'Lead Developer' },
    { name: 'Emily White', role: 'UX Designer' },
  ];

  return (
    <div className="bg-white py-12">
      <div className="container mx-auto px-6 text-gray-800">

        {/* "Our Story" Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Our Story</h1>
          <p className="text-lg max-w-3xl mx-auto text-gray-600">
            Founded in 2025, our mission has always been to simplify urban mobility. We saw the frustration of circling blocks looking for parking and knew there had to be a better, smarter way. Our automated system is the result of countless hours of development, aimed at creating a seamless parking experience for everyone.
          </p>
        </div>

        {/* "Our Team" Section */}
        <div>
          <h2 className="text-3xl font-bold text-center mb-8">Meet the Team</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg shadow-md">
                <div className="w-24 h-24 rounded-full bg-gray-300 mx-auto mb-4"></div> {/* Placeholder for photo */}
                <h3 className="text-xl font-semibold">{member.name}</h3>
                <p className="text-gray-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutPage;