// =============================================================
// Order Controller - Handles order placement and retrieval
// =============================================================
// This controller manages order-related operations:
// - Placing a new order (requires authentication)
// - Fetching all orders for the logged-in user
// =============================================================

const Order = require('../models/Order');

// =============================================================
// @desc    Place a new order
// @route   POST /api/orders
// @access  Private (requires authentication)
// =============================================================
const placeOrder = async (req, res) => {
  try {
    console.log('Order Request Body:', JSON.stringify(req.body, null, 2));
    const { items, shippingAddress, paymentMethod, paymentDetails } = req.body;

    // Validate that items are provided and the array is not empty
    if (!items || items.length === 0) {
      return res
        .status(400)
        .json({ message: 'No items provided for the order' });
    }

    // Calculate the total amount from all items
    // For each item, multiply price by quantity and sum them all up
    const totalAmount = items.reduce((sum, item) => {
      return sum + item.price * item.quantity;
    }, 0);

    // Create the order in the database
    // req.user._id comes from the 'protect' middleware (authenticated user)
    const order = await Order.create({
      user: req.user._id,
      items,
      shippingAddress,
      paymentMethod,
      paymentDetails,
      totalAmount,
    });

    // Return the created order with 201 (Created) status code
    res.status(201).json(order);
  } catch (error) {
    console.error('Place Order Error:', error.message);
    res.status(500).json({ message: 'Server error placing order' });
  }
};

// =============================================================
// @desc    Get all orders for the logged-in user
// @route   GET /api/orders/my
// @access  Private (requires authentication)
// =============================================================
const getUserOrders = async (req, res) => {
  try {
    // Find all orders belonging to the authenticated user
    // Sort by createdAt in descending order (newest first)
    const orders = await Order.find({ user: req.user._id }).sort('-createdAt');

    // Return the array of orders
    res.json(orders);
  } catch (error) {
    console.error('Get User Orders Error:', error.message);
    res.status(500).json({ message: 'Server error fetching orders' });
  }
};

// Export all controller functions
module.exports = { placeOrder, getUserOrders };
