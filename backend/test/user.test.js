/**
 * @file test/user.test.js
 * @description Unit/Integration tests for the User and Auth API endpoints.
 * 
 * CLEAN CODE in Testing:
 * - Mocking: Uses Jest to mock the database layer (Mongoose models), allowing 
 *   tests to run fast and predictably without requiring a real database connection.
 * - Meaningful Assertions: Tests check specific business rules (e.g., rejecting 
 *   weak passwords, denying non-gmail addresses).
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Focuses exclusively on the user lifecycle 
 *   (registration, login, profile updates, and payment methods).
 */

const request = require('supertest');
const app = require('../app');
const User = require('../models/User');

jest.mock('../models/User');

describe('User Endpoints', () => {
  let userId = '507f1f77bcf86cd799439011';
  const testUser = {
    name: 'Test User',
    email: 'test@gmail.com',
    password: 'Password123!'
  };

  let mockUserInstance;

  beforeEach(() => {
    mockUserInstance = {
      _id: userId,
      name: testUser.name,
      email: testUser.email,
      password: testUser.password,
      address: {},
      paymentMethods: [],
      save: jest.fn().mockImplementation(function() { return Promise.resolve(this); })
    };

    User.findOne.mockImplementation(({ email }) => {
      if (email === testUser.email) return Promise.resolve(mockUserInstance);
      return Promise.resolve(null);
    });

    User.create.mockImplementation((data) => {
      return Promise.resolve({ _id: userId, ...data });
    });

    User.findById.mockImplementation((id) => {
      if (id === userId) return Promise.resolve(mockUserInstance);
      return Promise.resolve(null);
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should register a new user', async () => {
    User.findOne.mockResolvedValueOnce(null); // No existing user
    const res = await request(app)
      .post('/api/users/register')
      .send(testUser);
    expect(res.statusCode).toEqual(201);
    expect(res.body.data).toHaveProperty('email', testUser.email);
    expect(res.body.data).toHaveProperty('_id');
  });

  it('should not register user with non-gmail email', async () => {
    const res = await request(app)
      .post('/api/users/register')
      .send({ ...testUser, email: 'test@yahoo.com' });
    expect(res.statusCode).toEqual(400);
    expect(res.body.message).toMatch(/gmail/);
  });

  it('should not register user with weak password', async () => {
    const res = await request(app)
      .post('/api/users/register')
      .send({ ...testUser, email: 'test2@gmail.com', password: 'weak' });
    expect(res.statusCode).toEqual(400);
    expect(res.body.message).toMatch(/débil/i);
  });

  it('should not register existing user', async () => {
    const res = await request(app)
      .post('/api/users/register')
      .send(testUser);
    expect(res.statusCode).toEqual(400);
    expect(res.body.message).toMatch(/existe/);
  });

  it('should login an existing user', async () => {
    const res = await request(app)
      .post('/api/users/login')
      .send({ email: testUser.email, password: testUser.password });
    expect(res.statusCode).toEqual(200);
    expect(res.body.data).toHaveProperty('email', testUser.email);
  });

  it('should fail login with wrong password', async () => {
    const res = await request(app)
      .post('/api/users/login')
      .send({ email: testUser.email, password: 'WrongPassword1!' });
    expect(res.statusCode).toEqual(401);
  });

  it('should update user profile', async () => {
    mockUserInstance.save.mockResolvedValueOnce({
      ...mockUserInstance,
      name: 'Updated User',
      address: { street: '123 Test St' }
    });
    
    const res = await request(app)
      .put(`/api/users/${userId}/profile`)
      .send({ name: 'Updated User', address: { street: '123 Test St' } });
    expect(res.statusCode).toEqual(200);
    expect(res.body.data).toHaveProperty('name', 'Updated User');
    expect(res.body.data.address).toHaveProperty('street', '123 Test St');
  });

  it('should change user password', async () => {
    const res = await request(app)
      .put(`/api/users/${userId}/password`)
      .send({ currentPassword: testUser.password, newPassword: 'NewPassword123!' });
    expect(res.statusCode).toEqual(200);
    expect(res.body.message).toMatch(/success/);
    expect(mockUserInstance.password).toBe('NewPassword123!');
  });

  it('should fail changing password with wrong current password', async () => {
    const res = await request(app)
      .put(`/api/users/${userId}/password`)
      .send({ currentPassword: 'WrongCurrentPassword1!', newPassword: 'NewPassword1234!' });
    expect(res.statusCode).toEqual(401);
  });

  let paymentMethodId = '609b1f2b1d3d6b001594d222';
  it('should add a payment method', async () => {
    const paymentData = {
      type: 'Visa',
      lastFour: '1234',
      expiryDate: '12/26',
      cardHolder: 'Test User'
    };
    
    const res = await request(app)
      .post(`/api/users/${userId}/payment-methods`)
      .send(paymentData);
    expect(res.statusCode).toEqual(200);
    expect(res.body.data.paymentMethods.length).toBe(1);
  });

  it('should remove a payment method', async () => {
    mockUserInstance.paymentMethods = [{ _id: paymentMethodId }];
    mockUserInstance.save.mockImplementationOnce(() => {
      mockUserInstance.paymentMethods = [];
      return Promise.resolve(mockUserInstance);
    });

    const res = await request(app)
      .delete(`/api/users/${userId}/payment-methods/${paymentMethodId}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body.data.paymentMethods.length).toBe(0);
  });
});