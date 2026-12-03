import { Router } from "express";
import {
  validateCoupon,
  getAvailableCoupons,
  getCoupons,
  createCoupon,
  updateCoupon,
  deleteCoupon,
} from "../controllers/coupon.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import isAdmin from "../middlewares/admin.middleware.js";
const router = Router();

// Customer endpoints
router.get("/available", protect, getAvailableCoupons);
router.post("/validate", protect, validateCoupon);

// Admin-only coupon management
router.get("/", protect, isAdmin, getCoupons);
router.post("/", protect, isAdmin, createCoupon);
router.patch("/:id", protect, isAdmin, updateCoupon);
router.delete("/:id", protect, isAdmin, deleteCoupon);

export default router;
