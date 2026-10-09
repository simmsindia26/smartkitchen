import { Router } from "express";

import protect from "../middlewares/auth.middleware.js";

import {
  addToCart,
  getCart,
  updateCart,
  removeFromCart,
  clearCart,
} from "../controllers/cart.controller.js";

const router = Router();

router.use(protect);

router.get("/", getCart);

router.post(
  "/",
  protect,
  addToCart
);
router.put("/", updateCart);

router.delete("/:productId", removeFromCart);

router.delete("/", clearCart);

export default router;