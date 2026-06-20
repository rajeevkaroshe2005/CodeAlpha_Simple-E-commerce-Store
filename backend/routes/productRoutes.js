// =============================================================
// Product Routes - Product listing and detail endpoints
// =============================================================
// This file defines the API routes for products:
// - GET /api/products      -> Get all products
// - GET /api/products/:id  -> Get a single product by ID
// =============================================================

const express = require('express');
const router = express.Router();

// Import controller functions
const {
  getAllProducts,
  getProductById,
} = require('../controllers/productController');

// =============================================================
// Route Definitions
// =============================================================

// @route   GET /api/products
// @desc    Fetch all products from the database
// @access  Public - anyone can browse products
router.get('/', getAllProducts);

// @route   GET /api/products/:id
// @desc    Fetch a single product by its MongoDB ObjectId
// @access  Public - anyone can view product details
// :id is a URL parameter that will be available as req.params.id
router.get('/:id', getProductById);

// Export the router for use in server.js
module.exports = router;
