/**
 * Express Application Configuration
 * This file sets up the Express app with all middleware and routes
 */

const express = require('express');
const app = express();

// Import middleware
const requestLogger = require('./middleware/requestLogger');
const { 
  handleInvalidJSON, 
  globalErrorHandler, 
  notFoundHandler 
} = require('./middleware/errorHandler');

// Import routes
const productRoutes = require('./routes/products');
const subscriptionRoutes = require('./routes/subscriptions');

// ==================== MIDDLEWARE ====================

/**
 * Built-in middleware for parsing JSON
 * Must come BEFORE routes that need to access req.body
 */
app.use(express.json());

/**
 * Custom middleware: Request logger
 * Logs all incoming requests with timestamp
 */
app.use(requestLogger);

/**
 * Handle invalid JSON errors
 * Must come after express.json()
 */
app.use(handleInvalidJSON);

// ==================== ROUTES ====================

/**
 * Root endpoint - API information
 */
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to GreenVine Market API',
    version: '1.0.0',
    endpoints: {
      products: {
        getAll: 'GET /products',
        getById: 'GET /products/:id',
        create: 'POST /products',
        delete: 'DELETE /products/:id'
      },
      subscriptions: {
        getAll: 'GET /subscriptions',
        getById: 'GET /subscriptions/:id',
        create: 'POST /subscriptions',
        update: 'PATCH /subscriptions/:id'
      }
    },
    documentation: 'Use Postman to test the API endpoints'
  });
});

/**
 * Health check endpoint
 * Useful for monitoring API availability
 */
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});

/**
 * Mount product routes
 * All routes in productRoutes will be prefixed with /products
 */
app.use('/products', productRoutes);

/**
 * Mount subscription routes
 * All routes in subscriptionRoutes will be prefixed with /subscriptions
 */
app.use('/subscriptions', subscriptionRoutes);

// ==================== ERROR HANDLING ====================

/**
 * 404 Handler - must come after all valid routes
 * Catches requests to undefined routes
 */
app.use(notFoundHandler);

/**
 * Global error handler - must be last
 * Catches all errors from routes and middleware
 */
app.use(globalErrorHandler);

// Export the app (for testing or server.js)
module.exports = app;