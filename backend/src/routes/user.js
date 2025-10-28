import express from "express";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import pool from "../db/db.js";

const router = express.Router();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "gym-social-pfps",
    allowed_formats: ["jpg", "png", "jpeg"],
    transformation: [{ width: 400, height: 400, crop: "fill", gravity: "face" }],
  },
});

const upload = multer({ storage });

// ✅ Fixed route
router.put("/pfp", upload.single("pfp"), async (req, res) => {
  const { user_id } = req.body;
  const file = req.file;

  if (!file || !user_id) {
    return res.status(400).json({ error: "Missing file or user_id" });
  }

  try {
    const imageUrl = file.path;
    await pool.query("UPDATE users SET pfp_url = $1 WHERE id = $2", [imageUrl, user_id]);
    res.json({ message: "Profile picture updated!", pfp_url: imageUrl });
  } catch (err) {
    console.error("PFP upload error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
