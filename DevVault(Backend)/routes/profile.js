import express from "express";
import { query } from "../db.js";
import { authenticateJWT } from '../middleware/auth.js';

const router = express.Router();

// GET profile
router.get("/", authenticateJWT, async (req, res) => {
  try {
    const user = await query(
      "SELECT id, email, name, bio, skills, website, github, linkedin, objective, education, experience, certifications FROM users WHERE id=$1",
      [req.user.userId]
    );

    if (user.rows.length === 0) {
      return res.status(404).json({ error: "Profile not found" });
    }

    res.json(user.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// UPDATE profile
router.put("/", authenticateJWT, async (req, res) => {
  try {
    const {
      name, bio, skills, website, github, linkedin,
      objective = "",
      education = [],
      experience = [],
      certifications = []
    } = req.body;
    console.log("Updating profile for user:", req.user.id, { name, bio, skills, website, github, linkedin, objective, education, experience, certifications });

    const updated = await query(
      `UPDATE users 
       SET name=$1, bio=$2, skills=$3, website=$4, github=$5, linkedin=$6, objective=$7, education=$8, experience=$9, certifications=$10 
       WHERE id=$11 
       RETURNING *`,
      [
        name, bio, skills, website, github, linkedin,
        objective,
        education, // should be array
        experience, // should be array
        certifications, // should be array
        req.user.userId
      ]
    );

    res.json(updated.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
