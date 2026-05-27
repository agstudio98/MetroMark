/**
 * @file test/support.test.js
 * @description Unit/Integration tests for the Support Ticketing API endpoints.
 * 
 * CLEAN CODE in Testing:
 * - Deterministic Mocking: Mocks the AI response simulation to ensure the test 
 *   always passes deterministically, ignoring external variable factors.
 * - AAA Pattern: Clear separation of dummy data setup, request execution, and 
 *   final body inspection.
 */

const request = require('supertest');
const app = require('../app');
const mongoose = require('mongoose');
const Support = require('../models/Support');

jest.mock('../models/Support');

describe('Support Endpoints', () => {
  const fakeUserId = new mongoose.Types.ObjectId();

  const testSupport = {
    user_id: fakeUserId,
    message: 'Hola, tengo un problema con mi cuenta',
    label: 'technical',
    subLabel: 'account'
  };

  beforeEach(() => {
    Support.create.mockResolvedValue({ 
      _id: 'fakeSupportId', 
      user_id: testSupport.user_id, 
      message: testSupport.message, 
      label: testSupport.label,
      subLabel: testSupport.subLabel,
      ai_response: 'Mocked AI Response' 
    });
    
    Support.find.mockReturnValue({
      sort: jest.fn().mockResolvedValue([
        { _id: 'fakeSupportId', message: testSupport.message, ai_response: 'Mocked AI Response' }
      ])
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should create a support message and return an AI response', async () => {
    const res = await request(app)
      .post('/api/support')
      .send(testSupport);
    expect(res.statusCode).toBeGreaterThanOrEqual(200); 
    expect(res.body.data).toHaveProperty('message', testSupport.message);
    expect(res.body.data).toHaveProperty('ai_response');
  });

  it('should fetch all support messages', async () => {
    const res = await request(app).get('/api/support');
    expect(res.statusCode).toEqual(200);
    expect(res.body.data.length).toBeGreaterThan(0);
  });
});