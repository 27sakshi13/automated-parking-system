import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';

// Layout Components
import Header from './components/Header';
import Footer from './components/Footer';
import AdminProtectedRoute from './components/AdminProtectedRoute';

// Page Components
import HomePage from './pages/HomePage';
import AuthPage from './pages/AuthPage';
import ProfilePage from './pages/ProfilePage';
import AdminPage from './pages/AdminPage';
import SolutionsPage from './pages/SolutionsPage';
import FeaturesPage from './pages/FeaturesPage';
import PricingPage from './pages/PricingPage';
import FindParkingPage from './pages/FindParkingPage';
// ... import any other pages you have

function App() {
  const [token, setToken] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  const handleLoginSuccess = () => {
    const storedToken = localStorage.getItem('token');
    setToken(storedToken);
    navigate('/');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    navigate('/');
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header token={token} onLogout={handleLogout} />
      <main>
        <Routes>
          <Route path="/" element={<HomePage token={token} />} />
          <Route path="/login" element={<AuthPage onLoginSuccess={handleLoginSuccess} />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/find-parking" element={<FindParkingPage />} />
          
          {/* Admin Protected Route */}
          <Route 
            path="/admin" 
            element={
              <AdminProtectedRoute>
                <AdminPage />
              </AdminProtectedRoute>
            } 
          />
          
          {/* Add all your other page routes here */}
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;