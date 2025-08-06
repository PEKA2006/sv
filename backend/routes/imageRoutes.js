// routes/imageRoutes.js
const express = require('express');
const router = express.Router();
const { addImage, getImages, deleteImage } = require('../controllers/imageController');
const { protect } = require('../middlewares/authMiddleware');

// Get all images (Public)
router.get('/', getImages);

// Add an image (Private)
router.post('/', protect, addImage);

// Delete an image (Private)
router.delete('/:id', protect, deleteImage);

module.exports = router;