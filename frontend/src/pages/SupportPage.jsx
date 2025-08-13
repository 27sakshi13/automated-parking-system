// src/pages/SupportPage.jsx

import React from 'react';

const SupportPage = () => {
  const faqs = [
    {
      question: 'How do I book a parking spot?',
      answer: 'Simply log in, find an available green spot on the map, click on it, and confirm your booking in the pop-up window.'
    },
    {
      question: 'How do I cancel a booking?',
      answer: 'Currently, cancellation can be done through your user profile page. This feature is coming soon to the main map.'
    },
    {
      question: 'Is my payment information secure?',
      answer: 'Yes, we use a trusted third-party payment provider to handle all transactions securely. Your payment details are never stored on our servers.'
    }
  ];

  return (
    <div className="bg-white py-12">
      <div className="container mx-auto px-6 text-gray-800">

        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold">Support Center</h1>
          <p className="text-lg text-gray-600 mt-2">How can we help you?</p>
        </div>

        {/* FAQs Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-lg">{faq.question}</h3>
                <p className="mt-2 text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Us Section */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
          <form className="bg-gray-50 p-8 rounded-lg shadow-md max-w-lg mx-auto">
            <div className="mb-4">
              <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">Name</label>
              <input type="text" id="name" className="w-full p-2 border border-gray-300 rounded-lg" />
            </div>
            <div className="mb-4">
              <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">Email</label>
              <input type="email" id="email" className="w-full p-2 border border-gray-300 rounded-lg" />
            </div>
            <div className="mb-4">
              <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">Message</label>
              <textarea id="message" rows="4" className="w-full p-2 border border-gray-300 rounded-lg"></textarea>
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-lg font-bold hover:bg-blue-700">
              Send Message
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default SupportPage;