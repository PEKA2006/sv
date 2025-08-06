// src/components/Footer/Footer.js
import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
import logo from '../../assets/images/svmedia.png';
import { FaPhoneAlt, FaEnvelope, FaInstagram } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="site-footer">
            <div className="container">
                <div className="row">
                    {/* Column 1: Brand Info */}
                    <div className="col-lg-4 col-md-6">
                        <div className="footer-widget">
                            <img src={logo} alt="SV Media Logo" className="footer-logo" />
                            <p className="footer-tagline">Your Growth Is Our Mission.</p>
                            <p>From social media to search engines, from local visibility to national recognition — we’ve got your brand covered.</p>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="col-lg-2 col-md-6">
                        <div className="footer-widget">
                            <h5 className="widget-title">Quick Links</h5>
                            <ul className="footer-links">
                                <li><Link to="/about">About Us</Link></li>
                                <li><Link to="/services">Services</Link></li>
                                <li><Link to="/portfolio">Portfolio</Link></li>
                                <li><Link to="/blog">Blog</Link></li>
                            </ul>
                        </div>
                    </div>

                    {/* Column 3: Contact Info */}
                    <div className="col-lg-3 col-md-6">
                        <div className="footer-widget">
                            <h5 className="widget-title">Contact Us</h5>
                            <div className="contact-info-footer">
                                <p><FaPhoneAlt className="footer-icon" /> +91 9390228526</p>
                                <p><FaEnvelope className="footer-icon" /> wearesvmedia@gmail.com</p>
                            </div>
                        </div>
                    </div>
                    
                    {/* Column 4: Social Media */}
                    <div className="col-lg-3 col-md-6">
                        <div className="footer-widget">
                            <h5 className="widget-title">Follow Us</h5>
                            <p>Stay updated with our latest news and projects.</p>
                            <div className="social-icons">
                                <a href="https://instagram.com/wearesvmedia" target="_blank" rel="noopener noreferrer">
                                    <FaInstagram />
                                </a>
                                {/* Add other social links here if needed */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Sub-Footer for Copyright and Credit */}
            <div className="sub-footer">
                <div className="container sub-footer-content">
                    <p className="copyright-text">
                        © {new Date().getFullYear()} SV Media. All Rights Reserved.
                    </p>
                    <p className="credit-text">
                        Designed by <a href="https://your-codeminds-link.com" target="_blank" rel="noopener noreferrer">CodeMinds</a>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;