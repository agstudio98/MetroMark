/**
 * @file utils/asyncHandler.js
 * @description Higher-order function to handle asynchronous Express routes.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Its only task is to wrap async 
 *   functions and ensure any rejected promise is passed to the 'next' middleware.
 * 
 * CLEAN CODE:
 * - Eliminates Boilerplate: Removes the need for repeating try/catch blocks 
 *   in every controller action.
 * - Functional Approach: Promotes a cleaner, more declarative way of defining middleware.
 */

const asyncHandler = (fn) => (req, res, next) => {
  // CLEAN CODE: Promise wrapper ensures all async errors are caught.
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
