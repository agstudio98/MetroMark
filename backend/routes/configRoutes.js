/**
 * @file routes/configRoutes.js
 * @description Configuration and static data route definitions.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Manages routes for system-wide 
 *   settings like branches and purchase modes.
 * 
 * CLEAN CODE:
 * - Express router.route(): Groups multiple HTTP methods for the same 
 *   URI, reducing repetition and improving readability.
 */

const express = require('express');
const router = express.Router();
const {
  getBranches,
  createBranch,
  getPayments,
  createPayment,
  getPurchaseModes,
  createPurchaseMode,
} = require('../controllers/configController');

// --- SYSTEM SETTINGS ---
router.route('/branches').get(getBranches).post(createBranch);
router.route('/payments').get(getPayments).post(createPayment);
router.route('/modes').get(getPurchaseModes).post(createPurchaseMode);

module.exports = router;
