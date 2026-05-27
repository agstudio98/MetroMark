/**
 * @file models/Support.js
 * @description Mongoose model for Customer Support Tickets.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Manages the state and 
 *   classification of support inquiries.
 * 
 * CLEAN CODE:
 * - Enums for Consistency: Restricts 'label' and 'status' to predefined values, 
 *   preventing invalid data entry and simplifying business logic.
 */

const mongoose = require('mongoose');

const supportSchema = mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    message: { type: String, required: true },
    label: { 
      type: String, 
      required: true,
      // CLEAN CODE: Explicit allowed categories
      enum: ['billing', 'delivery', 'technical', 'product', 'other']
    },
    subLabel: {
      type: String,
      required: true
    },
    status: {
      type: String,
      enum: ['open', 'in-progress', 'resolved'],
      default: 'open'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Support', supportSchema);
