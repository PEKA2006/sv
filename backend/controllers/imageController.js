// controllers/imageController.js
const Image = require('../models/Image');

// @desc    Add a portfolio image
// @route   POST /api/portfolio/images
// @access  Private
const addImage = async (req, res) => {
  const { title, imageUrl, category } = req.body;

  try {
    const newImage = new Image({
      title,
      imageUrl,
      category,
      user: req.user.id,
    });

    const image = await newImage.save();
    res.status(201).json(image);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get all portfolio images
// @route   GET /api/portfolio/images
// @access  Public
const getImages = async (req, res) => {
  try {
    const images = await Image.find().sort({ date: -1 });
    res.json(images);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Delete a portfolio image
// @route   DELETE /api/portfolio/images/:id
// @access  Private
const deleteImage = async (req, res) => {
  try {
    const image = await Image.findById(req.params.id);

    if (!image) {
      return res.status(404).json({ msg: 'Image not found' });
    }

    // Check user
    if (image.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'User not authorized' });
    }

    await image.deleteOne();
    res.json({ msg: 'Image removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

module.exports = {
  addImage,
  getImages,
  deleteImage,
};