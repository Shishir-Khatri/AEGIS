const bcrypt = require('bcryptjs');
const User = require('../models/User');

const DEMO_USERS = [
  {
    fullName: 'Arun Karki',
    email: 'arun.karki@kathmandu-response.demo',
    password: 'Responder@123',
    role: 'responder',
    organisation: 'Kathmandu Response (Demo)',
  },
  {
    fullName: 'Sunita Shrestha',
    email: 'sunita.shrestha@aegis-admin.demo',
    password: 'Admin@123',
    role: 'admin',
    organisation: 'AEGIS System Administration (Demo)',
  },
  {
    fullName: 'Sujan Karki',
    email: 'sujan.karki@example.com',
    mobile: '9800000210',
    password: 'Citizen@123',
    role: 'citizen',
    organisation: 'AEGIS Citizen',
  },
];

async function seedDemoUsers() {
  for (const demo of DEMO_USERS) {
    const existing = await User.findOne({ email: demo.email });
    if (existing) continue;

    const passwordHash = await bcrypt.hash(demo.password, 10);
    await User.create({
      fullName: demo.fullName,
      email: demo.email,
      mobile: demo.mobile,
      passwordHash,
      role: demo.role,
      organisation: demo.organisation,
      isVerified: true,
    });
  }
}

module.exports = { seedDemoUsers, DEMO_USERS };
