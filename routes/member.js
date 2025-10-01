import { Router } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { insertMember } from '../db/member/insert_member.js';
import { getMemberById, getMemberByLogin } from '../db/member/get_member.js';

dotenv.config();

const router = new Router()
const saltRounds = 10;
const JWT_SECRET = process.env.JWT_SECRET;

// Register route - create new member
router.post('/register', async (req, res) => {
  const { username, password, type, name, addressNo, villageNo, village, alley, road, subdistrict, district, province, zipcode, contactTitle, contactFirstname, contactLastname, contactPhonenumber, contactEmail, contactReferralCode } = req.body;

  // Hash password
  const hashedPassword = await bcrypt.hash(password, saltRounds);

  // Store member in the database
  try {
    const result = await insertMember({
      username, password: hashedPassword, type, name, addressNo, villageNo, village, alley, road, subdistrict, district, province, zipcode, contactTitle, contactFirstname, contactLastname, contactPhonenumber, contactEmail, contactReferralCode
    });

    res.status(201).json({ message: 'Member registered successfully', member_id: result.id });
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// Login route - generate token
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  // Find user
  try {
    const member = await getMemberByLogin(username);

    if (!member) {
      return res.status(401).json({ message: 'Invalid username' });
    }

    const passwordMatch = await bcrypt.compare(password, member.password);

    if (!passwordMatch) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    // Create payload for JWT
    const payload = {
      id: member.id,
      username: member.username
    };

    // Sign token
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });

    // Set a cookie with HttpOnly, Secure, and SameSite attributes
    res.cookie('access_token', token, {
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
      maxAge: 3600000,
      path: '/',
    });

    res.json({ message: 'Login successful' });
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// Middleware for JWT verification
export const authenticateJWT = (req, res, next) => {
  // Get token from cookies
  const token = req.cookies.access_token;

  if (!token) {
    return res.status(401).json({ message: 'Token missing' });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, JWT_SECRET);

    // Attach member to request
    req.member = decoded;

    next();
  } catch (error) {
    return res.status(403).json({ message: 'Invalid or expired token' });
  }
};

// Protected route - get member profile
router.get('/profile', authenticateJWT, async (req, res) => {
  try {
    // get member profile from database
    const result = await getMemberById(req.member.id);

    if (!result) {
      return res.status(404).json({ message: 'Member not found' });
    }

    res.json(result);
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
  }
});

export default router
