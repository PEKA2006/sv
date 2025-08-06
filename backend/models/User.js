// models/User.js
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true, // Each email must be unique
  },
  password: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

// The first argument 'user' will be the name of the collection in the database.
// Mongoose automatically looks for the plural, lowercased version of your model name.
// Thus, the model 'User' is for the 'users' collection in the database.
module.exports = mongoose.model('user', UserSchema);