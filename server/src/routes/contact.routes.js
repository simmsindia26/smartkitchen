import { Router } from "express";

import protect from "../middlewares/auth.middleware.js";
import isAdmin from "../middlewares/admin.middleware.js";

import {
  createContact,
  getContacts,
  markAsRead,
} from "../controllers/contact.controller.js";

const router = Router();

router.post("/", createContact);

router.get("/", protect, isAdmin, getContacts);

router.put("/:id/read", protect, isAdmin, markAsRead);

export default router;