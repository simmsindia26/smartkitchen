import { Router } from "express";

import {
  createFestival,
  getFestivals,
  getFestival,
  updateFestival,
  deleteFestival,
  getCurrentFestival
} from "../controllers/festival.controller.js";

import protect from "../middlewares/auth.middleware.js";
import isAdmin from "../middlewares/admin.middleware.js";
import upload from "../middlewares/upload.middleware.js";

const router = Router();

/* ============================
   Public Routes
============================ */

router.get("/", getFestivals);

router.get(
  "/current",
  getCurrentFestival
);


router.get("/:slug", getFestival);

/* ============================
   Admin Routes
============================ */

router.post(
  "/",
  protect,
  isAdmin,
  upload().single("banner"),
  createFestival
);

router.put(
  "/:id",
  protect,
  isAdmin,
  upload().single("banner"),
  updateFestival
);

router.delete(
  "/:id",
  protect,
  isAdmin,
  deleteFestival
);

export default router;