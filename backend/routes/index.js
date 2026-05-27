/**
 * @file routes/index.js
 * @description Main route index that aggregates all resource-specific routers.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): This file has one job: to orchestrate 
 *   the hierarchy of the API's URL structure.
 * - Open/Closed Principle (OCP): New feature modules (e.g., 'reviews', 'shipping') 
 *   can be registered here without affecting existing route logic.
 * 
 * CLEAN CODE:
 * - Modularization: Prevents a bloated app.js by delegating route grouping 
 *   to a dedicated index.
 */

const express = require('express');
const router = express.Router();

// --- MODULE IMPORTS ---
const userRoutes = require('./userRoutes');
const productRoutes = require('./productRoutes');
const orderRoutes = require('./orderRoutes');
const supportRoutes = require('./supportRoutes');
const configRoutes = require('./configRoutes');
const authRoutes = require('./authRoutes');

// --- ROUTE REGISTRATION ---
router.use('/users', userRoutes);
router.use('/products', productRoutes);
router.use('/orders', orderRoutes);
router.use('/support', supportRoutes);
router.use('/config', configRoutes);
router.use('/auth', authRoutes);

module.exports = router;
