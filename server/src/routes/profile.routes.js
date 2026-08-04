import { Router } from "express";

import protect from "../middlewares/auth.middleware.js";

import {
  getProfileDashboard,
} from "../controllers/profile.controller.js";

const router = Router();

router.use(protect);

router.get(
  "/dashboard",
  getProfileDashboard
);

export default router;