/**
 * @file models/Order.js
 * @description Mongoose model for Customer Orders.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Encapsulates the order entity, 
 *   including associations with users and products.
 * 
 * CLEAN CODE:
 * - Normalization: Uses ObjectIds and 'ref' to maintain relational integrity 
 *   while benefiting from MongoDB's flexibility.
 * - Meaningful Defaults: Sets initial status to 'Pending' to represent the 
 *   natural beginning of the order lifecycle.
 */

const mongoose = require('mongoose');

const orderSchema = mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    products: [
      {
        product_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
        quantity: { type: Number, required: true },
      },
    ],
    status: { type: String, required: true, default: 'Pending' },
    total: { type: Number, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
