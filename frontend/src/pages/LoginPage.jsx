import React, { useState } from 'react';
import axios from 'axios';

const LoginPage = ({ onLoginSuccess }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', formData);
      
      // Store the token in the browser's local storage
      localStorage.setItem('token', response.data.token);
      
      setMessage('Login successful!');
      
      // Notify the parent App component that login was successful
      onLoginSuccess();

    } catch (error) {
      setMessage(error.response?.data?.message || 'Login failed. Please check your credentials.');
      console.error('Login error:', error);
    }
  };

  return (
    <div className="flex justify-center items-center mt-8">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Login</h2>
        
        <input 
          type="email" 
          name="email" 
          placeholder="Email" 
          onChange={handleChange} 
          required
          className="w-full p-2 mb-3 border border-gray-300 rounded text-gray-800" 
        />
          
        <input 
          type="password" 
          name="password" 
          placeholder="Password" 
          onChange={handleChange} 
          required
          className="w-full p-2 mb-4 border border-gray-300 rounded text-gray-800" 
        />
        
        <button 
          type="submit"
          className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700"
        >
          Login
        </button>

        {message && <p className="mt-4 text-center text-sm text-gray-600">{message}</p>}
      </form>
    </div>
  );
};

export default LoginPage;