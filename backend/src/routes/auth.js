// backend/src/routes/auth.js
import express from "express";
import bcrypt from "bcrypt";
import pool from "../db/db.js";

const router = express.Router();

// Helper: fetch user by id (without password)
async function getUserById(id) {
  const res = await pool.query("SELECT id, username, created_at FROM users WHERE id = $1", [id]);
  return res.rows[0] || null;
}

// Register
router.post("/register", async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password || typeof username !== "string" || typeof password !== "string") {
    return res.status(400).json({ error: "Username and password are required" });
  }

  try {
    // check existing
    const exists = await pool.query("SELECT id FROM users WHERE username = $1", [username]);
    if (exists.rowCount > 0) {
      return res.status(409).json({ error: "User already exists" });
    }

    // hash password
    const saltRounds = 12;
    const hashed = await bcrypt.hash(password, saltRounds);

    // insert
    const insert = await pool.query(
      "INSERT INTO users (username, password) VALUES ($1, $2) RETURNING id, username, created_at",
      [username, hashed]
    );

    const user = insert.rows[0];

    // set session (auto login)
    req.session.userId = user.id;

    // give a fresh csrf token for the new session
    const csrfToken = req.csrfToken();

    res.status(201).json({ user: { id: user.id, username: user.username }, csrfToken });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ error: "Registration failed" });
  }
});

// Login
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: "Missing username or password" });

  try {
    const result = await pool.query("SELECT id, username, password FROM users WHERE username = $1", [username]);
    if (result.rowCount === 0) return res.status(401).json({ error: "Invalid credentials" });

    const user = result.rows[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: "Invalid credentials" });

    // set session
    req.session.userId = user.id;

    const userSafe = { id: user.id, username: user.username };
    const csrfToken = req.csrfToken(); // bind a fresh token to this session

    res.json({ user: userSafe, csrfToken });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Login failed" });
  }
});

// Logout
router.post("/logout", async (req, res) => {
  // destroy session and clear cookie
  req.session.destroy((err) => {
    if (err) {
      console.error("Session destroy error:", err);
      return res.status(500).json({ error: "Could not log out" });
    }
    // clear cookie on client
    res.clearCookie("sid", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    });
    return res.status(204).end();
  });
});

// Get current user
router.get("/me", async (req, res) => {
  if (!req.session.userId) return res.status(401).json({ user: null });
  try {
    const user = await getUserById(req.session.userId);
    return res.json({ user });
  } catch (err) {
    console.error("Get me error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
