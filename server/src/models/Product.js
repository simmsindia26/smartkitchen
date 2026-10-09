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

    /* ---------------------------------------------------------------------- */
    /* PRODUCT TYPE                                                           */
    /* ---------------------------------------------------------------------- */

    productType: {
      type: String,
      enum: ["PHYSICAL", "DIGITAL"],
      default: "PHYSICAL",
      required: true,
    },

    /* ---------------------------------------------------------------------- */
    /* CATEGORY / FESTIVAL                                                   */
    /* ---------------------------------------------------------------------- */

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

    /* ---------------------------------------------------------------------- */
    /* CONTENT                                                                */
    /* ---------------------------------------------------------------------- */

    shortDescription: {
      type: String,
      maxlength: 180,
      default: "",
    },

    description: {
      type: String,
      default: "",
    },

    /* ---------------------------------------------------------------------- */
    /* PRODUCT IMAGES                                                         */
    /* ---------------------------------------------------------------------- */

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

    /* ---------------------------------------------------------------------- */
    /* DIGITAL PRODUCT                                                        */
    /* ---------------------------------------------------------------------- */

    digitalProduct: {
      fileType: {
        type: String,
        enum: [
          "PDF",
          "VIDEO",
          "AUDIO",
          "EBOOK",
          "ZIP",
          "DOCUMENT",
          "OTHER",
        ],
        default: "OTHER",
      },

      fileUrl: {
        type: String,
        default: "",
      },

      public_id: {
        type: String,
        default: "",
      },

      fileName: {
        type: String,
        default: "",
      },

      fileSize: {
        type: Number,
        default: 0,
      },

      duration: {
        type: Number,
        default: 0,
      },
    },

    /* ---------------------------------------------------------------------- */
    /* PRICE                                                                  */
    /* ---------------------------------------------------------------------- */

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    discountPrice: {
      type: Number,
      default: 0,
      min: 0,
    },

    /* ---------------------------------------------------------------------- */
    /* PHYSICAL PRODUCT                                                       */
    /* ---------------------------------------------------------------------- */

    stock: {
      type: Number,
      default: 0,
      min: 0,
    },

    /* ---------------------------------------------------------------------- */
    /* PRODUCT INFO                                                           */
    /* ---------------------------------------------------------------------- */

    sku: {
      type: String,
      unique: true,
      sparse: true,
      uppercase: true,
      trim: true,
    },

    featured: {
      type: Boolean,
      default: false,
    },
    paymentOption: {
  type: String,
  enum: [
    "PREPAID",
    "COD",
    "ADVANCE_25_COD",
  ],
  default: "PREPAID",
},

    status: {
      type: String,
      enum: ["ACTIVE", "DRAFT", "OUT_OF_STOCK"],
      default: "ACTIVE",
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

/* -------------------------------------------------------------------------- */
/* SLUG                                                                      */
/* -------------------------------------------------------------------------- */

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