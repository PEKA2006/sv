// routes/blogRoutes.js
const express = require('express');
const router = express.Router();
const {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
} = require('../controllers/blogController');
const { protect } = require('../middlewares/authMiddleware');

// === Public Routes ===
// Get all blog posts
router.get('/', getAllBlogs);

// Get a single blog post by ID
router.get('/:id', getBlogById);


// === Private Routes (require a valid token) ===
// Create a new blog post
router.post('/', protect, createBlog);

// Update a blog post
router.put('/:id', protect, updateBlog);

// Delete a blog post
router.delete('/:id', protect, deleteBlog);

module.exports = router;