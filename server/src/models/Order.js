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

    discountAmount: {
      type: Number,
      default: 0,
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
      enum: ["PREPAID", "COD", "ADVANCE_25_COD"],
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
          return items && items.length > 0;
        },

        message: "Order must contain at least one item",
      },
    },

    /* ====================================================================== */
    /* SHIPPING ADDRESS                                                       */
    /* ====================================================================== */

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
      enum: ["COD", "MANUAL", "WHATSAPP", "UPI"],
      default: "COD",
    },

    /* ====================================================================== */
    /* PAYMENT DETAILS                                                        */
    /* ====================================================================== */

    payment: {
      /* PAYMENT STATUS */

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

      /* ONLINE PAYMENT AMOUNT */

      amount: {
        type: Number,
        default: 0,
        min: 0,
      },

      /* TOTAL ORDER AMOUNT */

      totalAmount: {
        type: Number,
        default: 0,
        min: 0,
      },

      /* ONLINE ADVANCE REQUIRED */

      advanceRequired: {
        type: Number,
        default: 0,
        min: 0,
      },

      /* AMOUNT ALREADY PAID */

      paidAmount: {
        type: Number,
        default: 0,
        min: 0,
      },

      /* REMAINING AMOUNT */

      dueAmount: {
        type: Number,
        default: 0,
        min: 0,
      },

      /* UNIQUE PAYMENT CODE */

      paymentCode: {
        type: String,
        unique: true,
        sparse: true,
        index: true,
        trim: true,
      },

      /* UTR / TRANSACTION ID */

      utr: {
        type: String,
        default: "",
        trim: true,
        index: true,
      },

      /* PAYMENT SUBMITTED DATE */

      submittedAt: {
        type: Date,
        default: null,
      },

      /* PAYMENT PAID DATE */

      paidAt: {
        type: Date,
        default: null,
      },

      /* VERIFIED BY */

      verifiedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null,
      },

      /* VERIFIED DATE */

      verifiedAt: {
        type: Date,
        default: null,
      },

      /* PAYMENT NOTE */

      note: {
        type: String,
        default: "",
        trim: true,
      },
    },

    /* ====================================================================== */
    /* DELHIVERY SHIPMENT                                                     */
    /* ====================================================================== */

    delhivery: {
      /* PICKUP LOCATION */

      pickupLocation: {
        type: String,
        default: "",
      },

      /* AWB / WAYBILL NUMBER */

      waybill: {
        type: String,
        default: "",
        index: true,
      },

      /* SHIPMENT ID */

      shipmentId: {
        type: String,
        default: "",
      },

      /* CURRENT DELHIVERY STATUS */

      status: {
        type: String,
        default: "",
      },

      /* STATUS TYPE */

      statusType: {
        type: String,
        default: "",
      },

      /* SHIPMENT TIMESTAMPS */

      manifestedAt: {
        type: Date,
        default: null,
      },

      lastTrackedAt: {
        type: Date,
        default: null,
      },

      cancelledAt: {
        type: Date,
        default: null,
      },

      deliveredAt: {
        type: Date,
        default: null,
      },

      /* SHIPMENT DIMENSIONS */

      weight: {
        type: Number,
        default: 0,
      },

      length: {
        type: Number,
        default: 0,
      },

      breadth: {
        type: Number,
        default: 0,
      },

      height: {
        type: Number,
        default: 0,
      },

      /* TRACKING HISTORY / SCANS */

      trackingHistory: {
        type: [mongoose.Schema.Types.Mixed],
        default: [],
      },

      /* LAST RAW TRACKING RESPONSE */

      lastTrackingResponse: {
        type: mongoose.Schema.Types.Mixed,
        default: null,
      },

      /* RAW MANIFEST RESPONSE */

      manifestResponse: {
        type: mongoose.Schema.Types.Mixed,
        default: null,
      },

      /* RAW CANCELLATION RESPONSE */

      cancellationResponse: {
        type: mongoose.Schema.Types.Mixed,
        default: null,
      },

      /* DELHIVERY API LOGS */

      apiLogs: {
        type: [mongoose.Schema.Types.Mixed],
        default: [],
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

    discountAmount: {
      type: Number,
      default: 0,
      min: 0,
    },

    coupon: {
      coupon: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Coupon",
        default: null,
      },

      code: {
        type: String,
        default: "",
        trim: true,
        uppercase: true,
      },

      title: {
        type: String,
        default: "",
      },

      category: {
        type: String,
        enum: ["DISCOUNT", "OFFER", ""],
        default: "",
      },

      discountType: {
        type: String,
        enum: ["PERCENTAGE", "FIXED", ""],
        default: "",
      },

      value: {
        type: Number,
        default: 0,
        min: 0,
      },

      discountAmount: {
        type: Number,
        default: 0,
        min: 0,
      },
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

export default mongoose.model("Order", orderSchema);