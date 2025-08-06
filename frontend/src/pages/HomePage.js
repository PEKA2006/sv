// src/pages/HomePage.js
import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

// Importing icons from the react-icons library
import { FaBullhorn, FaChartLine, FaPaintBrush, FaLaptopCode } from 'react-icons/fa';
import { RiTeamFill } from 'react-icons/ri';
import { VscReport } from 'react-icons/vsc';

const HomePage = () => {
  return (
    <div className="homepage">
      {/* 1. HERO SECTION (using div) */}
      <div className="hero-section">
        <div className="hero-overlay"></div>
        <div className="container hero-content text-center">
          <h1 className="hero-title">Building Brands That Shine Online</h1>
          <p className="hero-subtitle">WEARESVMEDIA</p>
          <Link to="/contact" className="btn btn-cta-hero">
            Claim Your FREE Brand Audit
          </Link>
        </div>
      </div>

      {/* 2. OUR SERVICES SECTION (using div) */}
      <div className="services-section section-padding">
        <div className="container text-center">
          <h2 className="section-title">Our Services, At a Glance</h2>
          <p className="section-intro">
            From start to finish, we have the right tools, team, and strategies to make it happen.
          </p>
          <div className="row g-4 mt-5">
            <div className="col-lg-3 col-md-6">
              <div className="service-card">
                <FaBullhorn className="service-icon" />
                <h5 className="service-title">Social Media Marketing</h5>
                <p>We build a strong, engaging voice for your brand across all platforms.</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="service-card">
                <FaChartLine className="service-icon" />
                <h5 className="service-title">SEO & Paid Ads</h5>
                <p>We drive targeted traffic and maximize your ROI with data-driven campaigns.</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="service-card">
                <FaPaintBrush className="service-icon" />
                <h5 className="service-title">Creative Design</h5>
                <p>We design eye-catching posters, reels, and graphics that tell your story.</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="service-card">
                <FaLaptopCode className="service-icon" />
                <h5 className="service-title">Website Development</h5>
                <p>We create fast, responsive, and SEO-ready websites that convert visitors.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. WHY CHOOSE US SECTION (using div) */}
      <div className="why-choose-us-section section-padding bg-light">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070" 
                alt="Team working together" 
                className="img-fluid rounded-3 shadow"
              />
            </div>
            <div className="col-lg-6 ps-lg-5 mt-5 mt-lg-0">
              <h2 className="section-title">Why Choose SV Media?</h2>
              <p className="section-intro">You get more than just a service — you get a team that truly understands and supports your brand.</p>
              <div className="feature-item">
                <RiTeamFill className="feature-icon" />
                <div>
                  <h5>Team of Skilled Experts</h5>
                  <p>From designers to SEO specialists, our team works together to give you the best results.</p>
                </div>
              </div>
              <div className="feature-item">
                <VscReport className="feature-icon" />
                <div>
                  <h5>Transparent Results</h5>
                  <p>You’ll receive detailed monthly reports so you're never in the dark about your campaign's progress.</p>
                </div>
              </div>
              <Link to="/about" className="btn btn-outline-dark mt-4">Learn More About Us</Link>
            </div>
          </div>
        </div>
      </div>
      
      {/* 4. CASE STUDY SECTION (using div) */}
      <div className="case-study-section section-padding">
          <div className="container text-center">
              <h2 className="section-title">Proven Results</h2>
              <p className="section-intro">Here's how we helped a local business transform their online presence.</p>
              <div className="case-study-card">
                  <h3 className="client-name">Urban Fashion Studio – Hyderabad</h3>
                  <p className="problem-statement">
                    "The studio struggled with poor online visibility, minimal engagement, and low foot traffic. Despite quality products, they were virtually invisible online."
                  </p>
                  <div className="results-grid">
                      <div>
                          <span className="result-number">3.5x</span>
                          <p>Increase in Store Walk-ins</p>
                      </div>
                      <div>
                          <span className="result-number">5,000+</span>
                          <p>New Organic Followers</p>
                      </div>
                      <div>
                          <span className="result-number">₹1.2L+</span>
                          <p>Revenue from ₹30k Ad Spend</p>
                      </div>
                  </div>
              </div>
          </div>
      </div>

      {/* 5. FINAL CTA SECTION (using div) */}
      <div className="final-cta-section text-center">
        <div className="container">
          <h2>Ready to Grow Your Business?</h2>
          <p>Let's bring your brand to life with strategy, creativity, and consistency.</p>
          <Link to="/contact" className="btn btn-cta-hero mt-3">Get in Touch</Link>
        </div>
      </div>
    </div>
  );
};

export default HomePage;