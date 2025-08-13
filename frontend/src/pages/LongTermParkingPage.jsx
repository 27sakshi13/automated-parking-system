// src/pages/LongTermParkingPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const LongTermParkingPage = () => {
  const faqs = [
    { q: 'What if there are no Parkable parks in my area?', a: 'Let us know where you need parking, and we can work on finding a solution in your area.' },
    { q: 'I have a permit park. What does it mean to share my space?', a: 'Sharing your assigned spot when you\'re not using it allows others to park and can earn you or your company extra revenue.' },
    { q: 'If I cancel my permit park, does it end immediately?', a: 'Yes, cancellations are processed immediately, and access will be revoked at the end of the current billing period.' },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="bg-red-500 text-white text-center py-20 px-4">
        <h1 className="text-5xl font-bold mb-4">Looking for long-term parking?</h1>
        <p className="text-xl mb-8">Never have to think about where you're parking again! Use our app to secure a long-term park.</p>
        <Link to="/find-parking" className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg">
          Find parking
        </Link>
      </div>

      {/* How It Works Section */}
      <div className="container mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold mb-10 text-gray-800">Park in the same spot every day</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-2">Find a park</h3>
            <p className="text-gray-600">Simply download the app to access all the long-term parking options near you.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2">Pay automatically</h3>
            <p className="text-gray-600">Automatic payments are made each week or month for a seamless experience.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2">Share when you're away</h3>
            <p className="text-gray-600">Don't need your park? Share it with the community and get a discount.</p>
          </div>
        </div>
      </div>

      {/* FAQs Section */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">FAQs</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 py-4">
                <h3 className="font-semibold text-lg text-gray-800">{faq.q}</h3>
                <p className="mt-2 text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LongTermParkingPage;