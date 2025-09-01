import { connectDB } from "../../lib/db";
import multer from "multer";
import path from "path";
import fs from "fs";

// Disable Next.js body parsing
export const config = {
  api: {
    bodyParser: false,
  },
};

// Configure storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = path.join(process.cwd(), "public/schoolImages");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// Helper to run multer as promise
function runMiddleware(req, res, fn) {
  return new Promise((resolve, reject) => {
    fn(req, res, (result) => {
      if (result instanceof Error) return reject(result);
      return resolve(result);
    });
  });
}

export default async function handler(req, res) {
  if (req.method === "POST") {
    try {
      await runMiddleware(req, res, upload.single("image"));

      const { name, address, city, state, contact, email_id } = req.body;
      const imagePath = req.file ? `/schoolImages/${req.file.filename}` : null;

      if (!imagePath) {
        return res.status(400).json({ error: "Image is required" });
      }

      const db = await connectDB();
      await db.execute(
        "INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [name, address, city, state, contact, imagePath, email_id]
      );

      res.status(200).json({ message: "School added successfully!" });
    } catch (err) {
      console.error("Upload error:", err);
      res.status(500).json({ error: err.message });
    }
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
}
