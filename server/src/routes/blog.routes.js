import { Router } from "express";

import protect from "../middlewares/auth.middleware.js";
import isAdmin from "../middlewares/admin.middleware.js";
import upload from "../middlewares/upload.middleware.js";

import {
  createBlog,
  getBlogs,
  getBlog,
  updateBlog,
  deleteBlog,
} from "../controllers/blog.controller.js";

const router = Router();

/* ==========================================================================
   Public Routes
=========================================================================== */

router.get("/", getBlogs);

router.get("/:slug", getBlog);

/* ==========================================================================
   Admin Routes
=========================================================================== */

router.post(
  "/",
  protect,
  isAdmin,
  upload().single("banner"),
  createBlog
);

router.put(
  "/:id",
  protect,
  isAdmin,
  upload().single("banner"),
  updateBlog
);

router.delete(
  "/:id",
  protect,
  isAdmin,
  deleteBlog
);

export default router;