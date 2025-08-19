const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
email: {
  type: String,
  required: true,
  unique: true,
  match: [/^[^\d][\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/, 'Invalid email format or starts with number'],
},
  password: { type: String, required: true },
  role: { type: Number, default: 0 },  // 0 = user, 1 = admin
  resetOTP: { type: String },
  resetOTPExpiry: { type: Date }
});

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Method to match password
userSchema.methods.matchPassword = function (password) {
  return bcrypt.compare(password, this.password);
};

module.exports = mongoose.model('User', userSchema);
