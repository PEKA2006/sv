// src/pages/AdminDashboard.js
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './AdminDashboard.css';
import { FaEdit, FaSignOutAlt } from 'react-icons/fa';
import logo from '../assets/images/svmedia.png'; // Import the logo

const AdminDashboard = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/admin-login');
    };

    return (
        <div className="admin-dashboard-page">
            <div className="container">
                {/* Header with Logo */}
                <div className="dashboard-header">
                    <div className="dashboard-branding">
                        <Link to="/">
                            <img src={logo} alt="SV Media Logo" className="dashboard-logo" />
                        </Link>
                        <h1>Admin Dashboard</h1>
                    </div>
                    <button onClick={handleLogout} className="btn btn-logout">
                        <FaSignOutAlt /> 
                        <span>Logout</span>
                    </button>
                </div>
                
                {/* Welcome Message */}
                <div className="welcome-message">
                    <h4>Welcome, Admin!</h4>
                    <p>From here you can manage your website's content. Select an option below to get started.</p>
                </div>

                {/* Management Cards */}
                <div className="row g-4">
                    <div className="col-md-6">
                        <Link to="/admin/manage-blogs" className="dashboard-card-link">
                            <div className="dashboard-card">
                                <div className="card-icon-wrapper">
                                    <FaEdit />
                                </div>
                                <h4>Manage Blog</h4>
                                <p>Add, edit, or delete blog posts.</p>
                            </div>
                        </Link>
                    </div>

                    <div className="col-md-6">
                        <Link to="/admin/manage-portfolio" className="dashboard-card-link">
                            <div className="dashboard-card">
                                <div className="card-icon-wrapper">
                                    <FaEdit />
                                </div>
                                <h4>Manage Portfolio</h4>
                                <p>Add or remove portfolio items.</p>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;