import express from "express";
import db from "../db.js";
import fs from "fs";
import path from "path";
import { uploadCmsImage } from "../middleware/uploadCmsImage.js";

const router = express.Router();

// Absolute path to image folder
const uploadsDir = path.join(process.cwd(), "public", "uploads", "cms");

/* ===========================
   GET all CMS pages
=========================== */
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM cms_pages ORDER BY id DESC"
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch pages" });
  }
});

/* ===========================
   ADD CMS page
=========================== */
router.post("/", uploadCmsImage.single("image"), async (req, res) => {
  try {
    const { name, slug, content, status } = req.body;
    const image = req.file ? req.file.filename : null;

    const [result] = await db.query(
      `INSERT INTO cms_pages (name, slug, content, image, status)
       VALUES (?, ?, ?, ?, ?)`,
      [name, slug, content, image, status]
    );

    const [newPage] = await db.query(
      "SELECT * FROM cms_pages WHERE id=?",
      [result.insertId]
    );

    res.json(newPage[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create page" });
  }
});

/* ===========================
   UPDATE CMS page (WITH IMAGE CLEANUP)
=========================== */
router.put("/:id", uploadCmsImage.single("image"), async (req, res) => {
  try {
    const { id } = req.params;
    const { name, slug, content, status } = req.body;

    // Get existing page
    const [rows] = await db.query(
      "SELECT image FROM cms_pages WHERE id=?",
      [id]
    );

    if (!rows.length) {
      return res.status(404).json({ error: "Page not found" });
    }

    const oldImage = rows[0].image;
    let newImage = oldImage;

    // If new image uploaded → delete old one
    if (req.file) {
      newImage = req.file.filename;

      if (oldImage) {
        const oldImagePath = path.join(uploadsDir, oldImage);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
    }

    await db.query(
      `UPDATE cms_pages
       SET name=?, slug=?, content=?, status=?, image=?
       WHERE id=?`,
      [name, slug, content, status, newImage, id]
    );

    const [updatedPage] = await db.query(
      "SELECT * FROM cms_pages WHERE id=?",
      [id]
    );

    res.json(updatedPage[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update page" });
  }
});

/* ===========================
   DELETE CMS page (WITH IMAGE CLEANUP)
=========================== */
router.delete("/:id", async (req, res) => {
  try {
    // Get image name
    const [rows] = await db.query(
      "SELECT image FROM cms_pages WHERE id=?",
      [req.params.id]
    );

    if (!rows.length) {
      return res.status(404).json({ error: "Page not found" });
    }

    const image = rows[0].image;

    // Delete DB record
    await db.query(
      "DELETE FROM cms_pages WHERE id=?",
      [req.params.id]
    );

    // Delete image file
    if (image) {
      const imagePath = path.join(uploadsDir, image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete page" });
  }
});

export default router;
