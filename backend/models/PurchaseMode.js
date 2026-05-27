/**
 * @file models/PurchaseMode.js
 * @description Mongoose model for system-wide purchase configurations.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Defines the available modes 
 *   of purchase (e.g., standard, express) in the ecosystem.
 */

const mongoose = require('mongoose');

const purchaseModeSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('PurchaseMode', purchaseModeSchema);
