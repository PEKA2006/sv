// src/pages/ManageBlogs.js
import React, { useState, useEffect } from 'react';
import api from '../api/api'; // Make sure you are using the centralized api
import { Link } from 'react-router-dom';
import './ManageBlogs.css';
import { FaPlus, FaEdit, FaTrash, FaTimes } from 'react-icons/fa';

const ManageBlogs = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [isFormVisible, setIsFormVisible] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    
    // We will store the entire blog object being edited, not just the ID
    const [editingBlog, setEditingBlog] = useState(null);

    const [formData, setFormData] = useState({
        title: '',
        shortDescription: '',
        content: '',
        imageUrl: ''
    });

    const token = localStorage.getItem('token');

    // Fetch all blogs
    const fetchBlogs = async () => {
        try {
            const response = await api.get('/api/blogs');
            setBlogs(response.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch blogs.');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBlogs();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        const config = { headers: { 'x-auth-token': token } };

        try {
            if (isEditing) {
                // Now we get the ID from the stored 'editingBlog' object
                await api.put(`/api/blogs/${editingBlog._id}`, formData, config);
            } else {
                await api.post('/api/blogs', formData, config);
            }
            fetchBlogs(); // Refresh the list
            resetForm();
        } catch (err) {
            setError('Failed to save blog post.');
        }
    };
    
    const handleEdit = (blog) => {
        setIsEditing(true);
        setEditingBlog(blog); // Store the entire blog object
        setFormData({
            title: blog.title,
            shortDescription: blog.shortDescription,
            content: blog.content,
            imageUrl: blog.imageUrl
        });
        setIsFormVisible(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this post?')) {
            try {
                await api.delete(`/api/blogs/${id}`, { headers: { 'x-auth-token': token } });
                fetchBlogs(); // Refresh the list
            } catch (err) {
                setError('Failed to delete blog post.');
            }
        }
    };

    const resetForm = () => {
        setIsFormVisible(false);
        setIsEditing(false);
        setEditingBlog(null); // Clear the stored blog object
        setFormData({ title: '', shortDescription: '', content: '', imageUrl: '' });
    };

    return (
        <div className="manage-blogs-page">
            <div className="container">
                <div className="page-header">
                    <h1>Manage Blog Posts</h1>
                    <Link to="/admin-dashboard" className="btn btn-back">Back to Dashboard</Link>
                </div>

                <button onClick={() => { resetForm(); setIsFormVisible(true); }} className="btn btn-add-new">
                    <FaPlus /> Add New Post
                </button>

                {error && <p className="error-message">{error}</p>}

                {isFormVisible && (
                    <div className="form-modal">
                        <div className="form-content">
                            <button onClick={resetForm} className="btn-close-form"><FaTimes /></button>
                            <h3>{isEditing ? 'Edit Post' : 'Add New Post'}</h3>
                            <form onSubmit={handleFormSubmit}>
                                <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Title" required />
                                <input type="text" name="imageUrl" value={formData.imageUrl} onChange={handleChange} placeholder="Image URL" required />
                                <textarea name="shortDescription" value={formData.shortDescription} onChange={handleChange} placeholder="Short Description" required rows="3"></textarea>
                                <textarea name="content" value={formData.content} onChange={handleChange} placeholder="Full Content" required rows="8"></textarea>
                                <button type="submit" className="btn btn-submit-form">{isEditing ? 'Update Post' : 'Create Post'}</button>
                            </form>
                        </div>
                    </div>
                )}

                <div className="blog-list-table-wrapper">
                    {loading ? <p>Loading posts...</p> : (
                        <table className="blog-list-table">
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {blogs.map(blog => (
                                    <tr key={blog._id}>
                                        <td>{blog.title}</td>
                                        <td>{new Date(blog.date).toLocaleDateString()}</td>
                                        <td>
                                            <button onClick={() => handleEdit(blog)} className="btn btn-action btn-edit"><FaEdit /></button>
                                            <button onClick={() => handleDelete(blog._id)} className="btn btn-action btn-delete"><FaTrash /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ManageBlogs;