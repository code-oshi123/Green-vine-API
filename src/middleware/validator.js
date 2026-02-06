/**
 * Validation Middleware
 * Validates request body data for POST requests
 * Prevents invalid data from entering the system
 */

/**
 * Validate product data
 * Required fields: name, category, price
 * Optional fields: description, stock, unit
 */
const validateProduct = (req, res, next) => {
  const { name, category, price, description, stock, unit } = req.body;
  const errors = [];

  // Check required fields
  if (!name || typeof name !== 'string' || name.trim() === '') {
    errors.push('Product name is required and must be a non-empty string');
  }

  if (!category || typeof category !== 'string' || category.trim() === '') {
    errors.push('Category is required and must be a non-empty string');
  }

  if (price === undefined || price === null) {
    errors.push('Price is required');
  } else if (typeof price !== 'number' || price < 0) {
    errors.push('Price must be a positive number');
  }

  // Validate optional fields if provided
  if (description && typeof description !== 'string') {
    errors.push('Description must be a string');
  }

  if (stock !== undefined && (typeof stock !== 'number' || stock < 0 || !Number.isInteger(stock))) {
    errors.push('Stock must be a non-negative integer');
  }

  if (unit && typeof unit !== 'string') {
    errors.push('Unit must be a string');
  }

  // If there are validation errors, return 400 Bad Request
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors
    });
  }

  // Validation passed, proceed to next middleware/route handler
  next();
};

/**
 * Validate subscription data
 * Required fields: name, email, plan
 */
const validateSubscription = (req, res, next) => {
  const { name, email, plan } = req.body;
  const errors = [];

  // Validate name
  if (!name || typeof name !== 'string' || name.trim() === '') {
    errors.push('Name is required and must be a non-empty string');
  }

  // Validate email
  if (!email || typeof email !== 'string') {
    errors.push('Email is required');
  } else {
    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errors.push('Email must be a valid email address');
    }
  }

  // Validate plan
  const validPlans = ['basic', 'standard', 'premium'];
  if (!plan || typeof plan !== 'string') {
    errors.push('Plan is required');
  } else if (!validPlans.includes(plan.toLowerCase())) {
    errors.push(`Plan must be one of: ${validPlans.join(', ')}`);
  }

  // If validation fails, return error
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors
    });
  }

  next();
};

module.exports = {
  validateProduct,
  validateSubscription
};