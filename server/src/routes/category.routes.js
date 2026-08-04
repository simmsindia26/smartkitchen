import { Router } from "express";

import {
  createCategory,
  getCategories,
  getCategory,
  updateCategory,
  deleteCategory,
  getHomeCategories
} from "../controllers/category.controller.js";

import protect from "../middlewares/auth.middleware.js";
import isAdmin from "../middlewares/admin.middleware.js";
import upload from "../middlewares/upload.middleware.js";

const router = Router();

// =======================
// Public Routes
// =======================
router.get(
  "/home",
  getHomeCategories
);
router.get("/", getCategories);
router.get("/:id", getCategory);

// =======================
// Admin Routes
// =======================
router.post(
  "/",
  protect,
  isAdmin,
  upload("categories").single("image"),
  createCategory
);

router.put(
  "/:id",
  protect,
  isAdmin,
  upload("categories").single("image"),
  updateCategory
);

router.delete(
  "/:id",
  protect,
  isAdmin,
  deleteCategory
);

export default router;