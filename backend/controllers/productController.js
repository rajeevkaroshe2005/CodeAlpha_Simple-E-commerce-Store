// =============================================================
// Product Controller - Handles product listing and details
// =============================================================
// This controller manages product-related operations:
// - Fetching all products for the storefront
// - Fetching a single product by its ID for the detail page
// =============================================================

const Product = require('../models/Product');

// =============================================================
// @desc    Get all products
// @route   GET /api/products
// @access  Public
// =============================================================
const getAllProducts = async (req, res) => {
  try {
    // Fetch all products from the database
    // Product.find({}) with an empty filter returns all documents
    const products = await Product.find({});

    // Return the array of products
    res.json(products);
  } catch (error) {
    console.error('Get All Products Error:', error.message);
    res.status(500).json({ message: 'Server error fetching products' });
  }
};

// =============================================================
// @desc    Get a single product by ID
// @route   GET /api/products/:id
// @access  Public
// =============================================================
const getProductById = async (req, res) => {
  try {
    // Find the product using the ID from the URL parameter
    const product = await Product.findById(req.params.id);

    // If no product is found with that ID, return a 404 error
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Return the found product
    res.json(product);
  } catch (error) {
    console.error('Get Product By ID Error:', error.message);
    res.status(500).json({ message: 'Server error fetching product' });
  }
};

// Export all controller functions
module.exports = { getAllProducts, getProductById };
