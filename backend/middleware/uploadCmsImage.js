// backend/middleware/uploadCmsImage.js
import multer from "multer";
import path from "path";
import fs from "fs";

// Full path to public/uploads/cms
const uploadsDir = path.join(process.cwd(), "public", "uploads", "cms");

// Ensure folder exists
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Multer storage
const storage = multer.diskStorage({
  destination: uploadsDir,
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

export const uploadCmsImage = multer({ storage });
