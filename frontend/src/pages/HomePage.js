// src/pages/HomePage.js
import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

// Importing icons from the react-icons library
import { FaBullhorn, FaChartLine, FaPaintBrush, FaLaptopCode, FaRegLightbulb, FaHandshake, FaAward } from 'react-icons/fa';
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
              <h2 className="section-title text-start">Why Choose SV Media?</h2>
              <p className="section-intro text-start ps-0">You get more than just a service — you get a team that truly understands and supports your brand.</p>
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
      
      {/* 4. OUR CORE VALUES SECTION */}
      <div className="core-values-section section-padding">
        <div className="container text-center">
          <h2 className="section-title">Our Core Values</h2>
          <p className="section-intro">
            Our work is guided by strong values that shape how we think, plan, and deliver results for every client.
          </p>
          <div className="row g-4 mt-5">
            <div className="col-lg-4 col-md-6">
              <div className="value-card-home">
                <FaRegLightbulb className="value-icon-home" />
                <h5>Innovation</h5>
                <p>We stay updated with the latest trends, tools, and technology so your brand always stays fresh.</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="value-card-home">
                <FaHandshake className="value-icon-home" />
                <h5>Integrity</h5>
                <p>We believe in honesty and trust. We never make false promises and always keep things clear and transparent.</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="value-card-home">
                <FaAward className="value-icon-home" />
                <h5>Excellence</h5>
                <p>We pay close attention to every detail. We don’t believe in shortcuts, only in quality work that stands out.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* 5. CASE STUDY SECTION (using div) */}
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

      {/* 6. PRICING PACKAGES SECTION */}
      <div className="pricing-section section-padding bg-light">
          <div className="container text-center">
              <h2 className="section-title">Pricing & Packages</h2>
              <p className="section-intro">Transparent. Scalable. Designed to Deliver Results for businesses at different stages.</p>
              <div className="row g-4 mt-5">
                  {/* Basic Plan */}
                  <div className="col-lg-4">
                      <div className="pricing-card">
                          <div className="pricing-header">
                              <h3>Basic Plan</h3>
                              <p className="price">₹7,999<span>/month</span></p>
                          </div>
                          <ul className="pricing-features">
                              <li>3 Social Media Posts per Week</li>
                              <li>2 Reels per Month</li>
                              <li>Google My Business Setup</li>
                              <li>Basic Monthly Report</li>
                          </ul>
                          <Link to="/contact" className="btn btn-pricing">Choose Plan</Link>
                      </div>
                  </div>
                  {/* Growth Plan (Featured) */}
                  <div className="col-lg-4">
                      <div className="pricing-card featured">
                          <div className="pricing-header">
                              <span className="featured-badge">Most Popular</span>
                              <h3>Growth Plan</h3>
                              <p className="price">₹14,999<span>/month</span></p>
                          </div>
                          <ul className="pricing-features">
                              <li>5 Social Media Posts per Week</li>
                              <li>4 Reels per Month</li>
                              <li>Meta Ad Campaign Management</li>
                              <li>Basic SEO & Website Audit</li>
                              <li>Priority WhatsApp Support</li>
                          </ul>
                          <Link to="/contact" className="btn btn-pricing">Choose Plan</Link>
                      </div>
                  </div>
                   {/* Premium Plan */}
                  <div className="col-lg-4">
                      <div className="pricing-card">
                          <div className="pricing-header">
                              <h3>Premium Plan</h3>
                              <p className="price">₹24,999<span>/month</span></p>
                          </div>
                          <ul className="pricing-features">
                              <li>Daily Content Creation</li>
                              <li>Google + Meta Paid Ads</li>
                              <li>Monthly Photo/Video Shoot</li>
                              <li>Website Maintenance</li>
                          </ul>
                          <Link to="/contact" className="btn btn-pricing">Choose Plan</Link>
                      </div>
                  </div>
              </div>
          </div>
      </div>

      {/* 7. FINAL CTA SECTION (using div) */}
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