import { Router } from "express";
import {
  getSpareParts,
  getSparePart,
  createSparePart,
  updateSparePart,
  deleteSparePart,
} from "../controllers/sparePartController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

// Public read
router.get("/", getSpareParts);
router.get("/:id", getSparePart);

// Protected CRUD
router.post("/", protect, createSparePart);
router.put("/:id", protect, updateSparePart);
router.delete("/:id", protect, deleteSparePart);

export default router;
