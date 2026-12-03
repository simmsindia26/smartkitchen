import { Router } from "express";

import {
  register,
  login,
  googleAuth,
  getProfile,
  getCustomers,
} from "../controllers/auth.controller.js";
import isAdmin from "../middlewares/admin.middleware.js";
import protect from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);

// Google OAuth routes
router.post("/google", googleAuth);
router.post("/google/login", (req, res, next) => {
  req.body.mode = "login";
  googleAuth(req, res, next);
});
router.post("/google/register", (req, res, next) => {
  req.body.mode = "register";
  googleAuth(req, res, next);
});

router.get("/profile", protect, getProfile);
router.get("/customers", getCustomers);

export default router;
