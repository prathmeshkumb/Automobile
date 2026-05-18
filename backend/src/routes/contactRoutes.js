import { Router } from "express";
import {
  listContacts,
  getContact,
  createContact,
  updateContact,
  deleteContact,
} from "../controllers/contactController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", protect, listContacts);
router.get("/:id", protect, getContact);
router.post("/", createContact);
router.put("/:id", protect, updateContact);
router.delete("/:id", protect, deleteContact);

export default router;
