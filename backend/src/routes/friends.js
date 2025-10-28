import express from "express";
import pool from "../db/db.js";

const router = express.Router();

// Get all friends for a user
router.get("/:userId", async (req, res) => {
  const { userId } = req.params;
  try {
    const result = await pool.query(
      `
      SELECT u.id, u.username
      FROM friends f
      JOIN users u ON f.friend_id = u.id
      WHERE f.user_id = $1
      ORDER BY u.username ASC;
      `,
      [userId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Add a new friend
router.post("/", async (req, res) => {
  const { user_id, friend_id } = req.body;

  if (!user_id || !friend_id)
    return res.status(400).json({ error: "Missing fields" });

  if (user_id === friend_id)
    return res.status(400).json({ error: "Cannot add yourself as a friend" });

  try {
    // Add both directions (mutual friendship)
    await pool.query(
      `INSERT INTO friends (user_id, friend_id)
       VALUES ($1, $2)
       ON CONFLICT DO NOTHING`,
      [user_id, friend_id]
    );

    await pool.query(
      `INSERT INTO friends (user_id, friend_id)
       VALUES ($1, $2)
       ON CONFLICT DO NOTHING`,
      [friend_id, user_id]
    );

    res.status(201).json({ message: "Friend added successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Remove a friend (from both directions)
router.delete("/", async (req, res) => {
  const { user_id, friend_id } = req.body;

  if (!user_id || !friend_id)
    return res.status(400).json({ error: "Missing fields" });

  try {
    await pool.query(
      "DELETE FROM friends WHERE (user_id = $1 AND friend_id = $2) OR (user_id = $2 AND friend_id = $1)",
      [user_id, friend_id]
    );

    res.json({ message: "Friend removed successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
