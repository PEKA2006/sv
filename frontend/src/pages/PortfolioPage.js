// src/pages/PortfolioPage.js
import React, { useState, useEffect } from 'react';
// REMOVED: import axios from 'axios';
import api from '../api/api'; // <-- 1. IMPORT OUR NEW API INSTANCE
import './PortfolioPage.css';
import { FaExternalLinkAlt } from 'react-icons/fa';
import Loader from '../components/Loader/Loader';

const PortfolioPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const categories = ['All', 'Branding', 'Web Design', 'Marketing'];
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    const fetchPortfolioItems = async () => {
      try {
        // --- 2. THIS IS THE KEY CHANGE ---
        // OLD: const response = await axios.get('http://localhost:5001/api/portfolio/images');
        // NEW:
        const response = await api.get('/api/portfolio/images'); //baseURL is already included!
        setItems(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load portfolio items. Please try again later.');
        setLoading(false);
        console.error(err);
      }
    };

    fetchPortfolioItems();
  }, []);

  // ... (the rest of your component code is exactly the same)
  const filteredItems = items.filter(item => 
    activeFilter === 'All' || item.category === activeFilter
  );

  return (
    <div className="portfolio-page">
      {/* ... (rest of the JSX) ... */}
       <div className="portfolio-hero-section bg-light">
        <div className="container text-center">
          <h1 className="hero-title">Our Work</h1>
          <p className="hero-subtitle">
            We believe in creating work that is not only attractive but also meaningful. Here are some of the projects we're proud of.
          </p>
        </div>
      </div>
      <div className="section-padding">
        <div className="container">
          <div className="filter-buttons text-center mb-5">
            {categories.map(category => (
              <button 
                key={category}
                className={`btn filter-btn ${activeFilter === category ? 'active' : ''}`}
                onClick={() => setActiveFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
          {loading && <Loader />}
          {error && <p className="text-center text-danger">{error}</p>}
          {!loading && !error && (
            <div className="row g-4">
              {filteredItems.length > 0 ? (
                filteredItems.map(item => (
                  <div key={item._id} className="col-lg-4 col-md-6">
                    <div className="portfolio-card">
                      <img src={item.imageUrl} alt={item.title} className="portfolio-image" />
                      <div className="portfolio-overlay">
                        <div className="portfolio-info">
                          <h5>{item.title}</h5>
                          <p>{item.category}</p>
                        </div>
                        <span className="portfolio-icon-link">
                          <FaExternalLinkAlt />
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center">No items found in this category.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PortfolioPage;