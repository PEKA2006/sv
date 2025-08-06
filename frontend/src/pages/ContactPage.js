// src/pages/ContactPage.js
import React, { useState } from 'react';
import './ContactPage.css';
import { FaPhoneAlt, FaEnvelope, FaInstagram } from 'react-icons/fa';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would send this data to a backend endpoint.
    // For now, we'll just log it to the console.
    console.log('Form Submitted:', formData);
    alert('Thank you for your message! We will get back to you shortly.');
    setFormData({ name: '', email: '', subject: '', message: '' }); // Reset form
  };

  return (
    <div className="contact-page">
      {/* 1. HERO SECTION */}
      <div className="contact-hero-section bg-light">
        <div className="container text-center">
          <h1 className="hero-title">Get in Touch</h1>
          <p className="hero-subtitle">
            We’re ready when you are. Let’s bring your brand to life with strategy, creativity, and consistency.
          </p>
        </div>
      </div>

      {/* 2. CONTACT INFO & FORM SECTION */}
      <div className="section-padding">
        <div className="container">
          <div className="row g-5">
            {/* Left Side: Contact Info */}
            <div className="col-lg-5">
              <h2 className="contact-heading">Contact Information</h2>
              <p className="contact-subheading">
                Have a project in mind or just want to say hello? We'd love to hear from you.
              </p>
              <div className="contact-info-item">
                <FaPhoneAlt className="contact-icon" />
                <div>
                  <h5>Call / WhatsApp</h5>
                  <p>+91 9390228526</p>
                </div>
              </div>
              <div className="contact-info-item">
                <FaEnvelope className="contact-icon" />
                <div>
                  <h5>Email Us</h5>
                  <p>wearesvmedia@gmail.com</p>
                </div>
              </div>
              <div className="contact-info-item">
                <FaInstagram className="contact-icon" />
                <div>
                  <h5>Follow Us</h5>
                  <p>@wearesvmedia</p>
                </div>
              </div>
            </div>

            {/* Right Side: Contact Form */}
            <div className="col-lg-7">
              <div className="contact-form-wrapper">
                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <input type="text" name="name" className="form-control" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
                    </div>
                    <div className="col-md-6 mb-3">
                      <input type="email" name="email" className="form-control" placeholder="Your Email" value={formData.email} onChange={handleChange} required />
                    </div>
                  </div>
                  <div className="mb-3">
                    <input type="text" name="subject" className="form-control" placeholder="Subject" value={formData.subject} onChange={handleChange} required />
                  </div>
                  <div className="mb-3">
                    <textarea name="message" className="form-control" rows="6" placeholder="Your Message" value={formData.message} onChange={handleChange} required></textarea>
                  </div>
                  <button type="submit" className="btn btn-submit">Send Message</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;