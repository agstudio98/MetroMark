/**
 * @file routes/productRoutes.js
 * @description Route definitions for Product resource.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): This module only maps HTTP methods 
 *   and paths to their respective controller actions.
 * - Open/Closed Principle (OCP): New endpoints can be added here without 
 *   modifying existing ones or the controller's core logic.
 * 
 * CLEAN CODE:
 * - Separation of Concerns: Routes don't contain logic; they act as a 
 *   declarative manifest of the API's surface.
 */

const express = require('express');
const router = express.Router();
const { getProducts, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');

// --- RESOURCE ENDPOINTS ---
router.get('/', getProducts);      // List all products
router.post('/', createProduct);   // Create new product
router.put('/:id', updateProduct);  // Update specific product
router.delete('/:id', deleteProduct); // Remove specific product

module.exports = router;
