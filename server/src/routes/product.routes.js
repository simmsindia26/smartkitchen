import { Router } from "express";

import {
  createProduct,
  getProducts,
  getProduct,
  getAdminProduct,
  updateProduct,
  deleteProduct,
  getFeaturedProducts,
  getProductsByCategory,
  getProductsByFestival,
  getProductsByBrand,
} from "../controllers/product.controller.js";

import protect from "../middlewares/auth.middleware.js";
import isAdmin from "../middlewares/admin.middleware.js";
import upload from "../middlewares/upload.middleware.js";

const router = Router();

/* -------------------------------------------------------------------------- */
/* PUBLIC                                                                     */
/* -------------------------------------------------------------------------- */

router.get("/", getProducts);

router.get(
  "/featured",
  getFeaturedProducts
);

router.get(
  "/category/:categoryId",
  getProductsByCategory
);

router.get(
  "/festival/:festivalId",
  getProductsByFestival
);

router.get(
  "/brand/:brandId",
  getProductsByBrand
);

/* -------------------------------------------------------------------------- */
/* ADMIN                                                                      */
/* -------------------------------------------------------------------------- */

/*
 * IMPORTANT:
 * Admin uses PRODUCT ID.
 */

router.get(
  "/admin/:id",
  protect,
  isAdmin,
  getAdminProduct
);

router.post(
  "/",
  protect,
  isAdmin,
  upload("products").fields([
    {
      name: "images",
      maxCount: 10,
    },
    {
      name: "digitalFile",
      maxCount: 1,
    },
  ]),
  createProduct
);

router.put(
  "/:id",
  protect,
  isAdmin,
  upload("products").fields([
    {
      name: "images",
      maxCount: 10,
    },
    {
      name: "digitalFile",
      maxCount: 1,
    },
  ]),
  updateProduct
);

router.delete(
  "/:id",
  protect,
  isAdmin,
  deleteProduct
);

/* -------------------------------------------------------------------------- */
/* PUBLIC PRODUCT BY SLUG                                                    */
/* -------------------------------------------------------------------------- */

/*
 * Keep this AFTER the admin routes.
 */

router.get(
  "/:slug",
  getProduct
);

export default router;