import "dotenv/config";
import express from "express";
import cors from "cors";
import mysql from "mysql2";
import jwt from "jsonwebtoken";
import multer from "multer";
import path from "path";
import fs from "fs";
import authRoutes from "./auth.js";
import nodemailer from "nodemailer";

const app = express();

// 1. MIDDLEWARE
app.use(cors());
app.use(express.json());

// 2. CREATE UPLOAD DIRECTORY
const uploadDir = path.join(process.cwd(), "public", "uploads", "cms");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// 3. STATIC FOLDER FOR IMAGES
app.use("/cmsuploads", express.static(uploadDir));

// 4. MULTER CONFIG
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// 5. DATABASE CONNECTION
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3307
});

db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err.message);
  } else {
    console.log("✅ Database connected successfully");
    // CRITICAL: Make db available to authRoutes
    app.set("db", db); 
  }
});

// 6. HELPER: AUTO-GENERATE SLUG
const generateSlug = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-");
};

// 7. ROUTES

// --- Auth Routes ---
app.use("/api/auth", authRoutes);
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "No token provided" });

  const token = authHeader.split(" ")[1];
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ message: "Invalid token" });
    req.user = decoded;
    next();
  });
};
// --- Services Routes (FIXES THE 404 ERROR) ---

// Public Services Route
app.get("/api/services/public", (req, res) => {
  const sql = "SELECT * FROM services ORDER BY id DESC";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Admin View All Services
app.get("/api/services", (req, res) => {
  const sql = "SELECT * FROM services ORDER BY id DESC";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});
app.post("/api/services", authenticate, (req, res) => {
  const { title, description, icon, slug } = req.body;
  const sql = "INSERT INTO services (title, description, icon, slug, user_id) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [title, description, icon, slug, req.user.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: "Service created", id: result.insertId });
  });
});

// UPDATE SERVICE (FIXED PARAMETERS)
app.put("/api/services/:id", authenticate, (req, res) => {
  const { title, description, icon, slug } = req.body;
  const { id } = req.params;
  const sql = "UPDATE services SET title=?, description=?, icon=?, slug=? WHERE id=? AND user_id=?";
  db.query(sql, [title, description, icon, slug, id, req.user.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Service updated" });
  });
});

app.delete("/api/services/:id", authenticate, (req, res) => {
  const sql = "DELETE FROM services WHERE id = ? AND user_id = ?";
  db.query(sql, [req.params.id, req.user.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Service deleted" });
  });
});

// --- CMS Routes ---

app.get("/api/cms-pages", (req, res) => {
  db.query("SELECT * FROM cms_pages ORDER BY id DESC", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.get("/api/cms/:slug", (req, res) => {
  const { slug } = req.params;
  db.query("SELECT * FROM cms_pages WHERE slug = ?", [slug], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ message: "Page not found" });
    res.json(results[0]); 
  });
});

app.post("/api/cms-pages", upload.single("image"), (req, res) => {
  const { name, status, content } = req.body;
  const slug = generateSlug(name);
  const image = req.file ? req.file.filename : null;

  const sql = "INSERT INTO cms_pages (name, slug, status, content, image) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [name, slug, status, content, image], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: result.insertId, slug });
  });
});

app.delete("/api/cms-pages/:id", (req, res) => {
  db.query("DELETE FROM cms_pages WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Page deleted successfully" });
  });
});

// --- CONTACT FORM API ---
app.post("/api/contact", async (req, res) => {
  const { name, email, contactno, message } = req.body;

  if (!name || !email || !contactno || !message) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const sql = "INSERT INTO contacts (name, email, contactno, message) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, email, contactno, message], async (err, result) => {
    if (err) {
      console.error("Store Error:", err);
      return res.status(500).json({ message: "Internal server error: Database" });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS },
    });

    const mailOptions = {
      from: email,
      to: process.env.MAIL_USER, 
      subject: `New Inquiry from ${name}`,
      html: `<h3>New Contact Inquiry</h3>
             <p><b>Name:</b> ${name}</p>
             <p><b>Email:</b> ${email}</p>
             <p><b>Phone:</b> ${contactno}</p>
             <p><b>Message:</b> ${message}</p>`
    };

    try {
      await transporter.sendMail(mailOptions);
      res.status(200).json({ message: "Inquiry stored and email sent!" });
    } catch (error) {
      res.status(200).json({ message: "Inquiry stored successfully, but email notification failed." });
    }
  });
});

app.get("/api/admin/contacts", (req, res) => {
  const sql = "SELECT * FROM contacts ORDER BY id DESC";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// 8. START SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});