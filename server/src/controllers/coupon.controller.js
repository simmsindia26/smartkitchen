import Coupon from "../models/Coupon.js";
import Cart from "../models/Cart.js";
import Order from "../models/Order.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";

const codeOf = (value) => String(value || "").trim().toUpperCase();
const round2 = (value) => Number((Number(value) || 0).toFixed(2));

const calculateDiscount = ({ coupon, subtotal, items }) => {
  const now = new Date();
  if (!coupon || !coupon.isActive) throw new ApiError(400, "Invalid or inactive coupon code.");
  if (coupon.startDate && now < new Date(coupon.startDate)) throw new ApiError(400, "This coupon is not active yet.");
  if (coupon.endDate && now > new Date(coupon.endDate)) throw new ApiError(400, "This coupon has expired.");
  if (coupon.usageLimit > 0 && coupon.usageCount >= coupon.usageLimit) throw new ApiError(400, "This coupon has reached its usage limit.");
  if (subtotal < Number(coupon.minOrderAmount || 0)) throw new ApiError(400, `Minimum order value is ₹${round2(coupon.minOrderAmount)}.`);

  const allProducts = coupon.appliesTo !== "SELECTED_PRODUCTS";
  const eligible = items.filter((item) => allProducts || (coupon.applicableProducts || []).some((id) => String(id) === String(item.product?._id || item.product)));
  const eligibleSubtotal = round2(eligible.reduce((sum, item) => sum + Number(item.subtotal || 0), 0));
  if (eligibleSubtotal <= 0) throw new ApiError(400, "This coupon does not apply to the products in your cart.");

  let discount = coupon.discountType === "PERCENTAGE"
    ? eligibleSubtotal * Number(coupon.value) / 100
    : Number(coupon.value);
  if (coupon.discountType === "PERCENTAGE" && Number(coupon.maxDiscount || 0) > 0) discount = Math.min(discount, Number(coupon.maxDiscount));
  discount = round2(Math.min(eligibleSubtotal, Math.max(0, discount)));
  return {
    discountAmount: discount,
    eligibleSubtotal,
    eligibleProductIds: eligible.map((item) => String(item.product?._id || item.product)),
  };
};

// POST /api/coupons/validate — signed-in user's current cart
export const validateCoupon = async (req, res) => {
  const code = codeOf(req.body?.code || req.body?.couponCode);
  if (!code) throw new ApiError(400, "Enter a coupon code.");
  const coupon = await Coupon.findOne({ code });
  if (coupon && Number(coupon.perUserLimit || 0) > 0) {
    const priorUses = await Order.countDocuments({
      user: req.user._id,
      "coupon.code": code,
      status: { $ne: "CANCELLED" },
    });
    if (priorUses >= Number(coupon.perUserLimit)) {
      throw new ApiError(400, "You have already used this coupon the maximum number of times.");
    }
  }
  const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
  if (!cart || !cart.items?.length) throw new ApiError(400, "Your cart is empty.");

  const items = cart.items.map((entry) => {
    const product = entry.product;
    if (!product) throw new ApiError(400, "A product in your cart is unavailable.");
    const price = Number(product.discountPrice) > 0 ? Number(product.discountPrice) : Number(product.price);
    return { product, subtotal: round2(price * Number(entry.quantity)) };
  });
  const subtotal = round2(items.reduce((sum, item) => sum + item.subtotal, 0));
  const result = calculateDiscount({ coupon, subtotal, items });
  return res.status(200).json(new ApiResponse(200, "Coupon applied successfully", {
    code: coupon.code,
    title: coupon.title,
    description: coupon.description,
    category: coupon.category,
    discountType: coupon.discountType,
    value: coupon.value,
    subtotal,
    eligibleSubtotal: result.eligibleSubtotal,
    discountAmount: result.discountAmount,
    appliesTo: coupon.appliesTo,
    applicableProductIds: (coupon.applicableProducts || []).map((id) => String(id)),
    eligibleProductIds: result.eligibleProductIds,
    estimatedTotal: round2(Math.max(0, subtotal - result.discountAmount)),
  }));
};

export const getAvailableCoupons = async (req, res) => {
  const now = new Date();
  const coupons = await Coupon.find({
    isActive: true,
    $and: [
      { $or: [{ startDate: null }, { startDate: { $lte: now } }] },
      { $or: [{ endDate: null }, { endDate: { $gte: now } }] },
      { $or: [{ usageLimit: 0 }, { $expr: { $lt: ["$usageCount", "$usageLimit"] } }] },
    ],
  }).select("code title description category discountType value maxDiscount minOrderAmount startDate endDate appliesTo applicableProducts").sort({ createdAt: -1 });
  return res.status(200).json(new ApiResponse(200, "Available coupons fetched", coupons));
};

export const getCoupons = async (req, res) => {
  const coupons = await Coupon.find().sort({ createdAt: -1 });
  return res.status(200).json(new ApiResponse(200, "Coupons fetched successfully", coupons));
};

export const createCoupon = async (req, res) => {
  const payload = { ...req.body, code: codeOf(req.body?.code) };
  if (!payload.appliesTo) payload.appliesTo = payload.applicableProducts?.length ? "SELECTED_PRODUCTS" : "ALL_PRODUCTS";
  if (payload.appliesTo === "ALL_PRODUCTS") payload.applicableProducts = [];
  if (payload.appliesTo === "SELECTED_PRODUCTS" && !payload.applicableProducts?.length) {
    throw new ApiError(400, "Select at least one product for a product-specific coupon.");
  }
  if (!payload.code) throw new ApiError(400, "Coupon code is required.");
  const exists = await Coupon.exists({ code: payload.code });
  if (exists) throw new ApiError(409, "A coupon with this code already exists.");
  const coupon = await Coupon.create(payload);
  return res.status(201).json(new ApiResponse(201, "Coupon created successfully", coupon));
};

export const updateCoupon = async (req, res) => {
  const updates = { ...req.body };
  if (updates.code !== undefined) updates.code = codeOf(updates.code);
  if (updates.appliesTo === "ALL_PRODUCTS") updates.applicableProducts = [];
  if (updates.appliesTo === "SELECTED_PRODUCTS" && !updates.applicableProducts?.length) {
    throw new ApiError(400, "Select at least one product for a product-specific coupon.");
  }
  const coupon = await Coupon.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
  if (!coupon) throw new ApiError(404, "Coupon not found.");
  return res.status(200).json(new ApiResponse(200, "Coupon updated successfully", coupon));
};

export const deleteCoupon = async (req, res) => {
  const coupon = await Coupon.findByIdAndDelete(req.params.id);
  if (!coupon) throw new ApiError(404, "Coupon not found.");
  return res.status(200).json(new ApiResponse(200, "Coupon deleted successfully", null));
};
