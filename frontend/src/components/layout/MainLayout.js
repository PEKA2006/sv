// src/components/layout/MainLayout.js
import React from 'react';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
// This component provides the standard layout with the main navbar
const MainLayout = ({ children }) => {
  return (
    <div className="main-layout">
      <Navbar />
      <main className="main-content">
        {children}
      </main>
       <Footer />
    </div>
  );
};

export default MainLayout;