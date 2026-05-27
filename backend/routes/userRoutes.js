/**
 * @file routes/userRoutes.js
 * @description Route definitions for User management.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Concentrates all user-account 
 *   related endpoints.
 * 
 * CLEAN CODE:
 * - Semantic URIs: Uses clear, descriptive paths (e.g., /profile, /password) 
 *   to represent specific sub-resources or actions.
 */

const express = require('express');
const router = express.Router();
const { 
  loginUser, 
  createUser, 
  updateProfile, 
  changePassword, 
  addPaymentMethod, 
  removePaymentMethod 
} = require('../controllers/userController');

// --- AUTHENTICATION ---
router.post('/login', loginUser);
router.post('/register', createUser);

// --- PROFILE & SECURITY ---
router.put('/:id/profile', updateProfile);
router.put('/:id/password', changePassword);

// --- PAYMENT METHODS (Sub-resources) ---
router.post('/:id/payment-methods', addPaymentMethod);
router.delete('/:id/payment-methods/:methodId', removePaymentMethod);

module.exports = router;
