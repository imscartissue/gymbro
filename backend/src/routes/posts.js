import express from "express";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import pool from "../db/db.js";

const router = express.Router();

// --- Cloudinary Config ---
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// --- Multer Cloudinary Storage ---
const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => {
    let folder = "gym-social-posts";
    let resourceType = file.mimetype.startsWith("image") ? "image" : "video";

    return {
      folder,
      resource_type: resourceType,
      public_id: `${Date.now()}-${file.originalname}`,
      transformation:
        resourceType === "image"
          ? [{ width: 1000, crop: "limit" }]
          : [{ quality: "auto" }],
    };
  },
});

const upload = multer({ storage });

// --- Routes ---

// Get all posts for a specific user
router.get("/:userId", async (req, res) => {
  const { userId } = req.params;
  try {
    const result = await pool.query(
      "SELECT * FROM posts WHERE user_id = $1 ORDER BY created_at DESC",
      [userId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Create a post with optional media upload to Cloudinary
router.post("/", upload.single("media"), async (req, res) => {
  const { user_id, content } = req.body;
  const file = req.file;

  try {
    let mediaUrl = null;
    let mediaType = null;

    if (file && file.path) {
      mediaUrl = file.path; // Cloudinary gives full URL
      mediaType = file.mimetype.startsWith("image") ? "image" : "video";
    }

    const result = await pool.query(
      `INSERT INTO posts (user_id, content, media_url, media_type)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [user_id, content || null, mediaUrl, mediaType]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Delete a post (and its Cloudinary media if it exists)
router.delete("/:postId", async (req, res) => {
  const { postId } = req.params;
  const { user_id } = req.body;

  try {
    // Check if the post exists and belongs to the user
    const check = await pool.query(
      "SELECT * FROM posts WHERE id = $1 AND user_id = $2",
      [postId, user_id]
    );

    if (check.rows.length === 0)
      return res.status(403).json({ error: "Not authorized to delete this post" });

    const post = check.rows[0];

    // If post has media, delete it from Cloudinary
    if (post.media_url) {
      try {
        // Extract Cloudinary public ID from URL
        // Example URL: https://res.cloudinary.com/<cloud_name>/image/upload/v1234567890/gym-social-posts/1697057012345-filename.jpg
        const parts = post.media_url.split("/");
        const publicIdWithExt = parts.slice(-2).join("/"); // e.g. "gym-social-posts/1697057012345-filename.jpg"
        const publicId = publicIdWithExt.substring(0, publicIdWithExt.lastIndexOf(".")); // remove extension

        await cloudinary.uploader.destroy(publicId, {
          resource_type: post.media_type === "video" ? "video" : "image",
        });

        console.log("Cloudinary media deleted:", publicId);
      } catch (cloudErr) {
        console.error("Cloudinary deletion error:", cloudErr);
      }
    }

    // Delete post from DB
    await pool.query("DELETE FROM posts WHERE id = $1", [postId]);

    res.json({ message: "Post and media deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
