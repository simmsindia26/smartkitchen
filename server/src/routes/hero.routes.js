import { Router } from "express";

import protect from "../middlewares/auth.middleware.js";
import isAdmin from "../middlewares/admin.middleware.js";
import upload from "../middlewares/upload.middleware.js";

import {
  getHeroSlides,
  getAdminHeroSlides,
  getHeroSlide,
  createHeroSlide,
  updateHeroSlide,
  deleteHeroSlide,
} from "../controllers/hero.controller.js";

const router = Router();

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/

router.get("/", getHeroSlides);

/*
|--------------------------------------------------------------------------
| Admin Routes
|--------------------------------------------------------------------------
*/

router.get(
  "/admin",
  protect,
  isAdmin,
  getAdminHeroSlides
);

router.get(
  "/admin/:id",
  protect,
  isAdmin,
  getHeroSlide
);

router.post(
  "/",
  protect,
  isAdmin,
  upload("hero").single("image"),
  createHeroSlide
);

router.put(
  "/:id",
  protect,
  isAdmin,
  upload("hero").single("image"),
  updateHeroSlide
);

router.delete(
  "/:id",
  protect,
  isAdmin,
  deleteHeroSlide
);

export default router;