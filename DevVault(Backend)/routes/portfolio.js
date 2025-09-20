import express from "express";
import { query } from "../db.js";
import {authenticateJWT} from "../middleware/auth.js";

const router = express.Router();

// Get all projects for logged-in user
router.get("/", authenticateJWT, async (req, res) => {
  try {
    const { id } = req.user;
    const result = await query(
      "SELECT * FROM projects WHERE user_id = $1 ORDER BY created_at DESC",
      [id]
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching projects:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// Add new project
router.post("/", authenticateJWT, async (req, res) => {
  try {
    const { id } = req.user;
    const { title, description, tech_stack, github_link } = req.body;
    const result = await query(
      `INSERT INTO projects (user_id, title, description, tech_stack, github_link) 
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [id, title, description, tech_stack, github_link]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error adding project:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// Update project
router.put("/:id", authenticateJWT, async (req, res) => {
  try {
    const { id: userId } = req.user;
    const { id } = req.params;
    const { title, description, tech_stack, github_link } = req.body;

    const result = await query(
      `UPDATE projects 
       SET title=$1, description=$2, tech_stack=$3, github_link=$4, updated_at=NOW()
       WHERE id=$5 AND user_id=$6 RETURNING *`,
      [title, description, tech_stack, github_link, id, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Project not found or not yours" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error updating project:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// Delete project
router.delete("/:id", authenticateJWT, async (req, res) => {
  try {
    const { id: userId } = req.user;
    const { id } = req.params;

    const result = await query(
      `DELETE FROM projects WHERE id=$1 AND user_id=$2 RETURNING *`,
      [id, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Project not found or not yours" });
    }

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error("Error deleting project:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
