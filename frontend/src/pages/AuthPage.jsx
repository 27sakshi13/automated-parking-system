// src/pages/AuthPage.jsx
import React, { useState } from 'react';
import LoginPage from './LoginPage';
import RegisterPage from './RegisterPage';

const AuthPage = ({ onLoginSuccess }) => {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div className="py-12">
      {showLogin ? (
        <div>
          <LoginPage onLoginSuccess={onLoginSuccess} />
          <p className="text-center mt-4">
            Don't have an account?{' '}
            <button onClick={() => setShowLogin(false)} className="text-blue-600 hover:underline">
              Register
            </button>
          </p>
        </div>
      ) : (
        <div>
          <RegisterPage />
          <p className="text-center mt-4">
            Already have an account?{' '}
            <button onClick={() => setShowLogin(true)} className="text-blue-600 hover:underline">
              Log in
            </button>
          </p>
        </div>
      )}
    </div>
  );
};

export default AuthPage;