// src/pages/ResourcesPage.jsx

import React from 'react';

const ResourcesPage = () => {
  const resources = [
    {
      title: 'The Ultimate Guide to Automated Parking',
      description: 'Learn everything you need to know about how automated parking technology is changing cities.',
      category: 'Guide'
    },
    {
      title: 'Case Study: Downtown Metroplex Tower',
      description: 'See how we increased parking capacity by 40% and improved user satisfaction.',
      category: 'Case Study'
    },
    {
      title: 'Blog: The Future of Urban Mobility',
      description: 'Our latest thoughts on smart cities, IoT, and the evolution of transportation.',
      category: 'Blog'
    }
  ];

  return (
    <div className="bg-white py-12">
      <div className="container mx-auto px-6 text-gray-800">

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold">Resources</h1>
          <p className="text-lg text-gray-600 mt-2">Guides, case studies, and insights from our team.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {resources.map((resource, index) => (
            <div key={index} className="bg-gray-50 border border-gray-200 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
              <p className="text-sm font-semibold text-blue-600 mb-2">{resource.category}</p>
              <h3 className="text-xl font-bold mb-3">{resource.title}</h3>
              <p className="text-gray-600">{resource.description}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default ResourcesPage;