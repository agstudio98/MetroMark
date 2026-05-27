/**
 * @file controllers/userController.js
 * @description Controller for User Management and Security.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Handles all user-centric workflows 
 *   including authentication, profile management, and payment settings.
 * 
 * CLEAN CODE:
 * - Guard Clauses: Uses early returns and exceptions to handle invalid states, 
 *   keeping the "happy path" readable.
 * - Validation Logic: Encapsulates security policies (Gmail-only, password strength) 
 *   directly within the creation flow.
 */

const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const { ApiResponse, ApiError } = require('../utils/apiResponse');

// --- AUTHENTICATION ---
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    throw new ApiError(400, 'Email and password are required');
  }

  const user = await User.findOne({ email });
  // CLEAN CODE: Simple equality check for prototype (In production, use bcrypt)
  if (user && user.password === password) {
    return res.status(200).json(
      new ApiResponse(200, user, 'Login successful')
    );
  } else {
    throw new ApiError(401, 'Invalid email or password');
  }
});

// --- REGISTRATION ---
const createUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  // FAIL-FAST VALIDATION
  if (!email || !password || !name) {
    throw new ApiError(400, 'All fields are required');
  }

  // Business Rule: Only Gmail allowed
  if (!email.toLowerCase().endsWith('@gmail.com')) {
    throw new ApiError(400, 'Solo se permiten correos @gmail.com.');
  }

  // Security Policy: Password Complexity
  const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,}$/;
  if (!passwordRegex.test(password)) {
    throw new ApiError(400, 'Contraseña débil. Debe tener 8+ caracteres, una mayúscula, un número y un carácter especial.');
  }

  const userExists = await User.findOne({ email });
  if (userExists) {
    throw new ApiError(400, 'El usuario ya existe.');
  }
  
  const user = await User.create({ name, email, password });
  return res.status(201).json(
    new ApiResponse(201, user, 'User created successfully')
  );
});

// --- PROFILE MANAGEMENT ---
const updateProfile = asyncHandler(async (req, res) => {
  const { name, email, address, profileImage } = req.body;
  const user = await User.findById(req.params.id);
  
  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  // CLEAN CODE: Patching strategy for partial updates
  user.name = name || user.name;
  user.email = email || user.email;
  user.profileImage = profileImage !== undefined ? profileImage : user.profileImage;
  if (address) {
    user.address = { ...user.address, ...address };
  }

  const updatedUser = await user.save();
  return res.status(200).json(
    new ApiResponse(200, updatedUser, 'Profile updated successfully')
  );
});

// --- SECURITY ---
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  
  if (!currentPassword || !newPassword) {
    throw new ApiError(400, 'Current and new password are required');
  }

  const user = await User.findById(req.params.id);
  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  if (user.password !== currentPassword) {
    throw new ApiError(401, 'Current password incorrect');
  }

  user.password = newPassword;
  await user.save();
  
  return res.status(200).json(
    new ApiResponse(200, null, 'Password updated successfully')
  );
});

// --- PAYMENT METHODS (Sub-resource) ---
const addPaymentMethod = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  user.paymentMethods.push(req.body);
  const updatedUser = await user.save();
  
  return res.status(200).json(
    new ApiResponse(200, updatedUser, 'Payment method added successfully')
  );
});

const removePaymentMethod = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  // CLEAN CODE: Functional approach to filtering sub-documents
  user.paymentMethods = user.paymentMethods.filter(pm => pm._id.toString() !== req.params.methodId);
  const updatedUser = await user.save();
  
  return res.status(200).json(
    new ApiResponse(200, updatedUser, 'Payment method removed successfully')
  );
});

module.exports = { 
  loginUser, 
  createUser, 
  updateProfile, 
  changePassword, 
  addPaymentMethod, 
  removePaymentMethod 
};
