// src/pages/RegisterPage.jsx

import React, { useState } from 'react';
import axios from 'axios';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: ''
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', formData);
      setMessage(response.data.message);
    } catch (error) {
      setMessage(error.response.data.message || 'Registration failed.');
      console.error('Registration error:', error);
    }
  };

  return (
    <div className="flex justify-center items-center mt-8">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Register</h2>
        
        <input type="text" name="name" placeholder="Name" onChange={handleChange} required
          className="w-full p-2 mb-3 border border-gray-300 rounded text-gray-800" />
        
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required
          className="w-full p-2 mb-3 border border-gray-300 rounded text-gray-800" />
          
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required
          className="w-full p-2 mb-3 border border-gray-300 rounded text-gray-800" />
          
        <input type="tel" name="phone" placeholder="Phone Number" onChange={handleChange}
          className="w-full p-2 mb-4 border border-gray-300 rounded text-gray-800" />
        
        <button type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          Register
        </button>

        {message && <p className="mt-4 text-center text-sm text-gray-600">{message}</p>}
      </form>
    </div>
  );
};

export default RegisterPage;