const request = require('supertest');
const bcrypt = require('bcryptjs');
const app = require('../src/app');
const User = require('../src/models/User');

jest.mock('../src/models/User');

describe('Auth API (/api/auth)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('GET /health returns ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok', service: 'aegis-server' });
  });

  it('POST /api/auth/register creates a citizen account and returns token', async () => {
    User.findOne.mockResolvedValue(null);
    User.create.mockResolvedValue({
      _id: '507f1f77bcf86cd799439011',
      fullName: 'Sujan Karki',
      mobile: '9800000210',
      role: 'citizen',
      organisation: 'AEGIS Citizen',
      isVerified: true,
      toSafeJSON() {
        return {
          id: this._id,
          fullName: this.fullName,
          email: null,
          mobile: this.mobile,
          role: this.role,
          organisation: this.organisation,
          isVerified: this.isVerified,
        };
      },
    });

    const res = await request(app).post('/api/auth/register').send({
      fullName: 'Sujan Karki',
      mobile: '9800000210',
      password: 'Password123',
    });

    expect(res.status).toBe(201);
    expect(res.body.token).toBeTruthy();
    expect(res.body.user.role).toBe('citizen');
  });

  it('POST /api/auth/login rejects wrong password', async () => {
    const passwordHash = await bcrypt.hash('CorrectPass123', 10);
    User.findOne.mockReturnValue({
      select: jest.fn().mockResolvedValue({
        _id: '507f1f77bcf86cd799439011',
        email: 'arun.karki@kathmandu-response.demo',
        passwordHash,
        role: 'responder',
      }),
    });

    const res = await request(app).post('/api/auth/login').send({
      email: 'arun.karki@kathmandu-response.demo',
      password: 'WrongPassword',
      portalRole: 'responder',
    });

    expect(res.status).toBe(401);
    expect(res.body.message).toBe('Invalid credentials.');
  });

  it('POST /api/auth/login requires 6-digit OTP for administrator portal', async () => {
    const passwordHash = await bcrypt.hash('Admin@123', 10);
    User.findOne.mockReturnValue({
      select: jest.fn().mockResolvedValue({
        _id: '507f1f77bcf86cd799439012',
        email: 'sunita.shrestha@aegis-admin.demo',
        passwordHash,
        role: 'admin',
      }),
    });

    const res = await request(app).post('/api/auth/login').send({
      email: 'sunita.shrestha@aegis-admin.demo',
      password: 'Admin@123',
      portalRole: 'admin',
      otp: '123',
    });

    expect(res.status).toBe(400);
  });

  it('POST /api/auth/login succeeds for valid responder credentials', async () => {
    const passwordHash = await bcrypt.hash('Responder@123', 10);
    User.findOne.mockReturnValue({
      select: jest.fn().mockResolvedValue({
        _id: '507f1f77bcf86cd799439013',
        fullName: 'Arun Karki',
        email: 'arun.karki@kathmandu-response.demo',
        passwordHash,
        role: 'responder',
        organisation: 'Kathmandu Response (Demo)',
        isVerified: true,
        toSafeJSON() {
          return {
            id: this._id,
            fullName: this.fullName,
            email: this.email,
            role: this.role,
            organisation: this.organisation,
          };
        },
      }),
    });

    const res = await request(app).post('/api/auth/login').send({
      email: 'arun.karki@kathmandu-response.demo',
      password: 'Responder@123',
      portalRole: 'responder',
    });

    expect(res.status).toBe(200);
    expect(res.body.token).toBeTruthy();
    expect(res.body.user.role).toBe('responder');
  });

  it('GET /api/auth/me requires Bearer token', async () => {
    const res = await request(app).get('/api/auth/me');
    expect(res.status).toBe(401);
  });
});
