import { Router } from "express";

import authRoutes from "./auth.routes.js";
import categoryRoutes from "./category.routes.js";
import brandRoutes from "./brand.routes.js";
import festivalRoutes from "./festival.routes.js";
import productRoutes from "./product.routes.js";
import eventRoutes from "./event.routes.js";
import cartRoutes from "./cart.routes.js";
import reviewRoutes from "./review.routes.js";
import blogRoutes from "./blog.routes.js";
import dashboardRoutes from "./dashboard.routes.js";
import contactRoute from "./contact.routes.js";
import orderRoutes from "./order.routes.js";
import blogCategoryRoutes from "./blogCategory.routes.js";
import serviceBookingRoutes from "./serviceBooking.routes.js";
import profileRoutes from "./profile.routes.js";
import addressRoutes from "./address.routes.js";
import heroRoutes from "./hero.routes.js";
import couponRoutes from "./coupon.routes.js";
import announcementRoutes from "./announcement.routes.js";
import wishlistoutes from "./wishlist.routes.js";
import delhiveryRoutes from "./delhivery.routes.js";

const router = Router();

router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Smart Kitchen API v1",
  });
});

router.use("/auth", authRoutes);
router.use("/categories", categoryRoutes);
router.use("/brands", brandRoutes);
router.use("/festivals", festivalRoutes);
router.use("/products", productRoutes);
router.use("/events", eventRoutes);
router.use("/cart", cartRoutes);
router.use("/reviews", reviewRoutes);
router.use("/blogs", blogRoutes);
router.use("/dashboard", dashboardRoutes);
router.use("/contact", contactRoute);
router.use("/blog-categories", blogCategoryRoutes);
router.use("/orders", orderRoutes);
router.use("/hero", heroRoutes);
router.use("/profile", profileRoutes);
router.use("/addresses", addressRoutes);
router.use("/service-bookings", serviceBookingRoutes);
router.use("/announcements", announcementRoutes);
router.use("/wishlist", wishlistoutes);
router.use("/delhivery", delhiveryRoutes);
// Discount and offer coupons
router.use("/coupons", couponRoutes);

export default router;
