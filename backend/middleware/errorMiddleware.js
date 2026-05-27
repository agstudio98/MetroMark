/**
 * @file middleware/errorMiddleware.js
 * @description Global error handling middleware.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Concentrates all error transformation 
 *   and response logic in one place.
 * - Liskov Substitution Principle (LSP): Ensures that any error (native or custom) 
 *   is normalized into an ApiError before being sent to the client.
 * 
 * CLEAN CODE:
 * - Uniform Response Structure: Guaranteed consistent error messages and codes for front-end consumers.
 * - Security: Stack traces are conditionally included based on the environment (development vs production).
 */

const { ApiError } = require('../utils/apiResponse');

// --- ERROR TRANSFORMATION ---
const errorHandler = (err, req, res, next) => {
  let error = err;

  // LSP: Normalizing unknown errors into ApiError instances
  if (!(error instanceof ApiError)) {
    const statusCode = error.statusCode || (error.name === 'ValidationError' ? 400 : 500);
    const message = error.message || 'Internal Server Error';
    error = new ApiError(statusCode, message, error?.errors || [], err.stack);
  }

  const response = {
    ...error,
    message: error.message,
    // CLEAN CODE: Conditional inclusion of sensitive data
    ...(process.env.NODE_ENV === 'development' ? { stack: error.stack } : {}),
  };

  // Logging Strategy
  console.error(`[Error] ${req.method} ${req.url} - ${error.message}`);
  if (process.env.NODE_ENV === 'development') {
    console.error(error.stack);
  }

  return res.status(error.statusCode).json(response);
};

// --- CATCH-ALL 404 ---
const notFound = (req, res, next) => {
  next(new ApiError(404, `Not Found - ${req.originalUrl}`));
};

module.exports = { errorHandler, notFound };
