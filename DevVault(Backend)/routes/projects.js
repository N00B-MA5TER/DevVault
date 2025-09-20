import express from 'express';
import { query } from '../db.js';
import { authenticateJWT } from '../middleware/auth.js';
import { v4 as uuidv4 } from 'uuid';
import env from "dotenv";
env.config();

const router = express.Router();

// Middleware applied to all project routes
router.use(authenticateJWT);

// GET all projects for current user
router.get('/', async (req, res) => {
  try {
    const userId = req.user.userId;
    const result = await query(
      'SELECT * FROM projects WHERE user_id = $1 ORDER BY id DESC',
      [userId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching projects:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST new project
router.post('/', async (req, res) => {
  try {
    const { title, description, tech_stack, github } = req.body;
    const userId = req.user.userId;
    const projectId = uuidv4();

    const result = await query(
      `INSERT INTO projects (id, user_id, title, description, tech_stack, github)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [projectId, userId, title, description, tech_stack, github]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error creating project:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT update project
router.put('/:id', async (req, res) => {
  try {
    const { title, description, tech_stack, github } = req.body;
    const projectId = req.params.id;
    const userId = req.user.userId;

    const result = await query(
      `UPDATE projects SET title = $1, description = $2, tech_stack = $3, github = $4
       WHERE id = $5 AND user_id = $6
       RETURNING *`,
      [title, description, tech_stack, github, projectId, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Project not found or unauthorized' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error updating project:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE project
router.delete('/:id', async (req, res) => {
  try {
    const projectId = req.params.id;
    const userId = req.user.userId;

    const result = await query(
      'DELETE FROM projects WHERE id = $1 AND user_id = $2 RETURNING *',
      [projectId, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Project not found or unauthorized' });
    }

    res.json({ message: 'Project deleted successfully' });
  } catch (err) {
    console.error('Error deleting project:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
