/**
 * @file app.js
 * @description Entry point of the MetroMark Backend.
 * 
 * SOLID Principles applied:
 * - Single Responsibility Principle (SRP): This file is solely responsible for 
 *   orchestrating the application's startup, middleware configuration, and routing.
 * - Open/Closed Principle (OCP): New routes and middlewares can be added without 
 *   modifying the core logic of app.js, by leveraging modular route indexing.
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const routes = require('./routes/index');
const { errorHandler } = require('./middleware/errorMiddleware');
const { ApiError } = require('./utils/apiResponse');

// --- DATABASE LAYER ---
// CLEAN CODE: Database connection logic is isolated in config/db.js
// Defensive check to avoid connection attempts during automated unit testing
if (process.env.NODE_ENV !== 'test') {
  connectDB();
}

const app = express();

// --- GLOBAL MIDDLEWARE ---
// CLEAN CODE: Separation of concerns for security (cors) and body parsing.
app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true, limit: '5mb' }));

// Request Logger (Surgical logging for development)
app.use((req, res, next) => {
  console.log(`[Request] ${req.method} ${req.url}`);
  next();
});

// --- ROUTING LAYER ---
// OCP: Leveraging index-based routing for scalability.
app.use('/api', routes); // Unified resource routes

// Base Health Check
app.get('/', (req, res) => {
  res.send('MetroMark API is running...');
});

// --- ERROR HANDLING ---
// CLEAN CODE: centralized error handling avoids code duplication in controllers.
app.use((req, res, next) => {
  const error = new ApiError(404, `Route ${req.originalUrl} not found on this server!`);
  next(error);
});
app.use(errorHandler);

const PORT = process.env.PORT || 3001;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`[Server] running on port ${PORT}`);
    console.log(`[Server] API Base URL: http://localhost:${PORT}/api`);
  });
}

module.exports = app;
