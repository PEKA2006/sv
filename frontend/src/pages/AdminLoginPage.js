// src/pages/AdminLoginPage.js
import React, { useState } from 'react';
import api from '../api/api'; // <-- IMPORT OUR API INSTANCE
import { useNavigate, Link } from 'react-router-dom';
import './AdminLoginPage.css';
import logo from '../assets/images/svmedia.png';

const AdminLoginPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const { email, password } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // --- THIS IS THE KEY CHANGE ---
      // OLD: const response = await axios.post('http://localhost:5001/api/auth/login', ...);
      // NEW:
      const response = await api.post('/api/auth/login', {
        email,
        password
      });
      
      localStorage.setItem('token', response.data.token);
      setLoading(false);
      alert('Login Successful!');
      navigate('/admin-dashboard');

    } catch (err) {
      const errorMessage = err.response?.data?.msg || 'Login failed. Please check your credentials.';
      setError(errorMessage);
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="login-form-container">
        <div className="text-center mb-4">
          <Link to="/">
            <img src={logo} alt="SV Media Logo" className="login-logo" />
          </Link>
        </div>
        <h2 className="text-center mb-4">Admin Portal</h2>
        <form onSubmit={handleSubmit}>
          {error && <div className="alert alert-danger">{error}</div>}
          <div className="form-group mb-3">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              className="form-control"
              id="email"
              name="email"
              value={email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group mb-4">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              className="form-control"
              id="password"
              name="password"
              value={password}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="btn btn-login w-100" disabled={loading}>
            {loading ? 'Logging In...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLoginPage;