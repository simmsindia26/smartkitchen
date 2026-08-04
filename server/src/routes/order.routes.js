import { Router } from "express";

import protect from "../middlewares/auth.middleware.js";
import isAdmin from "../middlewares/admin.middleware.js";

import {
    createOrder,
    getMyOrders,
    getOrder,
    getOrders,
    updateOrderStatus,
    getInvoice,
    downloadInvoice
} from "../controllers/order.controller.js";

const router = Router();

router.use(protect);

router.post("/", createOrder);

router.get("/my-orders", getMyOrders);

router.get("/:id", getOrder);

router.get("/", isAdmin, getOrders);

router.patch("/:id/status", isAdmin, updateOrderStatus);


router.get(
  "/:id/invoice",
  downloadInvoice
);
export default router;