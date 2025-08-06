// src/pages/AboutPage.js
import React from 'react';
import { Link } from 'react-router-dom';
import './AboutPage.css';

// Import icons for the core values section
import { FaRegLightbulb, FaHandshake, FaChartBar, FaUsers, FaAward } from 'react-icons/fa';
import { FaQuoteLeft } from 'react-icons/fa6';

const AboutPage = () => {
  return (
    <div className="about-page">
      {/* 1. HERO SECTION */}
      <div className="about-hero-section">
        <div className="hero-overlay"></div>
        <div className="container hero-content text-center">
          <h1 className="hero-title">Who We Are</h1>
          <p className="hero-subtitle">We are a team of passionate digital experts who believe in working with honesty, giving our clients clear strategies and real results.</p>
        </div>
      </div>

      {/* 2. OUR STORY SECTION */}
      <div className="section-padding">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h2 className="section-title">Our Story</h2>
              <p className="text-muted">At SV Media, we help businesses grow by telling their stories online in the most creative and effective ways. In today’s digital world, just having a product or service is not enough — people need to know about it, connect with it, and trust it. That’s where we come in.</p>
              <p className="text-muted">We create powerful content, manage online platforms, run targeted marketing campaigns, and use advanced tools to track results and improve performance. What makes us different is our focus on three things: Creativity, Data, and Honest Storytelling.</p>
            </div>
            <div className="col-lg-6 text-center">
              <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070" alt="SV Media Team" className="img-fluid rounded-3 shadow-lg" />
            </div>
          </div>
        </div>
      </div>

      {/* 3. MISSION & VISION SECTION */}
      <div className="section-padding bg-light">
        <div className="container">
          <div className="row">
            <div className="col-md-6 mission-vision-card">
              <FaQuoteLeft className="quote-icon" />
              <h3>Our Mission</h3>
              <p>To empower businesses — whether they are just starting or already growing — with the right digital tools and strategies. We offer custom digital solutions based on each client's needs.</p>
            </div>
            <div className="col-md-6 mission-vision-card">
              <FaQuoteLeft className="quote-icon" />
              <h3>Our Vision</h3>
              <p>To lead the digital transformation in our region and beyond by helping businesses of all sizes succeed online. We want to ensure businesses don’t get left behind in the digital age.</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* 4. OUR CORE VALUES SECTION */}
      <div className="section-padding">
        <div className="container text-center">
          <h2 className="section-title">Our Core Values</h2>
          <p className="section-intro">Our work is guided by strong values that shape how we think, plan, and deliver results for every client.</p>
          <div className="row g-4 mt-5">
            <div className="col-lg-4 col-md-6">
              <div className="value-card">
                <FaRegLightbulb className="value-icon" />
                <h5>Innovation</h5>
                <p>We stay updated with the latest trends, tools, and technology so your brand always stays fresh and modern.</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="value-card">
                <FaHandshake className="value-icon" />
                <h5>Integrity</h5>
                <p>We believe in honesty and trust. We never make false promises and always keep things clear and transparent.</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="value-card">
                <FaChartBar className="value-icon" />
                <h5>Results-Oriented</h5>
                <p>Every rupee you spend is treated like an investment. We use data to make smart decisions and get real results.</p>
              </div>
            </div>
             <div className="col-lg-4 col-md-6">
              <div className="value-card">
                <FaUsers className="value-icon" />
                <h5>Client-Centric</h5>
                <p>Your business is not just another project for us — it’s a partnership. Your success is our success.</p>
              </div>
            </div>
             <div className="col-lg-4 col-md-6">
              <div className="value-card">
                <FaAward className="value-icon" />
                <h5>Excellence</h5>
                <p>We pay close attention to every detail. We don’t believe in shortcuts, only in quality work that stands out.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

       {/* 5. FINAL CTA SECTION */}
      <div className="final-cta-section text-center">
        <div className="container">
          <h2>Ready to Partner With Us?</h2>
          <p>Let's discuss how we can help your brand achieve its goals.</p>
          <Link to="/contact" className="btn btn-cta-hero mt-3">Let's Talk</Link>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;