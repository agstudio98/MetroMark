/**
 * @file test/order.test.js
 * @description Unit/Integration tests for the Order API endpoints.
 * 
 * CLEAN CODE in Testing:
 * - Mocking Complex Chains: Uses Jest to mock Mongoose's chainable methods 
 *   (`find().populate().populate()`), ensuring the controller logic works without database I/O.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Focuses only on the order creation 
 *   and retrieval processes.
 */

const request = require('supertest');
const app = require('../app');
const mongoose = require('mongoose');
const Order = require('../models/Order');

jest.mock('../models/Order');

describe('Order Endpoints', () => {
  const fakeUserId = new mongoose.Types.ObjectId();
  const fakeProductId = new mongoose.Types.ObjectId();

  const testOrder = {
    user_id: fakeUserId,
    products: [
      {
        product_id: fakeProductId,
        quantity: 2
      }
    ],
    total: 3000
  };

  beforeEach(() => {
    Order.create.mockResolvedValue({ _id: 'fakeOrderId', status: 'Pending', ...testOrder });
    Order.find.mockReturnValue({
      populate: jest.fn().mockReturnValue({
        populate: jest.fn().mockResolvedValue([{ _id: 'fakeOrderId', status: 'Pending', ...testOrder }])
      })
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should create a new order', async () => {
    const res = await request(app)
      .post('/api/orders')
      .send(testOrder);
    expect(res.statusCode).toEqual(201);
    expect(res.body.data).toHaveProperty('total', 3000);
    expect(res.body.data).toHaveProperty('status', 'Pending');
  });

  it('should fetch all orders', async () => {
    const res = await request(app).get('/api/orders');
    expect(res.statusCode).toEqual(200);
    expect(res.body.data.length).toBeGreaterThan(0);
  });
});