/**
 * Server Entry Point
 * Starts the Express server and listens on specified port
 */

const app = require('./src/app');

// Configuration
const PORT = process.env.PORT || 3000;
const HOST = 'localhost';

/**
 * Start the server
 */
const server = app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log('GreenVine Market API Server Started');
  console.log('='.repeat(50));
  console.log(`Server running at: http://${HOST}:${PORT}`);
  console.log(`Started at: ${new Date().toLocaleString()}`);
  console.log('='.repeat(50));
  console.log('\nAvailable Endpoints:');
  console.log(`   GET    http://${HOST}:${PORT}/`);
  console.log(`   GET    http://${HOST}:${PORT}/products`);
  console.log(`   POST   http://${HOST}:${PORT}/products`);
  console.log(`   GET    http://${HOST}:${PORT}/subscriptions`);
  console.log(`   POST   http://${HOST}:${PORT}/subscriptions`);
  console.log('\nPostman to test the API');
  console.log('='.repeat(50));
});

/**
 * Graceful shutdown handling
 * Ensures server closes properly on termination
 */
process.on('SIGTERM', () => {
  console.log('\nSIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('\n SIGINT signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});