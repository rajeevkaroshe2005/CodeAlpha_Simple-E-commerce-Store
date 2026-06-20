// =============================================================
// Auth Routes - User authentication endpoints
// =============================================================
// This file defines the API routes for authentication:
// - POST /api/auth/register  -> Create a new user account
// - POST /api/auth/login     -> Log in to an existing account
// - GET  /api/auth/profile   -> Get logged-in user's profile
// =============================================================

const express = require('express');
const router = express.Router();

// Import controller functions
const { register, login, getProfile } = require('../controllers/authController');

// Import the authentication middleware
const { protect } = require('../middleware/auth');

// =============================================================
// Route Definitions
// =============================================================

// @route   POST /api/auth/register
// @desc    Register a new user and return a JWT token
// @access  Public - anyone can create an account
router.post('/register', register);

// @route   POST /api/auth/login
// @desc    Authenticate user and return a JWT token
// @access  Public - anyone can attempt to log in
router.post('/login', login);

// @route   GET /api/auth/profile
// @desc    Get the currently logged-in user's profile data
// @access  Private - requires a valid JWT token
// The 'protect' middleware runs first to verify the token
router.get('/profile', protect, getProfile);

// Export the router for use in server.js
module.exports = router;
