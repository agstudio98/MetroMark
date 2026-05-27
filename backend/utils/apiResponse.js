/**
 * @file utils/apiResponse.js
 * @description Standardized Response and Error classes.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): These classes are only responsible 
 *   for structuring the API's output data and error metadata.
 * - Open/Closed Principle (OCP): New response types or error categories 
 *   can be created by extending these base classes.
 * 
 * CLEAN CODE:
 * - Consistency: Forces a single, predictable JSON structure for all API interactions.
 * - Meaningful Context: ApiError captures stack traces and multiple error messages 
 *   (e.g., for form validation) in a structured way.
 */

class ApiResponse {
  constructor(statusCode, data, message = 'Success') {
    this.statusCode = statusCode;
    this.data = data;
    this.message = message;
    this.success = statusCode < 400;
  }
}

class ApiError extends Error {
  constructor(
    statusCode,
    message = 'Something went wrong',
    errors = [],
    stack = ''
  ) {
    super(message);
    this.statusCode = statusCode;
    this.data = null;
    this.message = message;
    this.success = false;
    this.errors = errors;

    if (stack) {
      this.stack = stack;
    } else {
      // CLEAN CODE: Automatic stack trace capture for easier debugging.
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

module.exports = { ApiResponse, ApiError };
