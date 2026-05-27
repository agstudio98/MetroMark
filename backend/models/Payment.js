/**
 * @file models/Payment.js
 * @description Mongoose model for Payment Transactions.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Responsible for recording transaction 
 *   metadata and linking them to specific users.
 */

const mongoose = require('mongoose');

const paymentSchema = mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    method: { type: String, required: true },
    // CLEAN CODE: Dynamic 'details' object to support various payment gateways.
    details: { type: Object, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Payment', paymentSchema);
