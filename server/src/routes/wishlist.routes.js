import { Router } from "express";

import protect from "../middlewares/auth.middleware.js";

import {
  addToWishlist,
  getWishlist,
  removeFromWishlist,
  clearWishlist,
  wishlistCount,
} from "../controllers/wishlist.controller.js";

const router = Router();

router.use(protect);

// Get Wishlist
router.get("/", getWishlist);

// Wishlist Count
router.get("/count", wishlistCount);

// Add Product
router.post("/", addToWishlist);

// Remove Product
router.delete(
  "/:productId",
  removeFromWishlist
);

// Clear Wishlist
router.delete("/", clearWishlist);

export default router;