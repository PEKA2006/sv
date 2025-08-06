// models/Image.js
const mongoose = require('mongoose');

const ImageSchema = new mongoose.Schema({
  // Reference to the admin who uploaded it
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',
  },
  title: {
    type: String,
    required: true,
  },
  // URL of the image
  imageUrl: {
    type: String,
    required: true,
  },
  // Optional: A category for filtering (e.g., "Web Design", "Logo")
  category: {
    type: String,
    default: 'General',
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('image', ImageSchema);