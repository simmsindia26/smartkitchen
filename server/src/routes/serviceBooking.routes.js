import { Router } from "express";

import {
  createServiceBooking,
  getMyServiceBookings,
  getServiceBooking,
  getAllServiceBookings,
  updateServiceBookingStatus,
  updateServicePayment,
} from "../controllers/serviceBooking.controller.js";

import protect from "../middlewares/auth.middleware.js";
import isAdmin from "../middlewares/admin.middleware.js";

const router = Router();

/*
|--------------------------------------------------------------------------
| CUSTOMER
|--------------------------------------------------------------------------
*/

// Create service booking
// POST /api/service-bookings
router.post("/", protect, createServiceBooking);

// Get logged-in user's bookings
// GET /api/service-bookings/my-bookings
router.get("/my-bookings", protect, getMyServiceBookings);

/*
|--------------------------------------------------------------------------
| ADMIN
|--------------------------------------------------------------------------
*/

// Get all bookings
// GET /api/service-bookings
router.get("/", protect, isAdmin, getAllServiceBookings);

// Update booking status
// PATCH /api/service-bookings/:id/status
router.patch(
  "/:id/status",
  protect,
  isAdmin,
  updateServiceBookingStatus
);

// Confirm/reject payment manually
// PATCH /api/service-bookings/:id/payment
router.patch(
  "/:id/payment",
  protect,
  isAdmin,
  updateServicePayment
);

/*
|--------------------------------------------------------------------------
| SINGLE BOOKING
|--------------------------------------------------------------------------
*/

// GET /api/service-bookings/:id
router.get("/:id", protect, getServiceBooking);

export default router;
