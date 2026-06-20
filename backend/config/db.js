// =============================================================
// Database Configuration - MongoDB Connection using Mongoose
// =============================================================
// This file handles the connection to our MongoDB database.
// It reads the connection string from environment variables
// for security (never hardcode database credentials!).
// =============================================================

const mongoose = require('mongoose');

/**
 * connectDB - Connects to MongoDB using the MONGO_URI from environment variables.
 * This function is called once when the server starts.
 * Mongoose handles connection pooling and reconnection automatically.
 */
const connectDB = async () => {
  try {
    // Attempt to connect to MongoDB using the URI from .env file
    const conn = await mongoose.connect(process.env.MONGO_URI);

    // Log a success message with the host name
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // Log the error message if connection fails
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.warn('⚠️  Warning: Backend is running, but database connection failed. Database features will not work.');
  }
};

// Export the connectDB function so it can be used in server.js
module.exports = connectDB;
