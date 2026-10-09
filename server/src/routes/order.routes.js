import { Router } from "express";

import {
  createOrder,
  getMyOrders,
  getOrder,
  getOrders,
  updateOrderStatus,
  getInvoice,
  downloadInvoice,
  getMyDigitalProducts,
  downloadDigitalProduct,
  submitUpiPayment,
  verifyUpiPayment,
  rejectUpiPayment,
} from "../controllers/order.controller.js";

import protect from "../middlewares/auth.middleware.js";
import isAdmin from "../middlewares/admin.middleware.js";

const router = Router();

// ============================================================
// CREATE ORDER
// ============================================================

router.post(
  "/",
  protect,
  createOrder
);

// ============================================================
// USER ORDERS
// ============================================================

router.get(
  "/my-orders",
  protect,
  getMyOrders
);

// ============================================================
// DIGITAL PRODUCTS
// IMPORTANT: These routes must come BEFORE /:id
// ============================================================

router.get(
  "/digital-products",
  protect,
  getMyDigitalProducts
);

router.get(
  "/digital-products/:productId/download",
  protect,
  downloadDigitalProduct
);

// ============================================================
// UPI PAYMENT
// ============================================================

// Customer submits UTR
router.post(
  "/:id/payment/upi",
  protect,
  submitUpiPayment
);

// ============================================================
// ADMIN PAYMENT VERIFICATION
// ============================================================

router.put(
  "/:id/payment/verify",
  protect,
  isAdmin,
  verifyUpiPayment
);

router.put(
  "/:id/payment/reject",
  protect,
  isAdmin,
  rejectUpiPayment
);

// ============================================================
// INVOICE
// ============================================================

router.get(
  "/:id/invoice",
  protect,
  getInvoice
);

// ============================================================
// SINGLE ORDER
// ============================================================

router.get(
  "/:id",
  protect,
  getOrder
);

// ============================================================
// ADMIN ORDERS
// ============================================================

router.get(
  "/",
  protect,
  isAdmin,
  getOrders
);

router.patch("/:id/status", protect, isAdmin, updateOrderStatus);

router.get(
  "/:id/download-invoice",
  protect,
  isAdmin,
  downloadInvoice
);

export default router;
