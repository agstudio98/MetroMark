const Order = require('../models/Order');
const asyncHandler = require('../utils/asyncHandler');
const { ApiResponse, ApiError } = require('../utils/apiResponse');

const getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({}).populate('user_id').populate('products.product_id');
  return res.status(200).json(
    new ApiResponse(200, orders, 'Orders retrieved successfully')
  );
});

const createOrder = asyncHandler(async (req, res) => {
  const order = await Order.create(req.body);
  return res.status(201).json(
    new ApiResponse(201, order, 'Order created successfully')
  );
});

module.exports = { getOrders, createOrder };
