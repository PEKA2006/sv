// src/pages/ManagePortfolio.js
import React, { useState, useEffect } from 'react';
import api from '../api/api';
import { Link } from 'react-router-dom';
import './ManagePortfolio.css';
import { FaPlus, FaEdit, FaTrash, FaTimes } from 'react-icons/fa';

// Import animation components
import { motion, AnimatePresence } from 'framer-motion';

const ManagePortfolio = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    
    // Add a categories array for the dropdown
    const categories = ['Branding', 'Web Design', 'Marketing'];

    const [formData, setFormData] = useState({
        title: '',
        category: categories[0], // Default to the first category
        imageUrl: ''
    });

    const token = localStorage.getItem('authToken');

    const fetchItems = async () => {
        try {
            setLoading(true);
            const response = await api.get('/api/portfolio/images');
            setItems(response.data);
        } catch (err) {
            setError('Failed to fetch portfolio items.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchItems();
    }, []);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const apiCall = isEditing 
            ? api.put(`/api/portfolio/images/${editingItem._id}`, formData, config)
            : api.post('/api/portfolio/images', formData, config);

        try {
            await apiCall;
            fetchItems();
            resetForm();
        } catch (err) {
            setError('Failed to save portfolio item.');
            console.error(err);
        }
    };
    
    const handleEdit = (item) => {
        setIsEditing(true);
        setEditingItem(item);
        setFormData({
            title: item.title,
            category: item.category,
            imageUrl: item.imageUrl
        });
        setIsFormVisible(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this item?')) {
            try {
                await api.delete(`/api/portfolio/images/${id}`, { headers: { Authorization: `Bearer ${token}` } });
                fetchItems();
            } catch (err) {
                setError('Failed to delete portfolio item.');
                console.error(err);
            }
        }
    };

    const resetForm = () => {
        setIsFormVisible(false);
        setIsEditing(false);
        setEditingItem(null);
        setFormData({ title: '', category: categories[0], imageUrl: '' });
    };

    return (
        <div className="manage-portfolio-page">
            <div className="container">
                <div className="page-header">
                    <h1>Manage Portfolio</h1>
                    <Link to="/admin/dashboard" className="btn btn-back">Back to Dashboard</Link>
                </div>

                <button onClick={() => { resetForm(); setIsFormVisible(true); }} className="btn btn-add-new">
                    <FaPlus className="me-2" /> Add New Item
                </button>

                {error && <p className="error-message">{error}</p>}

                <AnimatePresence>
                    {isFormVisible && (
                        <motion.div className="form-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                            <motion.div className="form-content" initial={{ scale: 0.7 }} animate={{ scale: 1 }} exit={{ scale: 0.7 }}>
                                <button onClick={resetForm} className="btn-close-form"><FaTimes /></button>
                                <h3>{isEditing ? 'Edit Item' : 'Add New Item'}</h3>
                                <form onSubmit={handleFormSubmit}>
                                    <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Title" required />
                                    <input type="text" name="imageUrl" value={formData.imageUrl} onChange={handleChange} placeholder="Image URL" required />
                                    <select name="category" value={formData.category} onChange={handleChange} required>
                                        {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                                    </select>
                                    <button type="submit" className="btn btn-submit-form">{isEditing ? 'Update Item' : 'Create Item'}</button>
                                </form>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {loading ? <p>Loading items...</p> : (
                    <motion.div layout className="portfolio-grid">
                        <AnimatePresence>
                            {items.map(item => (
                                <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key={item._id}>
                                    <div className="portfolio-card-admin">
                                        <img src={item.imageUrl} alt={item.title} className="portfolio-card-image" />
                                        <div className="portfolio-card-overlay">
                                            <div>
                                                <h5 className="portfolio-card-title">{item.title}</h5>
                                                <p className="portfolio-card-category">{item.category}</p>
                                            </div>
                                        </div>
                                        <div className="portfolio-card-actions">
                                            <button onClick={() => handleEdit(item)} className="btn btn-action btn-edit"><FaEdit /></button>
                                            <button onClick={() => handleDelete(item._id)} className="btn btn-action btn-delete"><FaTrash /></button>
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

export default ManagePortfolio;