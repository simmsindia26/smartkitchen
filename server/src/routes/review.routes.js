import { Router } from "express";

import protect from "../middlewares/auth.middleware.js";

import {
  createReview,
  getProductReviews,
  getReviews,
  getReview
} from "../controllers/review.controller.js";

const router = Router();
router.get("/", protect, getReviews);

router.get("/:id/details", protect, getReview);

router.get("/:productId", getProductReviews);

router.post("/", protect, createReview);

export default router;