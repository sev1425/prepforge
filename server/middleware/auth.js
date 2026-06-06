const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Authentication Middleware
 * 
 * WHAT IS MIDDLEWARE?
 * - A function that runs BETWEEN the request arriving and your controller handling it
 * - Think of it as a security checkpoint at an airport
 * - Request → [Auth Middleware: "Show me your token"] → Controller
 * 
 * HOW IT WORKS:
 * 1. Client sends: Authorization: Bearer eyJhbGciOiJIUz...
 * 2. We extract the token (remove "Bearer " prefix)
 * 3. jwt.verify() checks if the token is valid and not expired
 * 4. We find the user in the database using the ID from the token
 * 5. We attach the user to req.user so controllers can access it
 * 6. If anything fails → 401 Unauthorized
 */
const protect = async (req, res, next) => {
  let token;

  // Check if Authorization header exists and starts with "Bearer"
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1]; // "Bearer TOKEN" → "TOKEN"
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      error: 'Not authorized - no token provided',
    });
  }

  try {
    // Verify the token using the same secret that was used to create it
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find the user and attach to request (exclude password)
    req.user = await User.findById(decoded.id);

    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Not authorized - user not found',
      });
    }

    next(); // Token is valid, continue to the controller
  } catch (error) {
    return res.status(401).json({
      success: false,
      error: 'Not authorized - invalid token',
    });
  }
};

module.exports = { protect };
