import { Router } from "express";

import {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
  getFeaturedProducts
} from "../controllers/product.controller.js";

import protect from "../middlewares/auth.middleware.js";
import isAdmin from "../middlewares/admin.middleware.js";
import upload from "../middlewares/upload.middleware.js";

const router = Router();

/* ============================
   Public Routes
============================ */

router.get("/", getProducts);

router.get(
  "/featured",
  getFeaturedProducts
);

router.get("/:slug", getProduct);

/* ============================
   Admin Routes
============================ */

router.post(
  "/",
  protect,
  isAdmin,
  upload("products").array("images", 10),
  createProduct
);

router.put(
  "/:id",
  protect,
  isAdmin,
  upload("products").array("images", 10),
  updateProduct
);

router.delete(
  "/:id",
  protect,
  isAdmin,
  deleteProduct
);

export default router;