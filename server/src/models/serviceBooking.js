
import mongoose from "mongoose";

const serviceBookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    bookingCode: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },

    service: {
      type: String,
      required: true,
      trim: true,
    },

    customerName: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      default: "",
      trim: true,
      lowercase: true,
    },

    address: {
      type: String,
      required: true,
      trim: true,
    },

    preferredDate: {
      type: Date,
      required: true,
    },

    preferredTime: {
      type: String,
      required: true,
      trim: true,
    },

    note: {
      type: String,
      default: "",
      trim: true,
    },

    amount: {
      type: Number,
      default: 0,
      min: 0,
    },

    status: {
      type: String,
      enum: [
        "PENDING",
        "CONFIRMED",
        "IN_PROGRESS",
        "COMPLETED",
        "CANCELLED",
      ],
      default: "PENDING",
      index: true,
    },

    payment: {
      method: {
        type: String,
        enum: ["MANUAL", "UPI"],
        default: "MANUAL",
      },

      status: {
        type: String,
        enum: [
          "PENDING",
          "SUBMITTED",
          "PAID",
          "REJECTED",
        ],
        default: "PENDING",
        index: true,
      },

      paymentCode: {
        type: String,
        required: true,
        unique: true,
        index: true,
        trim: true,
      },

      transactionId: {
        type: String,
        default: "",
        trim: true,
      },

      submittedAt: {
        type: Date,
        default: null,
      },

      confirmedAt: {
        type: Date,
        default: null,
      },

      confirmedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null,
      },

      note: {
        type: String,
        default: "",
        trim: true,
      },
    },

    adminNote: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const ServiceBooking = mongoose.model(
  "ServiceBooking",
  serviceBookingSchema
);

export default ServiceBooking;