/**
 * @file routes/authRoutes.js
 * @description Authentication route definitions.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Specifically handles identity 
 *   provider integrations (OAuth).
 */

const express = require('express');
const router = express.Router();
const { googleLogin } = require('../controllers/authController');

// --- OAUTH ENDPOINTS ---
router.post('/google', googleLogin);

module.exports = router;
