// =============================================================
// Authentication Middleware - Protect routes with JWT
// =============================================================
// This middleware verifies JSON Web Tokens (JWT) to ensure
// that only authenticated users can access protected routes.
// It extracts the token from the Authorization header,
// verifies it, and attaches the user data to the request.
// =============================================================

const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * protect - Middleware function to authenticate requests.
 * 
 * How it works:
 * 1. Checks for a Bearer token in the Authorization header
 * 2. Verifies the token using the JWT_SECRET
 * 3. Finds the user in the database using the token's payload
 * 4. Attaches the user object to req.user (excluding password)
 * 5. Calls next() to proceed to the route handler
 * 
 * If authentication fails at any step, it returns a 401 error.
 */
const protect = async (req, res, next) => {
  let token;

  try {
    // Check if the Authorization header exists and starts with 'Bearer'
    // Format expected: "Bearer <token_string>"
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      // Extract the token by splitting "Bearer <token>" and taking the second part
      token = req.headers.authorization.split(' ')[1];

      // Verify the token using our secret key
      // This will throw an error if the token is invalid or expired
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Find the user by the ID stored in the token payload
      // .select('-password') excludes the password field from the result
      req.user = await User.findById(decoded.id).select('-password');

      // If user not found in database (maybe deleted after token was issued)
      if (!req.user) {
        return res.status(401).json({ message: 'User not found' });
      }

      // Authentication successful - proceed to the next middleware/route handler
      return next();
    }

    // If no token was found in the header
    if (!token) {
      return res
        .status(401)
        .json({ message: 'Not authorized, no token provided' });
    }
  } catch (error) {
    // Token verification failed (invalid, expired, or malformed)
    console.error('Auth Middleware Error:', error.message);
    return res
      .status(401)
      .json({ message: 'Not authorized, token is invalid' });
  }
};

// Export the protect middleware for use in route files
module.exports = { protect };
