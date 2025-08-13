// src/pages/HomePage.jsx
import React from 'react';
import ParkingMap from '../components/ParkingMap';
import Hero from '../components/Hero';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';

const HomePage = ({ token }) => {
  return (
    <>
      {token ? (
        <main>
          <ParkingMap token={token} />
        </main>
      ) : (
        <>
          <Hero />
          <Features />
          <HowItWorks />
        </>
      )}
    </>
  );
};

export default HomePage;