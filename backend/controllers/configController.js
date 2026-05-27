const Branch = require('../models/Branch');
const Payment = require('../models/Payment');
const PurchaseMode = require('../models/PurchaseMode');
const asyncHandler = require('../utils/asyncHandler');
const { ApiResponse, ApiError } = require('../utils/apiResponse');

const getBranches = asyncHandler(async (req, res) => {
  const branches = await Branch.find({});
  return res.status(200).json(
    new ApiResponse(200, branches, 'Branches retrieved successfully')
  );
});

const createBranch = asyncHandler(async (req, res) => {
  const branch = await Branch.create(req.body);
  return res.status(201).json(
    new ApiResponse(201, branch, 'Branch created successfully')
  );
});

const getPayments = asyncHandler(async (req, res) => {
  const payments = await Payment.find({});
  return res.status(200).json(
    new ApiResponse(200, payments, 'Payment methods retrieved successfully')
  );
});

const createPayment = asyncHandler(async (req, res) => {
  const payment = await Payment.create(req.body);
  return res.status(201).json(
    new ApiResponse(201, payment, 'Payment method created successfully')
  );
});

const getPurchaseModes = asyncHandler(async (req, res) => {
  const modes = await PurchaseMode.find({});
  return res.status(200).json(
    new ApiResponse(200, modes, 'Purchase modes retrieved successfully')
  );
});

const createPurchaseMode = asyncHandler(async (req, res) => {
  const mode = await PurchaseMode.create(req.body);
  return res.status(201).json(
    new ApiResponse(201, mode, 'Purchase mode created successfully')
  );
});

module.exports = {
  getBranches,
  createBranch,
  getPayments,
  createPayment,
  getPurchaseModes,
  createPurchaseMode,
};
