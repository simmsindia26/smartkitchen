
import { Router } from "express";
import {
  getActiveAnnouncements,
  getAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
} from "../controllers/announcement.controller.js";

import { protect } from "../middlewares/auth.middleware.js";

const router = Router();

import isAdmin from "../middlewares/admin.middleware.js";

// Public endpoint
router.get("/active", getActiveAnnouncements);

// Protected admin endpoints
router.get("/", protect, isAdmin, getAnnouncements);
router.post("/", protect, isAdmin, createAnnouncement);
router.patch("/:id", protect, isAdmin, updateAnnouncement);
router.delete("/:id", protect, isAdmin, deleteAnnouncement);

export default router;
