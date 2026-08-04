import { Router } from "express";

import {
  createEvent,
  getEvents,
  getEvent,
  updateEvent,
  deleteEvent,
  getEventById
} from "../controllers/event.controller.js";

import protect from "../middlewares/auth.middleware.js";
import isAdmin from "../middlewares/admin.middleware.js";
import upload from "../middlewares/upload.middleware.js";

const router = Router();

/* ============================
   Public Routes
============================ */

router.get("/", getEvents);

router.get("/:slug", getEvent);

/* ============================
   Admin Routes
============================ */

router.post(
  "/",
  protect,
  isAdmin,
  upload().fields([
    {
      name: "banner",
      maxCount: 1,
    },
    {
      name: "gallery",
      maxCount: 20,
    },
  ]),
  createEvent
);

router.put(
  "/:id",
  protect,
  isAdmin,
  upload().fields([
    {
      name: "banner",
      maxCount: 1,
    },
    {
      name: "gallery",
      maxCount: 20,
    },
  ]),
  updateEvent
);

router.delete(
  "/:id",
  protect,
  isAdmin,
  deleteEvent
);
router.get(
  "/details/:id",
  getEventById
);

router.get(
  "/:slug",
  getEvent
);

export default router;