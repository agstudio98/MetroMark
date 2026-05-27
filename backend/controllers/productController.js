/**
 * @file controllers/productController.js
 * @description Controller for Product-related operations.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): This controller is responsible exclusively 
 *   for handling product-related HTTP requests and delegating to the Product model.
 * - Interface Segregation Principle (ISP): Exports specific functions (get, create, update, delete) 
 *   allowing consumers to depend only on the methods they need.
 * 
 * CLEAN CODE:
 * - Use of asyncHandler: Decouples error handling from business logic, eliminating try/catch boilerplate.
 * - Centralized Responses: Uses ApiResponse and ApiError for consistent API contracts.
 */

const Product = require('../models/Product');
const asyncHandler = require('../utils/asyncHandler');
const { ApiResponse, ApiError } = require('../utils/apiResponse');

// --- READ OPERATIONS ---
const getProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({});
  return res.status(200).json(
    new ApiResponse(200, products, 'Products retrieved successfully')
  );
});

// --- CREATE OPERATIONS ---
const createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create(req.body);
  return res.status(201).json(
    new ApiResponse(201, product, 'Product created successfully')
  );
});

// --- UPDATE OPERATIONS ---
const updateProduct = asyncHandler(async (req, res) => {
  // CLEAN CODE: Direct use of Mongoose findByIdAndUpdate for efficiency.
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { 
    new: true,
    runValidators: true 
  });
  
  if (!product) {
    // FAIL-FAST: Immediate error propagation if resource doesn't exist.
    throw new ApiError(404, 'Product not found');
  }
  
  return res.status(200).json(
    new ApiResponse(200, product, 'Product updated successfully')
  );
});

// --- DELETE OPERATIONS ---
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  
  if (!product) {
    throw new ApiError(404, 'Product not found');
  }
  
  return res.status(200).json(
    new ApiResponse(200, null, 'Product deleted successfully')
  );
});

module.exports = { getProducts, createProduct, updateProduct, deleteProduct };
