import express from 'express';
import jwt from 'jsonwebtoken';
import { OAuth2Client } from 'google-auth-library';
import { query } from '../db.js';
import { v4 as uuidv4 } from 'uuid';
import env from "dotenv";
env.config();

const router = express.Router();
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

router.post('/google', async (req, res) => {
  const { idToken } = req.body;

  try {
    const ticket = await client.verifyIdToken({
      idToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const { email, name } = payload;

    const existingUser = await query('SELECT * FROM users WHERE email = $1', [email]);

    let user;
    if (existingUser.rows.length === 0) {
      const userId = uuidv4();
      const profileSlug =
        name.toLowerCase().replace(/\s+/g, '-') + '-' + Math.floor(Math.random() * 10000);

      const newUser = await query(
        'INSERT INTO users (id, email, name, profile_slug) VALUES ($1, $2, $3, $4) RETURNING *',
        [userId, email, name, profileSlug]
      );
      user = newUser.rows[0];
    } else {
      user = existingUser.rows[0];
    }

    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.cookie('token', token, {
      httpOnly: true,
      sameSite: 'Lax',
      secure: false, // set to true in production
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });
    res.json({ user });

  } catch (err) {
    console.error('Google login error:', err);
    res.status(401).json({ message: 'Invalid Google token' });
  }
});

router.get("/verify", async (req, res) => {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ error: "Not authenticated" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // Fetch full user info
    const userRes = await query('SELECT id, email, name FROM users WHERE id = $1', [decoded.userId]);
    if (userRes.rows.length === 0) return res.status(404).json({ error: "User not found" });
    res.json({ user: userRes.rows[0] });
  } catch (err) {
    return res.status(401).json({ error: "Invalid token" });
  }
});

router.post('/logout', (req, res) => {
  res.clearCookie('token').json({ message: 'Logged out' });
});

export default router;
