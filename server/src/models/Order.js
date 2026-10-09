import mongoose from "mongoose";

/* -------------------------------------------------------------------------- */
/* ORDER ITEM SCHEMA                                                          */
/* -------------------------------------------------------------------------- */

const orderItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      default: "",
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    quantity: {
      type: Number,
      required: true,
      min: 1,
    },

    subtotal: {
      type: Number,
      required: true,
      min: 0,
    },

    /* ---------------------------------------------------------------------- */
    /* PRODUCT PAYMENT OPTION                                                 */
    /* ---------------------------------------------------------------------- */

    /*
     * PREPAID
     *   100% paid online
     *
     * COD
     *   100% paid on delivery
     *
     * ADVANCE_25_COD
     *   25% paid online
     *   75% paid on delivery
     */

    paymentOption: {
      type: String,
      enum: [
        "PREPAID",
        "COD",
        "ADVANCE_25_COD",
      ],
      required: true,
      default: "PREPAID",
    },
  },
  {
    _id: false,
  }
);

/* -------------------------------------------------------------------------- */
/* ORDER SCHEMA                                                               */
/* -------------------------------------------------------------------------- */

const orderSchema = new mongoose.Schema(
  {
    /* ====================================================================== */
    /* USER                                                                   */
    /* ====================================================================== */

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    /* ====================================================================== */
    /* ORDER ITEMS                                                             */
    /* ====================================================================== */

    items: {
      type: [orderItemSchema],
      required: true,

      validate: {
        validator: function (items) {
          return (
            items &&
            items.length > 0
          );
        },

        message:
          "Order must contain at least one item",
      },
    },

    /* ====================================================================== */
    /* SHIPPING ADDRESS                                                       */
    /* ====================================================================== */

    /*
     * Physical order:
     *   shippingAddress = address object
     *
     * Digital-only order:
     *   shippingAddress = null / empty object
     */

    shippingAddress: {
      name: {
        type: String,
        default: "",
      },

      phone: {
        type: String,
        default: "",
      },

      email: {
        type: String,
        default: "",
      },

      address: {
        type: String,
        default: "",
      },

      landmark: {
        type: String,
        default: "",
      },

      city: {
        type: String,
        default: "",
      },

      state: {
        type: String,
        default: "",
      },

      pincode: {
        type: String,
        default: "",
      },
    },

    /* ====================================================================== */
    /* PAYMENT METHOD                                                         */
    /* ====================================================================== */

    paymentMethod: {
      type: String,

      enum: [
        "COD",
        "MANUAL",
        "WHATSAPP",
        "UPI",
      ],

      default: "COD",
    },

    /* ====================================================================== */
    /* PAYMENT DETAILS                                                        */
    /* ====================================================================== */

    payment: {
      /* -------------------------------------------------------------------- */
      /* PAYMENT STATUS                                                       */
      /* -------------------------------------------------------------------- */

      /*
       * PENDING
       *   Online payment has not been completed.
       *
       * PAYMENT_SUBMITTED
       *   Customer submitted UTR/reference.
       *
       * PARTIALLY_PAID
       *   Online advance has been paid,
       *   but COD amount remains.
       *
       * PAID
       *   Complete order amount has been paid.
       *
       * FAILED
       *   Payment could not be verified.
       *
       * REFUNDED
       *   Payment was refunded.
       */

      status: {
        type: String,

        enum: [
          "PENDING",
          "PAYMENT_SUBMITTED",
          "PARTIALLY_PAID",
          "PAID",
          "FAILED",
          "REFUNDED",
        ],

        default: "PENDING",
      },

      /* -------------------------------------------------------------------- */
      /* ONLINE PAYMENT AMOUNT                                                */
      /* -------------------------------------------------------------------- */

      /*
       * Amount that needs to be collected online.
       *
       * Example:
       *
       * PREPAID ₹2000
       * COD ₹4000
       * ADVANCE_25_COD ₹4000
       *
       * amount = ₹3000
       */

      amount: {
        type: Number,
        default: 0,
        min: 0,
      },

      /* -------------------------------------------------------------------- */
      /* TOTAL ORDER AMOUNT                                                   */
      /* -------------------------------------------------------------------- */

      /*
       * Complete order value including shipping.
       */

      totalAmount: {
        type: Number,
        default: 0,
        min: 0,
      },

      /* -------------------------------------------------------------------- */
      /* ONLINE ADVANCE REQUIRED                                              */
      /* -------------------------------------------------------------------- */

      /*
       * Amount required before processing the order.
       *
       * PREPAID:
       *   100%
       *
       * COD:
       *   0%
       *
       * ADVANCE_25_COD:
       *   25%
       */

      advanceRequired: {
        type: Number,
        default: 0,
        min: 0,
      },

      /* -------------------------------------------------------------------- */
      /* AMOUNT ALREADY PAID                                                  */
      /* -------------------------------------------------------------------- */

      paidAmount: {
        type: Number,
        default: 0,
        min: 0,
      },

      /* -------------------------------------------------------------------- */
      /* REMAINING AMOUNT                                                     */
      /* -------------------------------------------------------------------- */

      /*
       * Amount still payable.
       *
       * For COD:
       *   complete order total
       *
       * For 25% advance:
       *   remaining 75%
       *
       * After full payment:
       *   0
       */

      dueAmount: {
        type: Number,
        default: 0,
        min: 0,
      },

      /* -------------------------------------------------------------------- */
      /* UNIQUE PAYMENT CODE                                                  */
      /* -------------------------------------------------------------------- */

      /*
       * Example:
       * BW-8F4K2P9M
       */

      paymentCode: {
        type: String,
        unique: true,
        sparse: true,
        index: true,
        trim: true,
      },

      /* -------------------------------------------------------------------- */
      /* UTR / TRANSACTION ID                                                 */
      /* -------------------------------------------------------------------- */

      utr: {
        type: String,
        default: "",
        trim: true,
        index: true,
      },

      /* -------------------------------------------------------------------- */
      /* PAYMENT SUBMITTED DATE                                               */
      /* -------------------------------------------------------------------- */

      submittedAt: {
        type: Date,
        default: null,
      },

      /* -------------------------------------------------------------------- */
      /* PAYMENT PAID DATE                                                    */
      /* -------------------------------------------------------------------- */

      paidAt: {
        type: Date,
        default: null,
      },

      /* -------------------------------------------------------------------- */
      /* VERIFIED BY                                                          */
      /* -------------------------------------------------------------------- */

      verifiedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null,
      },

      /* -------------------------------------------------------------------- */
      /* VERIFIED DATE                                                        */
      /* -------------------------------------------------------------------- */

      verifiedAt: {
        type: Date,
        default: null,
      },

      /* -------------------------------------------------------------------- */
      /* PAYMENT NOTE                                                         */
      /* -------------------------------------------------------------------- */

      note: {
        type: String,
        default: "",
        trim: true,
      },
    },

    /* ====================================================================== */
    /* ORDER STATUS                                                           */
    /* ====================================================================== */

    status: {
      type: String,

      enum: [
        "PENDING",
        "CONFIRMED",
        "PROCESSING",
        "PACKED",
        "SHIPPED",
        "DELIVERED",
        "CANCELLED",
      ],

      default: "PENDING",
    },

    /* ====================================================================== */
    /* PRICING                                                                */
    /* ====================================================================== */

    subtotal: {
      type: Number,
      required: true,
      min: 0,
    },

    shippingCharge: {
      type: Number,
      default: 0,
      min: 0,
    },

    total: {
      type: Number,
      required: true,
      min: 0,
    },

    /* ====================================================================== */
    /* NOTE                                                                   */
    /* ====================================================================== */

    note: {
      type: String,
      default: "",
      trim: true,
    },
  },

  {
    timestamps: true,
  }
);

/* -------------------------------------------------------------------------- */
/* EXPORT                                                                     */
/* -------------------------------------------------------------------------- */

export default mongoose.model(
  "Order",
  orderSchema
);
