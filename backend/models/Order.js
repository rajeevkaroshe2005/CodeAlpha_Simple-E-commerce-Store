// =============================================================
// Order Model - Defines the Order schema for MongoDB
// =============================================================
// This model represents a customer order in our e-commerce app.
// Each order is linked to a user and contains the ordered items,
// shipping address, total amount, and order status.
// =============================================================

const mongoose = require('mongoose');

// Define the Order schema with validation rules
const orderSchema = new mongoose.Schema({
  // Reference to the User who placed this order
  // This creates a relationship between Orders and Users collections
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // References the User model
    required: [true, 'Order must belong to a user'],
  },

  // Array of items in the order
  // Each item references a product and stores snapshot data (name, price)
  // so the order record remains accurate even if product details change later
  items: [
    {
      // Reference to the Product document
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product', // References the Product model
      },
      // Snapshot of product name at time of order
      name: {
        type: String,
      },
      // Snapshot of product price at time of order
      price: {
        type: Number,
      },
      // How many of this product were ordered
      quantity: {
        type: Number,
      },
    },
  ],

  // Shipping address details for delivery
  shippingAddress: {
    fullName: { type: String },
    address: { type: String },
    city: { type: String },
    state: { type: String },
    zipCode: { type: String },
    phone: { type: String },
  },

  // Total cost of all items in the order
  totalAmount: {
    type: Number,
    required: [true, 'Order must have a total amount'],
  },

  paymentMethod: {
    type: String,
    enum: ['Cash on Delivery', 'Card Payment', 'UPI Payment'],
    default: 'Cash on Delivery',
  },

  paymentDetails: {
    cardNumber: String,
    cardExpiry: String,
    cardCvv: String,
    upiId: String
  },

  // Current status of the order
  // Can only be one of the three defined values
  status: {
    type: String,
    enum: ['Processing', 'Shipped', 'Delivered'], // Only allow these values
    default: 'Processing', // New orders start as 'Processing'
  },

  // Timestamp for when the order was placed
  createdAt: {
    type: Date,
    default: Date.now, // Automatically set to current date/time
  },
});

// Create the Order model from the schema and export it
const Order = mongoose.model('Order', orderSchema);
module.exports = Order;
