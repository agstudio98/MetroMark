/**
 * @file models/User.js
 * @description Mongoose model for Users and Payment Methods.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Encapsulates the data structure 
 *   for both User profiles and their associated Payment Methods.
 * 
 * CLEAN CODE:
 * - Sub-document Pattern: Uses nested schemas for Payment Methods, ensuring 
 *   data atomicity and easier querying within the user context.
 * - Defaults and Constraints: Ensures essential data is present (required) 
 *   while providing sensible defaults (e.g., country: 'Argentina').
 */

const mongoose = require('mongoose');

// --- SUB-SCHEMA: PAYMENT METHODS ---
const paymentMethodSchema = mongoose.Schema({
  type: { type: String, required: true }, // e.g., 'Visa', 'Mastercard'
  lastFour: { type: String, required: true },
  expiryDate: { type: String, required: true },
  cardHolder: { type: String, required: true }
});

// --- MAIN SCHEMA: USER ---
const userSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    profileImage: { type: String, default: '' },
    address: { 
      street: { type: String, default: '' },
      city: { type: String, default: '' },
      zipCode: { type: String, default: '' },
      country: { type: String, default: 'Argentina' }
    },
    // Relationship: One-to-Many embedded documents
    paymentMethods: [paymentMethodSchema]
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
