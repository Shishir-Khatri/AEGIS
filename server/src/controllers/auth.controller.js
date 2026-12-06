const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { signAccessToken } = require('../utils/jwt');

const SALT_ROUNDS = 10;

async function register(req, res) {
  try {
    const { fullName, mobile, email, password } = req.body || {};

    if (!fullName || !String(fullName).trim()) {
      return res.status(400).json({ message: 'Full name is required.' });
    }
    if (!mobile && !email) {
      return res.status(400).json({ message: 'Mobile number or email is required.' });
    }
    if (!password || String(password).length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters.' });
    }

    const normalizedEmail = email ? String(email).trim().toLowerCase() : undefined;
    const normalizedMobile = mobile ? String(mobile).trim() : undefined;

    const existingConditions = [];
    if (normalizedEmail) existingConditions.push({ email: normalizedEmail });
    if (normalizedMobile) existingConditions.push({ mobile: normalizedMobile });

    const existingUser = await User.findOne({ $or: existingConditions });
    if (existingUser) {
      return res.status(409).json({ message: 'An account with that mobile or email already exists.' });
    }

    const passwordHash = await bcrypt.hash(String(password), SALT_ROUNDS);
    const user = await User.create({
      fullName: String(fullName).trim(),
      email: normalizedEmail,
      mobile: normalizedMobile,
      passwordHash,
      role: 'citizen',
      organisation: 'AEGIS Citizen',
      isVerified: true,
    });

    const token = signAccessToken(user);
    return res.status(201).json({ token, user: user.toSafeJSON() });
  } catch (err) {
    return res.status(500).json({ message: 'Unable to create account.', error: err.message });
  }
}

async function login(req, res) {
  try {
    const { identifier, email, mobile, password, portalRole, otp } = req.body || {};
    const rawLookup = String(identifier || email || mobile || '').trim();

    if (!rawLookup || !password) {
      return res.status(400).json({ message: 'Credentials and password are required.' });
    }

    const query = rawLookup.includes('@')
      ? { email: rawLookup.toLowerCase() }
      : { $or: [{ mobile: rawLookup }, { email: rawLookup.toLowerCase() }] };

    const user = await User.findOne(query).select('+passwordHash');
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const validPassword = await bcrypt.compare(String(password), user.passwordHash);
    if (!validPassword) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    if (portalRole === 'responder' && user.role !== 'responder') {
      return res.status(403).json({
        message: 'This account does not have Responder access.',
      });
    }

    if (portalRole === 'admin' && user.role !== 'admin') {
      return res.status(403).json({
        message: 'Administrator accounts only. Use the Responder tab.',
      });
    }

    if (portalRole === 'admin') {
      const cleanOtp = String(otp || '').replace(/\s+/g, '');
      if (!/^\d{6}$/.test(cleanOtp)) {
        return res.status(400).json({
          message: 'Enter a valid 6-digit one-time code from your authenticator app.',
        });
      }
    }

    const token = signAccessToken(user);
    return res.status(200).json({ token, user: user.toSafeJSON() });
  } catch (err) {
    return res.status(500).json({ message: 'Unable to sign in.', error: err.message });
  }
}

async function me(req, res) {
  return res.status(200).json({ user: req.user.toSafeJSON() });
}

async function forgotPassword(req, res) {
  try {
    const { identifier, email } = req.body || {};
    const rawLookup = String(identifier || email || '').trim();

    if (!rawLookup) {
      return res.status(400).json({ message: 'Email or mobile number is required.' });
    }

    const query = rawLookup.includes('@')
      ? { email: rawLookup.toLowerCase() }
      : { $or: [{ mobile: rawLookup }, { email: rawLookup.toLowerCase() }] };

    const user = await User.findOne(query);
    if (user) {
      const resetCode = String(Math.floor(100000 + Math.random() * 900000));
      user.resetCode = resetCode;
      user.resetCodeExpiresAt = new Date(Date.now() + 15 * 60 * 1000);
      await user.save();
    }

    return res.status(200).json({
      message: 'If an account matches those details, password reset instructions have been sent.',
    });
  } catch (err) {
    return res.status(500).json({ message: 'Unable to process reset request.', error: err.message });
  }
}

async function resetPassword(req, res) {
  try {
    const { identifier, code, newPassword } = req.body || {};
    if (!identifier || !code || !newPassword || String(newPassword).length < 8) {
      return res.status(400).json({
        message: 'Identifier, 6-digit code, and a new password (8+ characters) are required.',
      });
    }

    const rawLookup = String(identifier).trim();
    const query = rawLookup.includes('@')
      ? { email: rawLookup.toLowerCase() }
      : { $or: [{ mobile: rawLookup }, { email: rawLookup.toLowerCase() }] };

    const user = await User.findOne(query).select('+resetCode +resetCodeExpiresAt');
    if (
      !user ||
      !user.resetCode ||
      user.resetCode !== String(code).trim() ||
      !user.resetCodeExpiresAt ||
      user.resetCodeExpiresAt < new Date()
    ) {
      return res.status(400).json({ message: 'Invalid or expired reset code.' });
    }

    user.passwordHash = await bcrypt.hash(String(newPassword), SALT_ROUNDS);
    user.resetCode = undefined;
    user.resetCodeExpiresAt = undefined;
    await user.save();

    return res.status(200).json({ message: 'Password updated successfully.' });
  } catch (err) {
    return res.status(500).json({ message: 'Unable to reset password.', error: err.message });
  }
}

module.exports = { register, login, me, forgotPassword, resetPassword };
