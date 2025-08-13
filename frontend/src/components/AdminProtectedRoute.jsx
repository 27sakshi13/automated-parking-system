// src/components/AdminProtectedRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

const AdminProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');

  if (!token) {
    return <Navigate to="/login" />;
  }

  try {
    const decodedToken = jwtDecode(token);
    // We need to get the user's role from the token.
    // Let's update our login route to include the role in the token first.
    // For now, let's assume the role is in the token.
    if (decodedToken.role !== 'admin') {
      return <Navigate to="/" />; // Not an admin, redirect to home
    }
  } catch (error) {
    return <Navigate to="/login" />; // Invalid token
  }

  return children;
};

export default AdminProtectedRoute;