import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import session from "express-session";
import connectPgSimple from "connect-pg-simple";
import cookieParser from "cookie-parser";
import cors from "cors";
import csurf from "csurf";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import pool from "./db/db.js";
import authRouter from "./routes/auth.js";
import postsRoutes from "./routes/posts.js";
import friendsRoutes from "./routes/friends.js";
import userRoutes from "./routes/user.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const app = express();
const PORT = process.env.PORT || 5000;
const IN_PROD = process.env.NODE_ENV === "production";

// --- Security headers ---
app.use(helmet());

// --- Body parsing & cookies ---
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// --- ✅ CORS (with credentials) ---
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

// --- Rate limiting ---
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: "Too many requests from this IP, please try again later.",
});

// --- Sessions (Postgres store) ---
const PgSession = connectPgSimple(session);

app.use(
  session({
    store: new PgSession({
      pool,
      tableName: "session",
    }),
    name: "sid",
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: IN_PROD,
      sameSite: IN_PROD ? "none" : "lax",
      maxAge: 1000 * 60 * 60 * 24 * 7,
    },
  })
);

// --- ✅ CSRF Protection ---
const csrfProtection = csurf({ cookie: false });
app.use(csrfProtection);

app.get("/api/csrf-token", (req, res) => {
  res.json({ csrfToken: req.csrfToken() });
});

// --- ✅ ROUTES (under /api prefix) ---
app.use("/api/auth", authLimiter, authRouter);
app.use("/api/user", userRoutes);
app.use("/api/posts", postsRoutes);
app.use("/api/friends", friendsRoutes);

// --- Static uploads (if needed locally) ---
app.use("/uploads", express.static("uploads"));

// --- Error handler ---
app.use((err, req, res, next) => {
  if (err.code === "EBADCSRFTOKEN") {
    return res.status(403).json({ error: "Invalid CSRF token" });
  }
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

// --- Start server ---
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
