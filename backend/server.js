// import express from "express";
// import cors from "cors";
// import bodyParser from "body-parser";
// import dotenv from "dotenv";
// import path from "path";
// import cmsRoutes from "./routes/cmsRoutes.js";

// dotenv.config();

// const app = express();
// const PORT = process.env.PORT || 5000;

// // ✅ CORRECT STATIC PATH (MATCHES MULTER)
// const uploadsPath = path.join(process.cwd(), "public", "uploads", "cms");
// app.use("/cmsuploads", express.static(uploadsPath));

// // Middleware
// app.use(cors());
// app.use(bodyParser.json());

// // Routes
// app.use("/api/cms-pages", cmsRoutes);

// app.listen(PORT, () => {
//   console.log(`🚀 Server running at http://localhost:${PORT}`);
// });
