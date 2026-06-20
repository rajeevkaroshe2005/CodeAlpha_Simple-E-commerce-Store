// =============================================================
// Auth Controller - Handles user registration, login & profile
// =============================================================
// This controller manages all authentication-related operations:
// - Registering new users
// - Logging in existing users
// - Fetching the logged-in user's profile
// All responses include JWT tokens for session management.
// =============================================================

const User = require('../models/User');
const jwt = require('jsonwebtoken');

// =============================================================
// Helper Function - Generate JWT Token
// =============================================================
// Creates a JSON Web Token with the user's ID as the payload.
// The token expires in 30 days, after which the user must log in again.
// =============================================================
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d', // Token is valid for 30 days
  });
};

// =============================================================
// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
// =============================================================
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validate that all required fields are provided
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: 'Please provide name, email, and password' });
    }

    // Check if a user with this email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: 'A user with this email already exists' });
    }

    // Create the new user in the database
    // The password will be automatically hashed by the pre-save hook in the User model
    const user = await User.create({ name, email, password });

    // Generate a JWT token for the newly registered user
    const token = generateToken(user._id);

    // Return the token and user info (excluding password)
    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error('Register Error:', error.message);
    res.status(500).json({ message: 'Server error during registration' });
  }
};

// =============================================================
// @desc    Login an existing user
// @route   POST /api/auth/login
// @access  Public
// =============================================================
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate that email and password are provided
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: 'Please provide email and password' });
    }

    // Find the user by email in the database
    const user = await User.findOne({ email });

    // Check if user exists AND if the password matches
    // user.matchPassword() is the custom method defined in the User model
    if (user && (await user.matchPassword(password))) {
      // Generate a JWT token for the authenticated user
      const token = generateToken(user._id);

      // Return the token and user info
      res.json({
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      });
    } else {
      // Generic error message to prevent email enumeration attacks
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error('Login Error:', error.message);
    res.status(500).json({ message: 'Server error during login' });
  }
};

// =============================================================
// @desc    Get the logged-in user's profile
// @route   GET /api/auth/profile
// @access  Private (requires authentication)
// =============================================================
const getProfile = async (req, res) => {
  try {
    // req.user is already populated by the 'protect' middleware
    // It contains the user data without the password field
    res.json(req.user);
  } catch (error) {
    console.error('Get Profile Error:', error.message);
    res.status(500).json({ message: 'Server error fetching profile' });
  }
};

// Export all controller functions
module.exports = { register, login, getProfile };
