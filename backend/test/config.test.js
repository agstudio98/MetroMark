/**
 * @file test/config.test.js
 * @description Unit/Integration tests for the Configuration API endpoints (Branches, Payments, Modes).
 * 
 * CLEAN CODE in Testing:
 * - Grouped Assertions: Uses a single test suite (`describe`) to group related configuration 
 *   domain tests, maintaining readability while covering multiple sub-resources.
 * - Meaningful Data: Uses realistic dummy data (e.g., 'Central', 'Av Siempre Viva') to make 
 *   tests self-documenting.
 */

const request = require('supertest');
const app = require('../app');
const mongoose = require('mongoose');

const Branch = require('../models/Branch');
const Payment = require('../models/Payment');
const PurchaseMode = require('../models/PurchaseMode');

jest.mock('../models/Branch');
jest.mock('../models/Payment');
jest.mock('../models/PurchaseMode');

describe('Config Endpoints', () => {
  
  beforeEach(() => {
    Branch.create.mockImplementation((data) => Promise.resolve({ _id: 'fakeBranchId', ...data }));
    Branch.find.mockResolvedValue([{ _id: 'fakeBranchId', name: 'Central', location: 'Av Siempre Viva 123' }]);

    Payment.create.mockImplementation((data) => Promise.resolve({ _id: 'fakePaymentId', ...data }));
    Payment.find.mockResolvedValue([{ _id: 'fakePaymentId', method: 'Credit Card', details: { name: 'Visa' } }]);

    PurchaseMode.create.mockImplementation((data) => Promise.resolve({ _id: 'fakeModeId', ...data }));
    PurchaseMode.find.mockResolvedValue([{ _id: 'fakeModeId', name: 'Delivery', description: 'Home delivery' }]);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should create a branch', async () => {
    const res = await request(app)
      .post('/api/config/branches')
      .send({ name: 'Central', location: 'Av Siempre Viva 123' });
    expect(res.statusCode).toEqual(201);
    expect(res.body.data).toHaveProperty('name', 'Central');
  });

  it('should fetch all branches', async () => {
    const res = await request(app).get('/api/config/branches');
    expect(res.statusCode).toEqual(200);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  it('should create a payment type', async () => {
    const fakeUserId = new mongoose.Types.ObjectId();
    const res = await request(app)
      .post('/api/config/payments')
      .send({ user_id: fakeUserId, method: 'Credit Card', details: { name: 'Visa' } });
    expect(res.statusCode).toEqual(201);
    expect(res.body.data).toHaveProperty('method', 'Credit Card');
  });

  it('should fetch all payment types', async () => {
    const res = await request(app).get('/api/config/payments');
    expect(res.statusCode).toEqual(200);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  it('should create a purchase mode', async () => {
    const res = await request(app)
      .post('/api/config/modes')
      .send({ name: 'Delivery', description: 'Home delivery' });
    expect(res.statusCode).toEqual(201);
    expect(res.body.data).toHaveProperty('name', 'Delivery');
  });

  it('should fetch all purchase modes', async () => {
    const res = await request(app).get('/api/config/modes');
    expect(res.statusCode).toEqual(200);
    expect(res.body.data.length).toBeGreaterThan(0);
  });
});