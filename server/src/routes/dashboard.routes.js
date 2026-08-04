import express from "express";

import {
  getDashboardStats,
  getRevenueAnalytics,
  getRecentOrders,
  getActivities,
} from "../controllers/dashboard.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
import {isAdmin} from "../middlewares/admin.middleware.js";
const router = express.Router();

router.use(protect, isAdmin);

router.get("/stats", getDashboardStats);
router.get("/revenue", getRevenueAnalytics);
router.get("/recent-orders", getRecentOrders);
router.get("/activities", getActivities);

export default router;