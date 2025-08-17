// src/pages/ServicesPage.js
import React from 'react';
import { Link } from 'react-router-dom';
import './ServicesPage.css';

// Importing icons
import { FaBullhorn, FaPenFancy, FaSearch, FaMousePointer, FaLaptopCode, FaCameraRetro } from 'react-icons/fa';
import { BsCheck2Circle } from 'react-icons/bs';

const ServicesPage = () => {
  return (
    <div className="services-page">
      {/* 1. HERO SECTION - Now with a light background class */}
      <div className="services-hero-section bg-light">
        <div className="container text-center">
          <h1 className="hero-title">Our Services</h1>
          <p className="hero-subtitle">
            We offer complete marketing services from start to finish. Whether you’re just starting out or looking to scale your business online, we have the right tools, team, and strategies to make it happen.
          </p>
        </div>
      </div>

      {/* 2. SERVICES GRID SECTION */}
      <div className="section-padding">
        <div className="container">
          <div className="row g-4">
            {/* Cards 1-6... (This section remains unchanged) */}
             <div className="col-lg-4 col-md-6">
              <div className="service-grid-card">
                <FaBullhorn className="grid-icon" />
                <h5>Social Media Marketing</h5>
                <p>Building a strong, engaging voice for your brand across all platforms.</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="service-grid-card">
                <FaPenFancy className="grid-icon" />
                <h5>Content Marketing</h5>
                <p>Writing original, SEO-friendly content that builds trust and drives action.</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="service-grid-card">
                <FaSearch className="grid-icon" />
                <h5>SEO & SMO</h5>
                <p>Improving your visibility on search engines and social media to be seen.</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="service-grid-card">
                <FaMousePointer className="grid-icon" />
                <h5>Paid Advertising</h5>
                <p>Running smart, targeted, and ROI-focused ad campaigns that convert.</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="service-grid-card">
                <FaLaptopCode className="grid-icon" />
                <h5>Website Development</h5>
                <p>Creating fast, responsive, and SEO-ready websites that are designed to convert.</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="service-grid-card">
                <FaCameraRetro className="grid-icon" />
                <h5>Creative Studio</h5>
                <p>Designing eye-catching posters, reels, and videos that stop the scroll.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* 3. DETAILED SERVICES SECTION - UPDATED WITH IMAGES */}
      <div className="detailed-services-section section-padding bg-light">
        <div className="container">
            {/* Social Media Marketing Detail - Image on the RIGHT */}
            <div className="service-detail-item row align-items-center">
              <div className="col-lg-6">
                <h2 className="section-title">Social Media Marketing</h2>
                <p className="section-intro text-start ps-0">Your social media presence is your brand’s first impression. We create meaningful connections that lead to trust, loyalty, and conversions.</p>
                <ul className="service-features-list">
                  <li><BsCheck2Circle className="check-icon" /> Profile Setup, Audit & Optimization</li>
                  <li><BsCheck2Circle className="check-icon" /> Creative Post & Reels Design</li>
                  <li><BsCheck2Circle className="check-icon" /> Content Calendar Planning & Scheduling</li>
                  <li><BsCheck2Circle className="check-icon" /> Monthly Performance Reports</li>
                </ul>
              </div>
              <div className="col-lg-6">
                <img src="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1974" alt="Social Media Marketing" className="img-fluid rounded-3 shadow-sm" />
              </div>
            </div>

            {/* Content Marketing Detail - Image on the LEFT */}
            <div className="service-detail-item row align-items-center">
              <div className="col-lg-6 order-lg-2">
                <h2 className="section-title">Content Marketing & Writing</h2>
                <p className="section-intro text-start ps-0">Great content is the heart of digital marketing. We create content that’s 100% original, SEO-friendly, and perfectly matches your brand’s tone and goals.</p>
                <ul className="service-features-list">
                  <li><BsCheck2Circle className="check-icon" /> Compelling Website & Landing Page Content</li>
                  <li><BsCheck2Circle className="check-icon" /> SEO Blogs & Long-Form Articles</li>
                  <li><BsCheck2Circle className="check-icon" /> High-Converting Ad Copy & CTA Writing</li>
                  <li><BsCheck2Circle className="check-icon" /> Engaging Emailers & Newsletters</li>
                </ul>
              </div>
              <div className="col-lg-6 order-lg-1">
                 <img src="https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1973" alt="Content Marketing" className="img-fluid rounded-3 shadow-sm" />
              </div>
            </div>

            {/* Website Development Detail - Image on the RIGHT */}
            <div className="service-detail-item row align-items-center">
              <div className="col-lg-6">
                <h2 className="section-title">Website Development</h2>
                <p className="section-intro text-start ps-0">Your website is your digital storefront. We deliver high-quality, SEO-ready websites tailored to your goals.</p>
                 <ul className="service-features-list">
                  <li><BsCheck2Circle className="check-icon" /> Fully Responsive on All Devices</li>
                  <li><BsCheck2Circle className="check-icon" /> SEO-Ready Structure for Better Ranking</li>
                  <li><BsCheck2Circle className="check-icon" /> Fast Loading for Better User Experience</li>
                  <li><BsCheck2Circle className="check-icon" /> Secure with SSL and Spam Protection</li>
                </ul>
              </div>
              <div className="col-lg-6">
                <img src="https://images.unsplash.com/photo-1593642532744-d377ab507dc8?q=80&w=2070" alt="Website Development" className="img-fluid rounded-3 shadow-sm" />
              </div>
            </div>
        </div>
      </div>

       {/* 4. FINAL CTA SECTION */}
      <div className="final-cta-section text-center">
        <div className="container">
          <h2>Have a Project in Mind?</h2>
          <p>Let's discuss how our services can help you achieve your business goals.</p>
          <Link to="/contact" className="btn btn-cta-hero mt-3">Request a Quote</Link>
        </div>
      </div>
    </div>
    
  );
};

export default ServicesPage;