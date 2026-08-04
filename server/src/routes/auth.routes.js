import { Router } from "express";

import {
  register,
  login,
  getProfile,
  getCustomers
} from "../controllers/auth.controller.js";
import isAdmin from "../middlewares/admin.middleware.js";

import protect from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/register", register);

router.post("/login", login);

router.get("/profile", protect, getProfile);

router.get(
  "/customers",
  getCustomers
);

export default router;