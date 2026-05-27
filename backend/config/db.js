/**
 * @file config/db.js
 * @description Database connection configuration.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): This module has only one reason to change: 
 *   modifications in the data source connection logic or database driver settings.
 * 
 * CLEAN CODE:
 * - Fail-fast & Self-healing: Implements connection timeouts and recursive 
 *   retry logic to ensure high availability of the data layer.
 */

const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
  // CLEAN CODE: Guard clause to prevent database connection during unit tests
  if (process.env.NODE_ENV === 'test') return;

  const connUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27011/dbMetroMark';
  
  const options = {
    serverSelectionTimeoutMS: 5000,
  };

  try {
    const conn = await mongoose.connect(connUri, options);
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);
    
    // --- EVENT-DRIVEN CONNECTIVITY ---
    // Monitoring connection health after initial connection
    mongoose.connection.on('error', (err) => {
      console.error(`[Database] MongoDB Error: ${err.message}`);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('[Database] MongoDB Disconnected. Retrying...');
    });

  } catch (error) {
    console.error(`[Database] Initial Connection Error: ${error.message}`);
    console.log('[Database] Retrying in 5 seconds...');
    // Self-healing recursive call
    setTimeout(connectDB, 5000);
  }
};

module.exports = connectDB;
