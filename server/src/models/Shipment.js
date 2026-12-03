
import mongoose from "mongoose";

const shipmentSchema = new mongoose.Schema(
  {
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
      index: true,
    },

    courier: {
      type: String,
      default: "Delhivery",
    },

    waybill: {
      type: String,
      default: "",
      index: true,
    },

    shipmentReference: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      default: "CREATED",
      index: true,
    },

    statusType: {
      type: String,
      default: "",
    },

    pickupLocation: {
      type: String,
      default: "",
    },

    paymentMode: {
      type: String,
      default: "",
    },

    codAmount: {
      type: Number,
      default: 0,
    },

    packageDetails: {
      weight: Number,
      length: Number,
      breadth: Number,
      height: Number,
    },

    trackingHistory: [
      {
        status: String,
        statusType: String,
        description: String,
        location: String,
        date: Date,
        rawEvent: mongoose.Schema.Types.Mixed,
      },
    ],

    lastTrackingResponse: mongoose.Schema.Types.Mixed,

    manifestResponse: mongoose.Schema.Types.Mixed,

    cancellationResponse: mongoose.Schema.Types.Mixed,

    labelResponse: mongoose.Schema.Types.Mixed,

    apiLogs: [
      {
        action: {
          type: String,
          required: true,
        },

        success: {
          type: Boolean,
          default: false,
        },

        request: mongoose.Schema.Types.Mixed,

        response: mongoose.Schema.Types.Mixed,

        error: String,

        timestamp: {
          type: Date,
          default: Date.now,
        },
      },
    ],

    lastTrackedAt: Date,

    cancelledAt: Date,

    deliveredAt: Date,
  },
  {
    timestamps: true,
  }
);

shipmentSchema.index({ order: 1, createdAt: -1 });

export default mongoose.model("Shipment", shipmentSchema);
