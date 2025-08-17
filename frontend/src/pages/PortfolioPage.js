// src/pages/PortfolioPage.js
import React, { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaExternalLinkAlt } from 'react-icons/fa';

// Import necessary libraries for advanced features
import { motion, AnimatePresence } from 'framer-motion';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css'; // Blur effect for images

// Import your custom components and API instance
import api from '../api/api'; // Your centralized axios instance
import Loader from '../components/Loader/Loader'; // Your loading spinner component
import './PortfolioPage.css'; // The dedicated stylesheet for this page

const PortfolioPage = () => {
  // State for portfolio items, loading status, and errors
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // State for the active filter category
  const categories = ['All', 'Branding', 'Web Design', 'Marketing'];
  const [activeFilter, setActiveFilter] = useState('All');

  // Fetch portfolio items from the API when the component mounts
  useEffect(() => {
    const fetchPortfolioItems = async () => {
      try {
        const response = await api.get('/api/portfolio/images');
        setItems(response.data);
      } catch (err) {
        setError('Failed to load portfolio items. Please try again later.');
        console.error("API Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPortfolioItems();
  }, []); // The empty dependency array ensures this runs only once

  // Filter the items based on the active category
  const filteredItems = items.filter(item => 
    activeFilter === 'All' || item.category === activeFilter
  );

  return (
    <div className="portfolio-page">
      {/* ======================= 1. HERO SECTION ======================= */}
      <div className="portfolio-hero-section">
        <Container className="text-center">
          <h1 className="hero-title" data-aos="fade-down">Our Work</h1>
          <p className="hero-subtitle" data-aos="fade-up" data-aos-delay="100">
            We believe in creating work that is not only attractive but also meaningful. Here are some of the projects we're proud of.
          </p>
        </Container>
      </div>

      {/* ======================= 2. MAIN CONTENT AREA ======================= */}
      <div className="section-padding">
        <Container>
          {/* --- Filter Buttons --- */}
          <div className="filter-buttons text-center mb-5" data-aos="fade-up">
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
          
          {/* --- Conditional Rendering for Loading/Error States --- */}
          {loading && <Loader />}
          {error && <p className="text-center text-danger">{error}</p>}
          
          {/* --- Portfolio Grid (with Animations) --- */}
          {!loading && !error && (
            <motion.div layout className="row g-4">
              <AnimatePresence>
                {filteredItems.length > 0 ? (
                  filteredItems.map(item => (
                    <motion.div
                      layout
                      key={item._id}
                      className="col-lg-4 col-md-6"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.4 }}
                    >
                      <div className="portfolio-card">
                        <LazyLoadImage
                          src={item.imageUrl}
                          alt={item.title}
                          className="portfolio-image"
                          effect="blur" // Adds a nice blurred placeholder while loading
                        />
                        <div className="portfolio-overlay">
                          <div className="portfolio-info">
                            <h5>{item.title}</h5>
                            <p>{item.category}</p>
                          </div>
                          <a href={item.link || '#'} target="_blank" rel="noopener noreferrer" className="portfolio-icon-link">
                            <FaExternalLinkAlt />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <p className="text-center w-100">No items found in this category.</p>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </Container>
      </div>
    </div>
  );
};

export default PortfolioPage;