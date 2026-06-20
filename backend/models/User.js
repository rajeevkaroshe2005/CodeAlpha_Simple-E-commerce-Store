// =============================================================
// User Model - Defines the User schema for MongoDB
// =============================================================
// This model represents a user in our e-commerce application.
// It includes password hashing for security and a method
// to compare passwords during login.
// =============================================================

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Define the User schema with validation rules
const userSchema = new mongoose.Schema({
  // User's full name - required field
  name: {
    type: String,
    required: [true, 'Please provide your name'],
  },

  // User's email - must be unique and stored in lowercase
  email: {
    type: String,
    required: [true, 'Please provide your email'],
    unique: true,
    lowercase: true, // Automatically convert email to lowercase
  },

  // User's password - minimum 6 characters for security
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: [6, 'Password must be at least 6 characters long'],
  },

  // Timestamp for when the user account was created
  createdAt: {
    type: Date,
    default: Date.now, // Automatically set to current date/time
  },
});

// =============================================================
// Pre-save Middleware - Hash password before saving to database
// =============================================================
// This runs automatically BEFORE a user document is saved.
// It only hashes the password if it has been modified (or is new),
// preventing re-hashing an already hashed password on updates.
// =============================================================
userSchema.pre('save', async function (next) {
  // Skip hashing if the password field hasn't been modified
  if (!this.isModified('password')) {
    return next();
  }

  // Generate a salt with 10 rounds (higher = more secure but slower)
  const salt = await bcrypt.genSalt(10);

  // Hash the plain text password with the generated salt
  this.password = await bcrypt.hash(this.password, salt);

  // Continue with the save operation
  next();
});

// =============================================================
// Instance Method - Compare entered password with hashed password
// =============================================================
// This method is available on every user document instance.
// It's used during login to verify the entered password matches
// the hashed password stored in the database.
// =============================================================
userSchema.methods.matchPassword = async function (enteredPassword) {
  // bcrypt.compare handles the hashing of enteredPassword and comparison
  return await bcrypt.compare(enteredPassword, this.password);
};

// Create the User model from the schema and export it
const User = mongoose.model('User', userSchema);
module.exports = User;
