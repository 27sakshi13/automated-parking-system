import React from 'react';

const SolutionsPage = () => {
  const solutions = [
    { title: 'For Property Managers', description: 'Maximize revenue and gain full control over your facility.' },
    { title: 'For Employees & Tenants', description: 'Enjoy a seamless parking experience with guaranteed spot availability.' },
    { title: 'For Visitors & Guests', description: 'Provide visitors with hassle-free parking through pre-booking and ANPR.' }
  ];

  return (
    <div className="bg-white py-12">
      <div className="container mx-auto px-6 text-gray-800">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold">Parking Solutions for Everyone</h1>
          <p className="text-lg text-gray-600 mt-2">Tailored features for every type of user.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-lg shadow-md text-center">
              <h3 className="text-2xl font-bold mb-3">{solution.title}</h3>
              <p className="text-gray-600">{solution.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SolutionsPage;