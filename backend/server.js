// =============================================================
// Express Server - Main entry point for the e-commerce backend
// =============================================================
// This is the main server file that:
// 1. Loads environment variables from .env
// 2. Connects to MongoDB
// 3. Sets up Express middleware (CORS, JSON parsing)
// 4. Mounts all API routes
// 5. Serves the frontend static files
// 6. Starts listening for incoming requests
// =============================================================

const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');

// Load environment variables from .env file in the project root
dotenv.config();

// Import the database connection function
const connectDB = require('./config/db');

// Import route handlers
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

// =============================================================
// Initialize Express App
// =============================================================
const app = express();

// =============================================================
// Connect to MongoDB
// =============================================================
// This establishes the database connection before the server
// starts accepting requests.
connectDB();

// =============================================================
// Middleware Setup
// =============================================================

// Enable CORS (Cross-Origin Resource Sharing)
// This allows the frontend to make API requests to the backend
// even if they're on different ports during development
app.use(cors());

// Parse incoming JSON request bodies
// This allows us to access req.body for POST/PUT requests
app.use(express.json());

// =============================================================
// API Routes
// =============================================================
// Each route file handles a specific group of endpoints.
// The first argument is the base path prefix for that group.

// Auth routes: /api/auth/register, /api/auth/login, /api/auth/profile
app.use('/api/auth', authRoutes);

// Product routes: /api/products, /api/products/:id
app.use('/api/products', productRoutes);

// Order routes: /api/orders, /api/orders/my
app.use('/api/orders', orderRoutes);

// =============================================================
// Serve Frontend Static Files
// =============================================================
// Serve all static files (HTML, CSS, JS, images) from the frontend folder.
// path.join ensures the correct path regardless of the operating system.
app.use(express.static(path.join(__dirname, '../frontend')));

// =============================================================
// Catch-All Route - Serve Frontend for Non-API Routes
// =============================================================
// For any route that is NOT an API endpoint, serve the frontend's
// index.html file. This enables client-side routing (SPA behavior).
// The '*' wildcard matches any route not already handled above.
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// =============================================================
// Start the Server
// =============================================================
// Use the PORT from environment variables, or default to 5000
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server is running at http://localhost:${PORT}`);
});
