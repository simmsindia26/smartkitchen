import { Router } from "express";

import protect from "../middlewares/auth.middleware.js";

import {
  getAddresses,
  createAddress,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
} from "../controllers/address.controller.js";

const router = Router();

router.use(protect);

// Get All Addresses
router.get("/", getAddresses);

// Add Address
router.post("/", createAddress);

// Update Address
router.put("/:id", updateAddress);

// Delete Address
router.delete("/:id", deleteAddress);

// Set Default Address
router.patch(
  "/:id/default",
  setDefaultAddress
);

export default router;