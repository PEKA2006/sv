// src/pages/BlogDetailPage.js
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/api'; // <-- 1. IMPORT OUR API INSTANCE
import './BlogDetailPage.css';
import Loader from '../components/Loader/Loader'; // <-- 2. IMPORT THE LOADER

const BlogDetailPage = () => {
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const { id } = useParams();

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                // --- 3. THIS IS THE KEY CHANGE ---
                // OLD: const response = await axios.get(`http://localhost:5001/api/blogs/${id}`);
                // NEW:
                const response = await api.get(`/api/blogs/${id}`);
                setBlog(response.data);
                setLoading(false);
            } catch (err) {
                setError('Could not find the blog post.');
                setLoading(false);
                console.error(err);
            }
        };

        fetchBlog();
    }, [id]);

    if (loading) {
        // --- 4. USE THE LOADER COMPONENT ---
        return <div className="loading-container"><Loader /></div>;
    }

    if (error) {
        return <div className="error-container"><p>{error}</p></div>;
    }

    // This check is important in case the API returns an empty object
    if (!blog) {
        return <div className="error-container"><p>Blog post not found.</p></div>;
    }

    return (
        <div className="blog-detail-page">
            <div className="container">
                <Link to="/blog" className="btn-back-to-blog">← Back to All Posts</Link>
                
                <h1 className="blog-detail-title">{blog.title}</h1>
                <p className="blog-detail-meta">
                    Posted on {new Date(blog.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
                
                <img src={blog.imageUrl} alt={blog.title} className="blog-detail-image" />

                <div className="blog-detail-content">
                    {/* The content will be rendered as plain text. For rendering HTML from a rich text
                        editor securely, a library like DOMPurify would be needed. */}
                    {blog.content}
                </div>
            </div>
        </div>
    );
};

export default BlogDetailPage;