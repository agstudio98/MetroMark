/**
 * @file routes/supportRoutes.js
 * @description Route definitions for Customer Support.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Isolates support ticketing 
 *   routes from the rest of the application.
 */

const express = require('express');
const router = express.Router();
const { getSupports, createSupport } = require('../controllers/supportController');

// --- SUPPORT ENDPOINTS ---
router.get('/', getSupports);
router.post('/', createSupport);

module.exports = router;
