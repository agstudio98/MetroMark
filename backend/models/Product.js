/**
 * @file models/Product.js
 * @description Mongoose model for Products.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Responsible for defining the schema 
 *   and structure of Product entities in the database.
 * 
 * CLEAN CODE:
 * - Declarative Schema: Uses Mongoose's declarative syntax to define constraints 
 *   and relationships, making the data structure self-documenting.
 * - Automatic Metadata: Leverages { timestamps: true } to handle audit fields 
 *   (createdAt, updatedAt) automatically.
 */

const mongoose = require('mongoose');

const productSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    description: { type: String },
    image: { type: String },
    // Relationship: Links product to a specific Branch
    branch_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Branch' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
