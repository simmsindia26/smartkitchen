import mongoose from "mongoose";
import slugify from "slugify";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },

    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    festival: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Festival",
      default: null,
    },

    description: {
      type: String,
      default: "",
    },

    images: [
      {
        url: {
          type: String,
          required: true,
        },
        public_id: {
          type: String,
          required: true,
        },
      },
    ],

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    discountPrice: {
      type: Number,
      default: 0,
    },
status: {
  type: String,
  enum: ["ACTIVE", "DRAFT", "OUT_OF_STOCK"],
  default: "ACTIVE",
},
    stock: {
      type: Number,
      default: 0,
    },
    
    shortDescription: {
    type:String,
    maxlength:180
},

    sku: {
      type: String,
      unique: true,
      uppercase: true,
      trim: true,
    },

    featured: {
      type: Boolean,
      default: false,
    },
    rating: {
  type: Number,
  default: 0,
},

numReviews: {
  type: Number,
  default: 0,
},

  },
  {
    timestamps: true,
  }
);

productSchema.pre("save", function () {
  if (this.isModified("name")) {
    this.slug = slugify(this.name, {
      lower: true,
      strict: true,
      trim: true,
    });
  }

});

export default mongoose.model("Product", productSchema);