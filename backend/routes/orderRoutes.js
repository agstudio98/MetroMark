/**
 * @file routes/orderRoutes.js
 * @description Route definitions for Orders.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Maps order-related actions to 
 *   their respective controller.
 */

const express = require('express');
const router = express.Router();
const { getOrders, createOrder } = require('../controllers/orderController');

// --- ORDER ENDPOINTS ---
router.get('/', getOrders);
router.post('/', createOrder);

module.exports = router;
