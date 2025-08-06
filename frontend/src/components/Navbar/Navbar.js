// src/components/Navbar/Navbar.js
import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';
import logo from '../../assets/images/svmedia.png'; // Make sure you have your logo in src/assets/images/

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  // Function to run on scroll
  const handleScroll = () => {
    const offset = window.scrollY;
    setScrolled(offset > 50); // Becomes true after scrolling 50px
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Conditionally add the 'scrolled' class to the navbar
  const navbarClasses = `navbar navbar-expand-lg navbar-dark fixed-top ${scrolled ? 'scrolled' : ''}`;

  return (
    <nav className={navbarClasses}>
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          <img src={logo} alt="SV Media Logo" className="navbar-logo" />
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center">
            <li className="nav-item">
              <NavLink className="nav-link" to="/" end>Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/about">About</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/services">Services</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/portfolio">Portfolio</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/blog">Blog</NavLink>
            </li>
            <li className="nav-item ms-lg-3">
              <NavLink className="btn btn-cta" to="/contact">Contact Us</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;