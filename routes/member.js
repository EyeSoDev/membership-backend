import { Router } from 'express';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { insertMember } from '../db/member/insert_member.js';

dotenv.config();

const router = new Router()
const saltRounds = 10;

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

export default router
