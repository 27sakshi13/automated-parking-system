import React from 'react';

const EVParkingPage = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="bg-lime-500 text-white py-20 px-6">
        <div className="container mx-auto grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-5xl font-bold mb-4">Easy EV charging</h1>
            <p className="text-xl mb-8">With the award-winning Park-It app</p>
            <div>
              <button className="bg-yellow-400 text-gray-800 font-bold py-3 px-6 rounded-lg mr-4 hover:bg-yellow-500">
                Download the app
              </button>
              <button className="border-2 border-white text-white font-bold py-3 px-6 rounded-lg hover:bg-white hover:text-lime-500">
                Learn more
              </button>
            </div>
          </div>
          {/* Placeholder for the phone image */}
          <div className="hidden md:block">
             <div className="bg-white bg-opacity-20 h-80 rounded-lg p-4">
                <p>App Screenshot</p>
             </div>
          </div>
        </div>
      </div>

      {/* Getting Started Section */}
      <div className="container mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold mb-10 text-gray-800">Getting started is easy</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-2">1. Scan the QR code</h3>
            <p className="text-gray-600">Open the camera app on your phone and scan the QR code on the charger.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2">2. Follow the prompts</h3>
            <p className="text-gray-600">The app will prompt you to create an account before starting your charge session.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2">3. End your session</h3>
            <p className="text-gray-600">When you unplug your EV, tap 'Stop session' in the app.</p>
          </div>
        </div>
      </div>

      {/* Charging Process Section */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-10 text-gray-800">Charging your EV with Park-It</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-2">Easily start a session</h3>
              <p className="text-gray-600">Simply scan the QR code to be taken straight to the relevant EV charger on the app.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Keep an eye on your EV</h3>
              <p className="text-gray-600">See how long you've been charging and that your EV is still connected.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Seamless payments</h3>
              <p className="text-gray-600">Pay for charging via the app. See past charges in one place, and receive automatic receipts.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial Section */}
      <div className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">What people are saying</h2>
        <div className="bg-lime-100 p-8 rounded-lg max-w-3xl mx-auto text-center">
          <p className="text-2xl italic text-gray-700">"The Park-It app is a really easy and intuitive way to charge my EV"</p>
          <p className="mt-4 font-semibold">- Mark Haynes, Assistant Network Manager</p>
        </div>
      </div>
    </div>
  );
};

export default EVParkingPage;