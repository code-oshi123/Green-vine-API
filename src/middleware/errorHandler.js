/**
 * Global Error Handler Middleware
 * Catches all errors and sends consistent error responses
 * Must be defined AFTER all routes
 */

/**
 * Handle invalid JSON in request body
 * This catches SyntaxError thrown by express.json() middleware
 */
const handleInvalidJSON = (err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON format',
      error: 'Request body contains malformed JSON'
    });
  }
  next(err);
};

/**
 * Global error handler
 * Catches any errors not handled by other middleware
 */
const globalErrorHandler = (err, req, res, next) => {
  // Log error for debugging (in production, use proper logging service)
  console.error('Error occurred:', err);

  // Determine status code
  const statusCode = err.statusCode || err.status || 500;

  // Send error response
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'production' 
      ? 'An error occurred' 
      : err.stack // Only show stack trace in development
  });
};

/**
 * Handle 404 - Route Not Found
 * This should be defined after all valid routes
 */
const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    requestedUrl: req.originalUrl,
    availableRoutes: [
      'GET /products',
      'POST /products',
      'GET /subscriptions',
      'POST /subscriptions'
    ]
  });
};

module.exports = {
  handleInvalidJSON,
  globalErrorHandler,
  notFoundHandler
};