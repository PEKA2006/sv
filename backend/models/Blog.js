// models/Blog.js
const mongoose = require('mongoose');

const BlogSchema = new mongoose.Schema({
  // Reference to the admin who created the post
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user', // This refers to the 'users' collection
  },
  title: {
    type: String,
    required: true,
  },
  shortDescription: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  // We will store the URL of the image.
  // File upload will be handled by a separate process.
  imageUrl: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('blog', BlogSchema);