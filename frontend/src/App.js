// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// --- Component Imports ---
import PrivateRoute from './routes/PrivateRoute';
import MainLayout from './components/layout/MainLayout';

// --- Page Imports ---
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage'; // <-- THIS LINE WAS CORRECTED
import ServicesPage from './pages/ServicesPage';
import PortfolioPage from './pages/PortfolioPage';
import ContactPage from './pages/ContactPage';
import BlogPage from './pages/BlogPage';
import BlogDetailPage from './pages/BlogDetailPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboard from './pages/AdminDashboard';
import ManageBlogs from './pages/ManageBlogs';
import ManagePortfolio from './pages/ManagePortfolio';

 

function App() {
  return (
    <Router>
      <Routes>
        {/* --- Public Routes with Main Navbar --- */}
        <Route path="/" element={<MainLayout><HomePage /></MainLayout>} />
        <Route path="/about" element={<MainLayout><AboutPage /></MainLayout>} />
        <Route path="/services" element={<MainLayout><ServicesPage /></MainLayout>} />
        <Route path="/portfolio" element={<MainLayout><PortfolioPage /></MainLayout>} />
        <Route path="/contact" element={<MainLayout><ContactPage /></MainLayout>} />
        <Route path="/blog" element={<MainLayout><BlogPage /></MainLayout>} /> 
        <Route path="/blog/:id" element={<MainLayout><BlogDetailPage /></MainLayout>} />

        {/* --- Admin Routes without Main Navbar --- */}
        <Route path="/admin-login" element={<AdminLoginPage />} />
        <Route 
          path="/admin-dashboard" 
          element={<PrivateRoute><AdminDashboard /></PrivateRoute>} 
        />
        <Route 
          path="/admin/manage-blogs" 
          element={<PrivateRoute><ManageBlogs /></PrivateRoute>} 
        />
        <Route 
          path="/admin/manage-portfolio" 
          element={<PrivateRoute><ManagePortfolio /></PrivateRoute>} 
        />
      </Routes>
    </Router>
  );
}

export default App;