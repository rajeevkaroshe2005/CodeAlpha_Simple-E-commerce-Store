// =============================================================
// Order Routes - Order placement and retrieval endpoints
// =============================================================
// This file defines the API routes for orders:
// - POST /api/orders     -> Place a new order
// - GET  /api/orders/my  -> Get all orders for logged-in user
// All order routes require authentication (protect middleware).
// =============================================================

const express = require('express');
const router = express.Router();

// Import controller functions
const { placeOrder, getUserOrders } = require('../controllers/orderController');

// Import the authentication middleware
const { protect } = require('../middleware/auth');

// =============================================================
// Route Definitions
// All routes below are protected - user must be logged in
// =============================================================

// @route   POST /api/orders
// @desc    Place a new order with items and shipping address
// @access  Private - requires authentication
router.post('/', protect, placeOrder);

// @route   GET /api/orders/my
// @desc    Get all orders placed by the logged-in user
// @access  Private - requires authentication
router.get('/my', protect, getUserOrders);

// Export the router for use in server.js
module.exports = router;
