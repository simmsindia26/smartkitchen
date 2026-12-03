import mongoose from "mongoose";

const couponSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true, trim: true, uppercase: true, index: true },
  title: { type: String, required: true, trim: true },
  description: { type: String, default: "", trim: true },
  category: { type: String, enum: ["DISCOUNT", "OFFER"], default: "DISCOUNT", index: true },
  discountType: { type: String, enum: ["PERCENTAGE", "FIXED"], required: true },
  value: { type: Number, required: true, min: 0 },
  maxDiscount: { type: Number, default: 0, min: 0 },
  minOrderAmount: { type: Number, default: 0, min: 0 },
  startDate: { type: Date, default: null },
  endDate: { type: Date, default: null },
  usageLimit: { type: Number, default: 0, min: 0 }, // 0 = unlimited
  usageCount: { type: Number, default: 0, min: 0 },
  perUserLimit: { type: Number, default: 1, min: 1 },
  appliesTo: { type: String, enum: ["ALL_PRODUCTS", "SELECTED_PRODUCTS"], default: "ALL_PRODUCTS", index: true },
  applicableProducts: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }], // IDs required for SELECTED_PRODUCTS
  isActive: { type: Boolean, default: true, index: true },
}, { timestamps: true });

couponSchema.pre("validate", function() {
  this.code = String(this.code || "").trim().toUpperCase();
  if (this.discountType === "PERCENTAGE" && this.value > 100) {
    this.invalidate("value", "Percentage discount cannot exceed 100.");
  }
  if (this.startDate && this.endDate && this.endDate < this.startDate) {
    this.invalidate("endDate", "End date must be after start date.");
  }
  if (this.appliesTo === "SELECTED_PRODUCTS" && (!this.applicableProducts || this.applicableProducts.length === 0)) {
    this.invalidate("applicableProducts", "Select at least one product for a product-specific coupon.");
  }
  if (this.appliesTo === "ALL_PRODUCTS") {
    this.applicableProducts = [];
  }
});

export default mongoose.model("Coupon", couponSchema);
