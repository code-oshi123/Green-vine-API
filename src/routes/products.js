/**
 * Product Routes
 * Handles all product-related endpoints
 * Uses Express Router for modular route handling
 */

const express = require('express');
const router = express.Router();
const { readData, writeData, generateId } = require('../utils/fileHandler');
const { validateProduct } = require('../middleware/validator');

/**
 * GET /products
 * Retrieve all products
 * Query params: category (optional) - filter by category
 */
router.get('/', async (req, res, next) => {
  try {
    const data = await readData('products.json');
    const { category } = req.query;

    let products = data.products;

    // Filter by category if provided
    if (category) {
      products = products.filter(
        p => p.category.toLowerCase() === category.toLowerCase()
      );
    }

    res.status(200).json({
      success: true,
      count: products.length,
      data: products
    });
    // Retrieve from local storage
    const storedData = JSON.parse(localStorage.getItem("products"));
    
  } catch (error) {
    next(error); // Pass error to error handler middleware
  }
});

/**
 * GET /products/:id
 * Retrieve a single product by ID
 */
router.get('/:id', async (req, res, next) => {
  try {
    const data = await readData('products.json');
    const product = data.products.find(p => p.id === req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Product with ID ${req.params.id} not found`
      });
    }

    res.status(200).json({
      success: true,
      data: product
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /products
 * Add a new product
 * Requires validation middleware
 */
router.post('/', validateProduct, async (req, res, next) => {
  try {
    const data = await readData('products.json');
    const { name, category, price, description, stock, unit } = req.body;

    // Check for duplicate product name (case-insensitive)
    const duplicate = data.products.find(
      p => p.name.toLowerCase() === name.toLowerCase()
    );

    if (duplicate) {
      return res.status(400).json({
        success: false,
        message: 'Product with this name already exists',
        existingProduct: duplicate
      });
    }

    // Create new product object
    const newProduct = {
      id: generateId(data.products, 'P'),
      name: name.trim(),
      category: category.trim(),
      price: price,
      description: description ? description.trim() : '',
      stock: stock || 0,
      unit: unit || 'unit',
      createdAt: new Date().toISOString()
    };

    // Add to products array
    data.products.push(newProduct);

    // Save to local storage
    localStorage.setItem("products", JSON.stringify(data));

    // Save to file
    await writeData('products.json', data);

    // Return 201 Created with the new product
    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: newProduct
    });
  } catch (error) {
    next(error);
  }
});

/**
 * DELETE /products/:id
 * Delete a product (bonus feature)
 */
router.delete('/:id', async (req, res, next) => {
  try {
    const data = await readData('products.json');
    const productIndex = data.products.findIndex(p => p.id === req.params.id);

    if (productIndex === -1) {
      return res.status(404).json({
        success: false,
        message: `Product with ID ${req.params.id} not found`
      });
    }

    const deletedProduct = data.products.splice(productIndex, 1)[0];
    await writeData('products.json', data);

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
      data: deletedProduct
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;