
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  roll: { type: String, required: true, unique: true },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  phone: { type: String, required: true },
  course: { type: String, required: true },
  year: { type: String, required: true },
  sec: { type: String, required: true },
  password: { type: String, required: true, select: false },
  role: { type: String, default: 'student' }
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);
