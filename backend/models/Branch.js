/**
 * @file models/Branch.js
 * @description Mongoose model for Supermarket Branches.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Defines the structure of physical 
 *   store locations within the system.
 */

const mongoose = require('mongoose');

const branchSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    location: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Branch', branchSchema);
