import SparePart from "../models/SparePart.js";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadDir = path.join(__dirname, "../public/uploads/spareparts");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9) + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Only images allowed'));
  }
});

export const getSpareParts = async (req, res) => {
  try {
    const parts = await SparePart.find().sort({ createdAt: -1 });
    res.json(parts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getSparePart = async (req, res) => {
  try {
    const part = await SparePart.findById(req.params.id);
    if (!part) return res.status(404).json({ message: "Part not found" });
    res.json(part);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createSparePart = [
  upload.single('image'),
  async (req, res) => {
    try {
      const partData = {
        name: req.body.name,
        description: req.body.description,
        price: parseFloat(req.body.price),
        quantity: parseInt(req.body.quantity),
        category: req.body.category,
      };
      if (req.file) partData.image = `/uploads/spareparts/${req.file.filename}`;

      const part = new SparePart(partData);
      await part.save();
      res.status(201).json(part);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
];

export const updateSparePart = [
  upload.single('image'),
  async (req, res) => {
    try {
      const part = await SparePart.findById(req.params.id);
      if (!part) return res.status(404).json({ message: "Part not found" });

      part.name = req.body.name || part.name;
      part.description = req.body.description || part.description;
      part.price = req.body.price ? parseFloat(req.body.price) : part.price;
      part.quantity = req.body.quantity ? parseInt(req.body.quantity) : part.quantity;
      part.category = req.body.category || part.category;
      if (req.file) {
        // Delete old image if exists
        if (part.image) {
          const oldPath = path.join(__dirname, "../public", part.image);
          if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        }
        part.image = `/uploads/spareparts/${req.file.filename}`;
      }

      await part.save();
      res.json(part);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
];

export const deleteSparePart = async (req, res) => {
  try {
    const part = await SparePart.findById(req.params.id);
    if (!part) return res.status(404).json({ message: "Part not found" });

    if (part.image) {
      const imagePath = path.join(__dirname, "../public", part.image);
      if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
    }

    await SparePart.findByIdAndDelete(req.params.id);
    res.json({ message: "Part deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
