// src/pages/BlogPage.js
import React, { useState, useEffect } from 'react';
import api from '../api/api'; // <-- IMPORT OUR API INSTANCE
import { Link } from 'react-router-dom';
import './BlogPage.css';
import Loader from '../components/Loader/Loader'; // <-- IMPORT LOADER

const BlogPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await api.get('/api/blogs'); // <-- USE API INSTANCE
        setBlogs(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load blog posts. Please try again later.');
        setLoading(false);
        console.error(err);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div className="blog-page">
      <div className="blog-hero-section bg-light">
        <div className="container text-center">
          <h1 className="hero-title">Our Blog</h1>
          <p className="hero-subtitle">
            Insights, trends, and stories from the world of digital marketing.
          </p>
        </div>
      </div>
      <div className="section-padding">
        <div className="container">
          {loading && <Loader />} {/* <-- USE LOADER COMPONENT */}
          {error && <p className="text-center text-danger">{error}</p>}
          
          {!loading && !error && (
            <div className="row g-4">
              {blogs.length > 0 ? (
                blogs.map(blog => (
                  <div key={blog._id} className="col-lg-4 col-md-6">
                    <div className="blog-card">
                      <img src={blog.imageUrl} alt={blog.title} className="blog-card-image" />
                      <div className="blog-card-content">
                        <h5 className="blog-card-title">{blog.title}</h5>
                        <p className="blog-card-description">{blog.shortDescription}</p>
                        <Link to={`/blog/${blog._id}`} className="btn-read-more">
                          Read More →
                        </Link>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center">No blog posts found.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;