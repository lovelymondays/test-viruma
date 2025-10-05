const express = require("express");
const { pool } = require("../config/database");
const authenticateToken = require("../middleware/auth");

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Get all tasks for current user
router.get("/", async (req, res, next) => {
  try {
    const { completed } = req.query;

    let query = "SELECT * FROM tasks WHERE user_id = $1";
    const params = [req.user.id];

    if (completed !== undefined) {
      query += " AND completed = $2";
      params.push(completed === "true");
    }

    query += " ORDER BY created_at DESC";

    const result = await pool.query(query, params);
    res.json({ tasks: result.rows });
  } catch (error) {
    next(error);
  }
});

// Get single task
router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM tasks WHERE id = $1 AND user_id = $2",
      [id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json({ task: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

// Create task
router.post("/", async (req, res, next) => {
  try {
    const { title, description } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ error: "Title is required" });
    }

    const result = await pool.query(
      "INSERT INTO tasks (title, description, user_id) VALUES ($1, $2, $3) RETURNING *",
      [title.trim(), description || "", req.user.id]
    );

    res.status(201).json({
      message: "Task created successfully",
      task: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
});

// Update task
router.put("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, completed } = req.body;

    // Check if task exists and belongs to user
    const existingTask = await pool.query(
      "SELECT id FROM tasks WHERE id = $1 AND user_id = $2",
      [id, req.user.id]
    );

    if (existingTask.rows.length === 0) {
      return res.status(404).json({ error: "Task not found" });
    }

    // Build update query dynamically
    const updates = [];
    const values = [];
    let paramCount = 1;

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({ error: "Title cannot be empty" });
      }
      updates.push(`title = $${paramCount}`);
      values.push(title.trim());
      paramCount++;
    }

    if (description !== undefined) {
      updates.push(`description = $${paramCount}`);
      values.push(description);
      paramCount++;
    }

    if (completed !== undefined) {
      updates.push(`completed = $${paramCount}`);
      values.push(completed);
      paramCount++;
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: "No fields to update" });
    }

    updates.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id, req.user.id);

    const query = `
      UPDATE tasks 
      SET ${updates.join(", ")} 
      WHERE id = $${paramCount} AND user_id = $${paramCount + 1}
      RETURNING *
    `;

    const result = await pool.query(query, values);

    res.json({
      message: "Task updated successfully",
      task: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
});

// Delete task
router.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM tasks WHERE id = $1 AND user_id = $2 RETURNING id",
      [id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    next(error);
  }
});

// Toggle task completion
router.patch("/:id/toggle", async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "UPDATE tasks SET completed = NOT completed, updated_at = CURRENT_TIMESTAMP WHERE id = $1 AND user_id = $2 RETURNING *",
      [id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json({
      message: "Task toggled successfully",
      task: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
