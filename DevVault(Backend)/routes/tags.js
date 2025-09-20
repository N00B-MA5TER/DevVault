import express from 'express';
import { query } from '../db.js';
import { authenticateJWT } from '../middleware/auth.js';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();
router.use(authenticateJWT);

// Get all tags (preset + user-created)
router.get('/', async (req, res) => {
  try {
    const userId = req.user.userId;
    const result = await query(
      `SELECT * FROM tags WHERE is_preset = true OR id IN (
        SELECT tag_id FROM project_tags pt
        JOIN projects p ON pt.project_id = p.id
        WHERE p.user_id = $1
      )`,
      [userId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching tags:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create a custom tag
router.post('/', async (req, res) => {
  try {
    const { name } = req.body;
    const existing = await query('SELECT * FROM tags WHERE name = $1', [name]);

    if (existing.rows.length > 0) {
      return res.status(409).json({ message: 'Tag already exists' });
    }

    const tagId = uuidv4();
    const result = await query(
      'INSERT INTO tags (id, name, is_preset) VALUES ($1, $2, $3) RETURNING *',
      [tagId, name, false]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error creating tag:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Assign tags to a project
router.post('/assign', async (req, res) => {
  try {
    const { projectId, tagIds } = req.body;
    const userId = req.user.userId;

    // Verify project ownership
    const project = await query('SELECT * FROM projects WHERE id = $1 AND user_id = $2', [projectId, userId]);
    if (project.rows.length === 0) {
      return res.status(403).json({ message: 'Unauthorized or project not found' });
    }

    for (const tagId of tagIds) {
      await query(
        'INSERT INTO project_tags (project_id, tag_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
        [projectId, tagId]
      );
    }

    res.json({ message: 'Tags assigned successfully' });
  } catch (err) {
    console.error('Error assigning tags:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get tags for a project
router.get('/project/:id', async (req, res) => {
  try {
    const projectId = req.params.id;
    const result = await query(
      `SELECT t.* FROM tags t
       JOIN project_tags pt ON t.id = pt.tag_id
       WHERE pt.project_id = $1`,
      [projectId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching project tags:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Remove tag from project
router.delete('/project/:projectId/:tagId', async (req, res) => {
  try {
    const { projectId, tagId } = req.params;
    const userId = req.user.userId;

    // Verify ownership
    const project = await query('SELECT * FROM projects WHERE id = $1 AND user_id = $2', [projectId, userId]);
    if (project.rows.length === 0) {
      return res.status(403).json({ message: 'Unauthorized or project not found' });
    }

    await query('DELETE FROM project_tags WHERE project_id = $1 AND tag_id = $2', [projectId, tagId]);

    res.json({ message: 'Tag removed from project' });
  } catch (err) {
    console.error('Error removing tag:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
