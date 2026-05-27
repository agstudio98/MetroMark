/**
 * @file test/setup.js
 * @description Global test setup.
 * 
 * CLEAN CODE:
 * - Environment Isolation: Sets NODE_ENV to 'test' at the top level to ensure 
 *   all subsequent 'require' calls (like app.js) recognize the test context 
 *   immediately, preventing accidental database connections.
 */

process.env.NODE_ENV = 'test';

// Mute console.error for specific database messages during tests to keep logs clean
const originalConsoleError = console.error;
console.error = (...args) => {
  if (args[0] && typeof args[0] === 'string' && args[0].includes('[Database]')) {
    return;
  }
  originalConsoleError(...args);
};

beforeAll(() => {
  // Ensure NODE_ENV is set
  process.env.NODE_ENV = 'test';
});
