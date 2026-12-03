import mongoose from "mongoose";
import slugify from "slugify";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Product name is required"], trim: true },
    slug: { type: String, unique: true, lowercase: true },
    productType: { type: String, enum: ["PHYSICAL", "DIGITAL"], default: "PHYSICAL", required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
    categories: {
      type: [{ type: mongoose.Schema.Types.ObjectId, ref: "Category" }],
      default: [],
      validate: {
        validator: function (value) { return (Array.isArray(value) && value.length > 0) || Boolean(this.category); },
        message: "Select at least one category for the product",
      },
    },
    festival: { type: mongoose.Schema.Types.ObjectId, ref: "Festival", default: null },
    brand: { type: mongoose.Schema.Types.ObjectId, ref: "Brand", default: null },
    shortDescription: { type: String, maxlength: 180, default: "" },
    description: { type: String, default: "" },
    youtubeVideoUrl: { type: String, default: "", trim: true },
    images: [{ url: { type: String, required: true }, public_id: { type: String, required: true } }],
    digitalProduct: {
      fileType: { type: String, enum: ["PDF", "VIDEO", "AUDIO", "EBOOK", "ZIP", "DOCUMENT", "OTHER"], default: "OTHER" },
      fileUrl: { type: String, default: "" }, public_id: { type: String, default: "" }, fileName: { type: String, default: "" },
      fileSize: { type: Number, default: 0 }, duration: { type: Number, default: 0 },
    },
    price: { type: Number, required: true, min: 0 },
    discountPrice: { type: Number, default: 0, min: 0 },
    stock: { type: Number, default: 0, min: 0 },
    weight: { type: Number, default: 0, min: 0 },
    height: { type: Number, default: 0, min: 0 },
    length: { type: Number, default: 0, min: 0 },
    breadth: { type: Number, default: 0, min: 0 },
    sku: { type: String, unique: true, sparse: true, uppercase: true, trim: true },
    featured: { type: Boolean, default: false },
    paymentOption: { type: String, enum: ["PREPAID", "COD", "ADVANCE_25_COD"], default: "PREPAID" },
    status: { type: String, enum: ["ACTIVE", "DRAFT", "OUT_OF_STOCK"], default: "ACTIVE" },
    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
  },
  { timestamps: true }
);

productSchema.pre("save", function () {
  if (this.isModified("name")) {
    this.slug = slugify(this.name, { lower: true, strict: true, trim: true });
  }
  if (Array.isArray(this.categories) && this.categories.length > 0) {
    this.categories = [...new Set(this.categories.map((id) => String(id)))];
    this.category = this.categories[0];
  } else if (this.category) {
    this.categories = [this.category];
  }
});

export default mongoose.model("Product", productSchema);
