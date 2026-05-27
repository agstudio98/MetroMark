/**
 * @file test/product.test.js
 * @description Unit/Integration tests for the Product API endpoints.
 * 
 * CLEAN CODE in Testing:
 * - AAA Pattern (Arrange, Act, Assert): Each test clearly sets up the data, 
 *   executes the request, and verifies the outcome.
 * - Test Isolation: `beforeEach` and `afterEach` hooks ensure mocks are reset, 
 *   preventing state leakage between test cases.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): This test suite only verifies the 
 *   behavior of Product-related endpoints.
 */

const request = require('supertest');
const app = require('../app');
const Product = require('../models/Product');

jest.mock('../models/Product');

describe('Product Endpoints', () => {
  let productId = '609b1f2b1d3d6b001594d222';
  const testProduct = {
    name: 'test_product',
    price: 1500,
    category: 'pantry',
    description: 'Test product description'
  };

  beforeEach(() => {
    Product.create.mockResolvedValue({ _id: productId, ...testProduct });
    Product.find.mockResolvedValue([{ _id: productId, ...testProduct }]);
    Product.findByIdAndUpdate.mockImplementation((id, data) => {
      if (id === productId) return Promise.resolve({ _id: productId, ...testProduct, ...data });
      return Promise.resolve(null);
    });
    Product.findByIdAndDelete.mockImplementation((id) => {
      if (id === productId) return Promise.resolve({ _id: productId, ...testProduct });
      return Promise.resolve(null);
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should create a new product', async () => {
    const res = await request(app)
      .post('/api/products')
      .send(testProduct);
    expect(res.statusCode).toEqual(201);
    expect(res.body.data).toHaveProperty('name', testProduct.name);
  });

  it('should fetch all products', async () => {
    const res = await request(app).get('/api/products');
    expect(res.statusCode).toEqual(200);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  it('should update a product', async () => {
    const res = await request(app)
      .put(`/api/products/${productId}`)
      .send({ price: 2000 });
    expect(res.statusCode).toEqual(200);
    expect(res.body.data).toHaveProperty('price', 2000);
  });

  it('should delete a product', async () => {
    const res = await request(app).delete(`/api/products/${productId}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body.message).toMatch(/deleted/i);
  });

  it('should return 404 when updating non-existent product', async () => {
    const fakeId = '000000000000000000000000';
    const res = await request(app)
      .put(`/api/products/${fakeId}`)
      .send({ price: 3000 });
    expect(res.statusCode).toEqual(404);
  });

  it('should return 404 when deleting non-existent product', async () => {
    const fakeId = '000000000000000000000000';
    const res = await request(app).delete(`/api/products/${fakeId}`);
    expect(res.statusCode).toEqual(404);
  });
});