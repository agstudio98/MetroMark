const Support = require('../models/Support');
const asyncHandler = require('../utils/asyncHandler');
const { ApiResponse, ApiError } = require('../utils/apiResponse');

const getSupports = asyncHandler(async (req, res) => {
  const supports = await Support.find({}).sort({ createdAt: -1 });
  return res.status(200).json(
    new ApiResponse(200, supports, 'Support tickets retrieved successfully')
  );
});

const createSupport = asyncHandler(async (req, res) => {
  const { user_id, message, label, subLabel } = req.body;

  if (!message || !label || !subLabel) {
    throw new ApiError(400, 'Message, Label, and SubLabel are required');
  }

  const validLabels = ['billing', 'delivery', 'technical', 'product', 'other'];
  if (!validLabels.includes(label)) {
    throw new ApiError(400, 'Invalid support label');
  }

  const support = await Support.create({ user_id, message, label, subLabel });
  
  return res.status(201).json(
    new ApiResponse(201, support, 'Support ticket created successfully')
  );
});

module.exports = { getSupports, createSupport };
