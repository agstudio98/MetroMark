/**
 * @file controllers/authController.js
 * @description Controller for Authentication operations (OAuth).
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Focuses exclusively on identity verification 
 *   and session token generation.
 * 
 * CLEAN CODE:
 * - Delegation: Offloads heavy lifting (token verification) to the official Google SDK.
 * - Idempotency: User lookup and creation logic ensures a consistent state regardless 
 *   of how many times a user logs in via Google.
 */

const { OAuth2Client } = require('google-auth-library');
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const asyncHandler = require('../utils/asyncHandler');
const { ApiResponse, ApiError } = require('../utils/apiResponse');

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// --- OAUTH WORKFLOW ---
const googleLogin = asyncHandler(async (req, res) => {
  const { idToken } = req.body;

  if (!idToken) {
    throw new ApiError(400, 'Google ID Token is required');
  }

  // Verification via Google SDK
  const ticket = await client.verifyIdToken({
    idToken,
    audience: process.env.GOOGLE_CLIENT_ID,
  });

  const payload = ticket.getPayload();
  const { email, name, picture, sub: googleId } = payload;

  // Domain Logic: Find or create user
  let user = await User.findOne({ email });

  if (!user) {
    // CLEAN CODE: Self-documenting user creation for first-time OAuth users.
    user = await User.create({
      name,
      email,
      password: Math.random().toString(36).slice(-10), 
      profileImage: picture,
      googleId,
    });
  } else {
    // Lazy update of profile metadata
    if (picture && !user.profileImage) {
      user.profileImage = picture;
      await user.save();
    }
  }

  // JWT Generation for stateless session management
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });

  return res.status(200).json(
    new ApiResponse(200, { user, token }, 'Google Login successful')
  );
});

module.exports = { googleLogin };
