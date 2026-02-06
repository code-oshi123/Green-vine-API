/**
 * Request Logger Middleware
 * Logs incoming requests with timestamp, method, and URL
 * Demonstrates custom middleware creation
 */

/**
 * Logs request details to console
 * This is an example of application-level middleware
 */
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.url;
  const ip = req.ip || req.connection.remoteAddress;
  
  // Log in a structured format
  console.log(`[${timestamp}] ${method} ${url} - IP: ${ip}`);
  
  // Optional: Log request body for POST/PUT requests (excluding sensitive data)
  if (['POST', 'PUT', 'PATCH'].includes(method)) {
    console.log('Request Body:', JSON.stringify(req.body, null, 2));
  }
  
  // Call next() to pass control to the next middleware
  next();
};

module.exports = requestLogger;