// src/pages/ManageBlogs.js
import React, { useState, useEffect } from 'react';
import api from '../api/api';
import { Link } from 'react-router-dom';
import './ManageBlogs.css';
import { FaPlus, FaEdit, FaTrash, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

// ✅ IMPORT BOOTSTRAP FORM COMPONENTS
import { Form, Button } from 'react-bootstrap';

const ManageBlogs = () => {
    // ... (all your state and functions remain exactly the same) ...
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editingBlog, setEditingBlog] = useState(null);
    const [formData, setFormData] = useState({ title: '', shortDescription: '', content: '', imageUrl: '' });
    const token = localStorage.getItem('authToken');

     const fetchBlogs = async () => { /* ... same ... */ };
     useEffect(() => { fetchBlogs(); }, []);
     const handleChange = (e) => { /* ... same ... */ };
     const handleFormSubmit = async (e) => { /* ... same ... */ };
     const handleEdit = (blog) => { /* ... same ... */ };
     const handleDelete = async (id) => { /* ... same ... */ };
     const resetForm = () => { /* ... same ... */ };

    // COPY/PASTE EVERYTHING FROM HERE DOWN
    return (
        <div className="manage-blogs-page">
            <div className="container">
                <div className="page-header">
                    <h1>Manage Blog Posts</h1>
                    <Link to="/admin/dashboard" className="btn btn-back">Back to Dashboard</Link>
                </div>

                <Button onClick={() => { resetForm(); setIsFormVisible(true); }} className="btn-add-new">
                    <FaPlus className="me-2" /> Add New Post
                </Button>

                {error && <p className="error-message">{error}</p>}

                <AnimatePresence>
                    {isFormVisible && (
                        <motion.div className="form-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                            <motion.div className="form-content" initial={{ scale: 0.7, y: -50 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.7, y: -50 }}>
                                <Button onClick={resetForm} className="btn-close-form"><FaTimes /></Button>
                                <h3>{isEditing ? 'Edit Post' : 'Add New Post'}</h3>
                                
                                {/* ✅ USE REACT BOOTSTRAP COMPONENTS FOR THE FORM */}
                                <Form onSubmit={handleFormSubmit}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Title</Form.Label>
                                        <Form.Control type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Enter blog title" required />
                                    </Form.Group>

                                    <Form.Group className="mb-3">
                                        <Form.Label>Image URL</Form.Label>
                                        <Form.Control type="text" name="imageUrl" value={formData.imageUrl} onChange={handleChange} placeholder="https://example.com/image.jpg" required />
                                    </Form.Group>

                                    <Form.Group className="mb-3">
                                        <Form.Label>Short Description</Form.Label>
                                        <Form.Control as="textarea" name="shortDescription" value={formData.shortDescription} onChange={handleChange} placeholder="A brief summary for the blog list" required rows={3} />
                                    </Form.Group>

                                    <Form.Group className="mb-3">
                                        <Form.Label>Full Content</Form.Label>
                                        <Form.Control as="textarea" name="content" value={formData.content} onChange={handleChange} placeholder="The main content of the blog post" required rows={8} />
                                    </Form.Group>

                                    <Button type="submit" className="btn-submit-form">
                                        {isEditing ? 'Update Post' : 'Create Post'}
                                    </Button>
                                </Form>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                 {/* The blog grid remains the same */}
                 {loading ? <p>Loading posts...</p> : (
                    <motion.div layout className="blog-grid">
                        <AnimatePresence>
                            {blogs.map(blog => (
                                <motion.div 
                                    layout 
                                    initial={{ opacity: 0, scale: 0.8 }} 
                                    animate={{ opacity: 1, scale: 1 }} 
                                    exit={{ opacity: 0, scale: 0.8 }} 
                                    transition={{ duration: 0.3 }}
                                    key={blog._id}
                                >
                                    <div className="blog-card-admin">
                                        <img src={blog.imageUrl} alt={blog.title} className="blog-card-image" />
                                        <div className="blog-card-content">
                                            <h5 className="blog-card-title">{blog.title}</h5>
                                            <p className="blog-card-date">{new Date(blog.date).toLocaleDateString()}</p>
                                            <div className="blog-card-actions">
                                                <button onClick={() => handleEdit(blog)} className="btn btn-action btn-edit"><FaEdit /></button>
                                                <button onClick={() => handleDelete(blog._id)} className="btn btn-action btn-delete"><FaTrash /></button>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default ManageBlogs;