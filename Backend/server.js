// server.js
import express from "express";
import cors from "cors";
import multer from "multer";
import path from "path";
import fs from "fs";
import mongoose from "mongoose";
import { fileURLToPath } from "url";
import authRoutes from "./Routes/Auth.js";

const app = express();
const PORT = 5000;

/* ---------------- MIDDLEWARE ---------------- */
app.use(cors());
app.use(express.json());

/* ---------------- __dirname FIX ---------------- */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* ---------------- MONGODB CONNECTION ---------------- */
mongoose
  .connect(
    "mongodb+srv://ResumeUser:resume123@cluster0.irx8p.mongodb.net/resume_analyser"
  )
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB error:", err));

/* ---------------- ⭐ NEW: RESUME MODEL ---------------- */
const resumeSchema = new mongoose.Schema({
  storedFileName: String,      // actual file in uploads folder
  originalFileName: String,    // name user uploaded
  score: Number,
  suggestions: [String],
  uploadedAt: {
    type: Date,
    default: Date.now,
  },
});

const Resume = mongoose.model("Resume", resumeSchema);

/* ---------------- ENSURE uploads FOLDER ---------------- */
const uploadDir = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

/* ---------------- MULTER SETUP ---------------- */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = /pdf|doc|docx/;
    const ext = path.extname(file.originalname).toLowerCase();

    if (allowed.test(ext)) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF, DOC, DOCX files are allowed"));
    }
  },
});

/* ---------------- TEST ROUTE ---------------- */
app.get("/", (req, res) => {
  res.send("Backend running successfully 🚀");
});

/* ---------------- ⭐ MODIFIED UPLOAD API ---------------- */
app.post("/api/upload", (req, res) => {
  upload.single("resume")(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ message: err.message });
    }

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const score = Math.floor(Math.random() * 31) + 70;

    let suggestions = [];
    if (score >= 90) {
      suggestions = [
        "Excellent resume structure",
        "Strong skill set",
        "Well-formatted resume",
      ];
    } else if (score >= 80) {
      suggestions = [
        "Good resume structure",
        "Minor improvements needed",
      ];
    } else if (score >= 70) {
      suggestions = [
        "Average resume",
        "Improve formatting and skills",
      ];
    } else {
      suggestions = [
        "Poor resume",
        "Add more skills and projects",
      ];
    }

    // ⭐ NEW: SAVE RESUME HISTORY IN DB
    const resume = new Resume({
      storedFileName: req.file.filename,
      originalFileName: req.file.originalname,
      score,
      suggestions,
    });

    await resume.save();

    res.json({
      message: "Resume uploaded successfully",
      score,
      suggestions,
    });
  });
});

/* ---------------- ⭐ NEW: GET HISTORY API ---------------- */
app.get("/api/history", async (req, res) => {
  try {
    const history = await Resume.find().sort({ uploadedAt: -1 });
    res.json(history);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch history" });
  }
});

/* ---------------- ⭐ NEW: DELETE RESUME API ---------------- */
app.delete("/api/history/:id", async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    // delete file from uploads folder
    const filePath = path.join(uploadDir, resume.storedFileName);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await Resume.findByIdAndDelete(req.params.id);

    res.json({ message: "Resume deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
});

/* ---------------- AUTH ROUTES ---------------- */
app.use("/api/auth", authRoutes);

/* ---------------- GLOBAL ERROR HANDLER ---------------- */
app.use((err, req, res, next) => {
  console.error("SERVER ERROR:", err.message);
  res.status(500).json({ message: "Internal Server Error" });
});

/* ---------------- START SERVER ---------------- */
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
