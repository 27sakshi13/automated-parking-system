import React from 'react';

const PricingPage = () => {
  const plans = [
    { name: 'Basic', price: '$10', features: ['Real-Time Map', 'Standard Booking', 'Email Support'] },
    { name: 'Pro', price: '$20', features: ['All Basic Features', 'ANPR Integration', 'Visitor Management'], featured: true },
    { name: 'Enterprise', price: 'Custom', features: ['All Pro Features', 'EV Charging', 'Dedicated Support'] }
  ];

  return (
    <div className="bg-white py-12">
      <div className="container mx-auto px-6 text-gray-800">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold">Find a Plan That's Right For You</h1>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div key={index} className={`border rounded-lg p-6 shadow-md flex flex-col ${plan.featured ? 'border-blue-600' : ''}`}>
              <h2 className="text-2xl font-bold mb-4">{plan.name}</h2>
              <p className="text-4xl font-extrabold mb-2">{plan.price}</p>
              <ul className="space-y-3 text-gray-600 mb-6 mt-4 flex-grow">
                {plan.features.map((feature, i) => <li key={i}>✓ {feature}</li>)}
              </ul>
              <button className={`w-full p-3 rounded-lg font-bold mt-auto ${plan.featured ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PricingPage;