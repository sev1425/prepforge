/**
 * Global Error Handler Middleware
 * 
 * WHY a global error handler?
 * - Without it, every controller needs try/catch with error responses (tons of duplication)
 * - This catches ALL errors in one place and sends a clean JSON response
 * - In development, we show the full error stack (for debugging)
 * - In production, we hide internal details (for security)
 * 
 * HOW IT WORKS:
 * - Express recognizes middleware with 4 parameters (err, req, res, next) as an error handler
 * - When any route/middleware calls next(error) or throws, Express skips to this handler
 */
const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  // Log error for developer (only in development)
  if (process.env.NODE_ENV === 'development') {
    console.error('❌ Error:', err);
  }

  // Mongoose: Bad ObjectId format (e.g., user sends "abc" as an ID)
  if (err.name === 'CastError') {
    error.message = 'Resource not found';
    error.statusCode = 404;
  }

  // Mongoose: Duplicate key (e.g., email already exists)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    error.message = `An account with this ${field} already exists`;
    error.statusCode = 400;
  }

  // Mongoose: Validation error (e.g., missing required fields)
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((val) => val.message);
    error.message = messages.join(', ');
    error.statusCode = 400;
  }

  // JWT: Token expired
  if (err.name === 'TokenExpiredError') {
    error.message = 'Session expired, please log in again';
    error.statusCode = 401;
  }

  res.status(error.statusCode || 500).json({
    success: false,
    error: error.message || 'Internal Server Error',
  });
};

module.exports = errorHandler;
