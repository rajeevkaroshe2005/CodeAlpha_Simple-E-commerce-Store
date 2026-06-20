// =============================================================
// Product Model - Defines the Product schema for MongoDB
// =============================================================
// This model represents a product in our e-commerce store.
// Each product has a name, description, price, image URL,
// category, and stock count.
// =============================================================

const mongoose = require('mongoose');

// Define the Product schema with validation rules
const productSchema = new mongoose.Schema({
  // Product name - displayed on the storefront
  name: {
    type: String,
    required: [true, 'Please provide a product name'],
  },

  // Detailed product description
  description: {
    type: String,
    required: [true, 'Please provide a product description'],
  },

  // Product price in USD
  price: {
    type: Number,
    required: [true, 'Please provide a product price'],
  },

  // URL to the product image
  image: {
    type: String,
    required: [true, 'Please provide a product image URL'],
  },

  // Product category (e.g., Electronics, Clothing, Accessories)
  category: {
    type: String,
    required: [true, 'Please provide a product category'],
  },

  // Number of items available in stock
  stock: {
    type: Number,
    required: [true, 'Please provide the stock quantity'],
    default: 0, // Default to 0 (out of stock) if not specified
  },

  // Timestamp for when the product was added to the store
  createdAt: {
    type: Date,
    default: Date.now, // Automatically set to current date/time
  },
});

// Create the Product model from the schema and export it
const Product = mongoose.model('Product', productSchema);
module.exports = Product;
