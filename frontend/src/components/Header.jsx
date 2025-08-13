import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

const Header = ({ token, onLogout }) => {
  const [isParkingOpen, setIsParkingOpen] = useState(false);
  
  let userRole = null;
  if (token) {
    try {
      userRole = jwtDecode(token).role;
    } catch (error) {
      console.error("Invalid token:", error);
    }
  }

  return (
    <header className="bg-white shadow-md sticky top-0 z-20">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-3xl font-bold text-gray-800">
          <Link to="/">Park-It</Link>
        </div>

        <nav className="hidden md:flex items-center space-x-8">
          <div className="relative">
            <button
              onClick={() => setIsParkingOpen(!isParkingOpen)}
              onBlur={() => setTimeout(() => setIsParkingOpen(false), 200)}
              className="text-gray-800 font-semibold hover:text-blue-600 focus:outline-none"
            >
              Parking
            </button>
            {isParkingOpen && (
              <div className="absolute top-full mt-2 w-48 bg-white rounded-md shadow-lg py-1 border">
                <Link to="/find-parking" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Find parking</Link>
                <Link to="/long-term-parking" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Long-term parking</Link>
                <Link to="/ev-parking" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">EV parking</Link>
              </div>
            )}
          </div>
          <Link to="/solutions" className="text-gray-800 font-semibold hover:text-blue-600">Solutions</Link>
          <Link to="/features" className="text-gray-800 font-semibold hover:text-blue-600">Features</Link>
          <Link to="/pricing" className="text-gray-800 font-semibold hover:text-blue-600">Pricing</Link>
        </nav>

        <div>
          {token ? (
            <div className="flex items-center space-x-6">
              {userRole === 'admin' && (
                <Link to="/admin" className="font-bold text-blue-600 hover:text-blue-700">
                  Admin
                </Link>
              )}
              <Link to="/profile" className="font-semibold text-gray-600 hover:text-blue-600">
                Profile
              </Link>
              <button onClick={onLogout} className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg">
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="font-semibold text-gray-600 hover:text-blue-600">
              Log in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;