import { Router } from "express";

import {
  createBlogCategory,
  getBlogCategories,
  getBlogCategory,
  updateBlogCategory,
  deleteBlogCategory,
} from "../controllers/blogCategory.controller.js";

import protect from "../middlewares/auth.middleware.js";
import isAdmin from "../middlewares/admin.middleware.js";
import upload from "../middlewares/upload.middleware.js";

const router = Router();

/* ==========================================================================
   Public Routes
=========================================================================== */

router.get("/", getBlogCategories);

router.get("/:id", getBlogCategory);

/* ==========================================================================
   Admin Routes
=========================================================================== */

router.post(
  "/",
  protect,
  isAdmin,
  upload().single("image"),
  createBlogCategory
);

router.put(
  "/:id",
  protect,
  isAdmin,
  upload().single("image"),
  updateBlogCategory
);

router.delete(
  "/:id",
  protect,
  isAdmin,
  deleteBlogCategory
);

export default router;