import { Router } from "express";

import {
  createBrand,
  getBrands,
  getBrand,
  updateBrand,
  deleteBrand,
  getHomeBrands,
} from "../controllers/brand.controller.js";

import protect from "../middlewares/auth.middleware.js";
import isAdmin from "../middlewares/admin.middleware.js";
import upload from "../middlewares/upload.middleware.js";

const router = Router();

// =======================
// Public Routes
// =======================
router.get("/home", getHomeBrands);
router.get("/", getBrands);
router.get("/:id", getBrand);

// =======================
// Admin Routes
// =======================
router.post(
  "/",
  protect,
  isAdmin,
  upload("brands").single("image"),
  createBrand
);

router.put(
  "/:id",
  protect,
  isAdmin,
  upload("brands").single("image"),
  updateBrand
);

router.delete("/:id", protect, isAdmin, deleteBrand);

export default router;
