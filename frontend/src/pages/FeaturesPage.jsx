import React from 'react';

const FeaturesPage = () => {
  const features = [
    { title: 'Visitor Parking', description: 'Manage and reserve parking for guests and visitors with ease.' },
    { title: 'ANPR', description: 'Seamless, ticketless entry and exit for authorized vehicles.' },
    { title: 'EV Charging', description: 'Integrated electric vehicle charging stations.' },
    { title: 'Integrations', description: 'Connect with existing payment gateways and access control systems.' },
    { title: 'Sharing Pool', description: 'Allow users to share their private spots when not in use.' },
    { title: 'Mapping', description: 'A real-time, interactive map of your entire parking facility.' }
  ];

  return (
    <div className="bg-white py-12">
      <div className="container mx-auto px-6 text-gray-800">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold">Our Features</h1>
          <p className="text-lg text-gray-600 mt-2">The technology that powers a smarter parking experience.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-gray-50 p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturesPage;