import Order from "../models/Order.js";

import {
  testDelhivery,
  getDelhiveryWarehouses,
  checkServiceability as serviceCheck,
  getShippingRates,
  createShipmentManifest,
  trackShipment,
  getShipmentLabel,
  createPickupRequest,
} from "../services/delhivery.service.js";

/* -------------------------------------------------------------------------- */
/* TEST CONNECTION                                                            */
/* -------------------------------------------------------------------------- */

export const testConnection = async (req, res) => {
  try {
    const result = await testDelhivery();

    return res.status(200).json(result);
  } catch (error) {
    return res.status(error.status || 500).json({
      success: false,
      message: error.message,
      data: error.data,
    });
  }
};

/* -------------------------------------------------------------------------- */
/* WAREHOUSES                                                                */
/* -------------------------------------------------------------------------- */

export const warehouses = async (req, res) => {
  try {
    const result = await getDelhiveryWarehouses();

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    return res.status(error.status || 500).json({
      success: false,
      message: error.message,
      data: error.data,
    });
  }
};

/* -------------------------------------------------------------------------- */
/* SERVICEABILITY                                                             */
/* -------------------------------------------------------------------------- */

export const serviceability = async (req, res) => {
  try {
    const pincode =
      req.body?.pincode ||
      req.body?.destination?.pincode ||
      req.body?.shippingAddress?.pincode;

    if (!pincode) {
      return res.status(400).json({
        success: false,
        message: "Destination PIN code is required.",
      });
    }

    const result = await serviceCheck(pincode);

    return res.status(200).json({
      success: true,
      pincode,
      data: result,
    });
  } catch (error) {
    return res.status(error.status || 500).json({
      success: false,
      message: error.message,
      data: error.data,
    });
  }
};

/* -------------------------------------------------------------------------- */
/* SHIPPING RATES                                                             */
/* -------------------------------------------------------------------------- */

export const rates = async (req, res) => {
  try {
    const {
      md = "E",
      cgm,
      o_pin,
      d_pin,
      ss = "Delivered",
      pt = "Prepaid",
    } = req.body;

    if (!cgm || !o_pin || !d_pin) {
      return res.status(400).json({
        success: false,
        message:
          "Weight in grams, pickup PIN and destination PIN are required.",
      });
    }

    const result = await getShippingRates({
      md,
      cgm: Number(cgm),
      o_pin: String(o_pin),
      d_pin: String(d_pin),
      ss,
      pt,
    });

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    return res.status(error.status || 500).json({
      success: false,
      message: error.message,
      data: error.data,
    });
  }
};

/* -------------------------------------------------------------------------- */
/* CREATE MANIFEST                                                            */
/* -------------------------------------------------------------------------- */

export const createManifest = async (req, res) => {
  try {
    const {
      orderId,
      pickupLocation,
      package: packageDetails = {},
    } = req.body;

    if (!orderId) {
      return res.status(400).json({
        success: false,
        message: "Order ID is required.",
      });
    }

    if (!pickupLocation) {
      return res.status(400).json({
        success: false,
        message: "Pickup location is required.",
      });
    }

    /* LOAD ORDER */

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    /* DUPLICATE SHIPMENT CHECK */

    if (order.delhivery?.waybill) {
      return res.status(409).json({
        success: false,
        message: "Shipment already exists.",
        waybill: order.delhivery.waybill,
      });
    }

    /* ADDRESS VALIDATION */

    const address = order.shippingAddress || {};

    const requiredAddressFields = [
      address.name,
      address.phone,
      address.address,
      address.city,
      address.state,
      address.pincode,
    ];

    if (
      requiredAddressFields.some(
        (value) => !String(value || "").trim()
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Customer shipping address is incomplete.",
      });
    }

    /* PAYMENT */

    const paymentMethod = String(
      order.paymentMethod || ""
    )
      .trim()
      .toUpperCase();

    const isCOD = paymentMethod.includes("COD");

    const totalAmount = Number(
      order.payment?.totalAmount ??
        order.total ??
        0
    );

    const dueAmount =
      order.payment?.dueAmount != null
        ? Number(order.payment.dueAmount)
        : Math.max(
            0,
            totalAmount -
              Number(order.payment?.paidAmount || 0)
          );

    const codAmount = isCOD
      ? Math.max(0, dueAmount)
      : 0;

    if (
      !Number.isFinite(totalAmount) ||
      totalAmount <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid order amount.",
      });
    }

    if (isCOD && codAmount <= 0) {
      return res.status(400).json({
        success: false,
        message:
          "COD order has no outstanding balance. Verify the payment details.",
      });
    }

    const paymentMode =
      codAmount > 0 ? "COD" : "Prepaid";

    /* PACKAGE VALIDATION */

    const weight = Number(packageDetails.weight);
    const length = Number(packageDetails.length);
    const breadth = Number(packageDetails.breadth);
    const height = Number(packageDetails.height);

    if (
      !Number.isFinite(weight) ||
      weight <= 0 ||
      !Number.isFinite(length) ||
      length <= 0 ||
      !Number.isFinite(breadth) ||
      breadth <= 0 ||
      !Number.isFinite(height) ||
      height <= 0
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Valid package weight and dimensions are required.",
      });
    }

    /* ITEMS */

    const items = (order.items || []).map((item) => ({
      name:
        item.name ||
        item.productName ||
        item.product?.name ||
        "Product",
      quantity: Number(item.quantity || 1),
    }));

    const productDescription = items
      .map((item) => item.name)
      .filter(Boolean)
      .join(", ");

    const quantity = items.reduce(
      (sum, item) => sum + item.quantity,
      0
    );

    /* DELHIVERY PAYLOAD */

    const payload = {
      shipments: [
        {
          name: address.name,

          add: [
            address.address,
            address.landmark,
          ]
            .filter(Boolean)
            .join(", "),

          city: address.city,
          state: address.state,
          pin: String(address.pincode),
          country: "India",
          phone: String(address.phone),

          order: String(order._id),

          payment_mode: paymentMode,
          total_amount: totalAmount,
          cod_amount: codAmount,

          products_desc:
            productDescription || "Order",

          quantity,

          weight,

          shipment_length: length,
          shipment_width: breadth,
          shipment_height: height,

          seller_name: "Smart Kitchen World",

          pickup_location: {
            name: String(pickupLocation).trim(),
          },
        },
      ],

      pickup_location: {
        name: String(pickupLocation).trim(),
      },
    };

    /* API REQUEST */

    const result = await createShipmentManifest(payload);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: result.message,
        data: result.data,
      });
    }

    const waybill = result.waybill;

    if (!waybill) {
      return res.status(502).json({
        success: false,
        message:
          "Delhivery did not return a valid waybill.",
        data: result.data,
      });
    }

    /* SAVE MANIFEST DETAILS */

    const now = new Date();

    order.delhivery = {
      ...(order.delhivery?.toObject?.() ||
        order.delhivery ||
        {}),

      pickupLocation: String(pickupLocation).trim(),

      waybill: String(waybill),

      shipmentId:
        result.data?.upload_wbn ||
        String(waybill),

      status: "Manifested",
      statusType: "",

      manifestedAt: now,

      weight,
      length,
      breadth,
      height,

      manifestResponse: result.data ?? result,

      apiLogs: [
        ...(order.delhivery?.apiLogs || []),

        {
          type: "MANIFEST",
          timestamp: now,
          waybill: String(waybill),
          response: result.data ?? result,
        },
      ],
    };

    order.status = "SHIPPED";

    await order.save();

    /* RESPONSE */

    return res.status(200).json({
      success: true,
      message: "Shipment created successfully.",
      waybill,

      payment: {
        paymentMode,
        totalAmount,
        codAmount,
      },

      data: result.data,
    });
  } catch (error) {
    console.error(
      "MANIFEST CONTROLLER ERROR:",
      error.data || error.message
    );

    return res.status(error.status || 500).json({
      success: false,
      message:
        error.message || "Shipment creation failed.",
      data: error.data,
    });
  }
};

/* -------------------------------------------------------------------------- */
/* TRACKING STATUS INTERPRETATION                                             */
/* -------------------------------------------------------------------------- */

const getShipmentTrackingInfo = (result) => {
  const shipment =
    result?.ShipmentData?.[0]?.Shipment ||
    result?.ShipmentData?.[0]?.shipment ||
    result?.ShipmentData?.[0] ||
    result?.shipment ||
    result;

  const statusObj =
    shipment?.Status || shipment?.status || {};

  const rawStatus =
    statusObj?.Status ||
    statusObj?.status ||
    shipment?.status ||
    shipment?.status_type ||
    "";

  const statusType = String(
    statusObj?.StatusType ||
      statusObj?.status_type ||
      shipment?.StatusType ||
      shipment?.statusType ||
      ""
  )
    .trim()
    .toUpperCase();

  /* SCANS */

  let rawScans =
    shipment?.Scans ??
    shipment?.scans ??
    shipment?.ScanHistory ??
    shipment?.scan_history ??
    [];

  if (rawScans?.Scan) {
    rawScans = rawScans.Scan;
  }

  if (!Array.isArray(rawScans)) {
    rawScans = rawScans
      ? [rawScans]
      : [];
  }

  /* NORMALIZE SCANS */

  const scans = rawScans.map((scan) => {
    return (
      scan?.ScanDetail ||
      scan?.scan_detail ||
      scan
    );
  });

  /* SCAN TEXT */

  const scanTexts = scans.map((scan) =>
    [
      scan?.Scan,
      scan?.scan,
      scan?.ScanType,
      scan?.scan_type,
      scan?.Status,
      scan?.status,
      scan?.Instructions,
      scan?.instructions,
      scan?.Remarks,
      scan?.remarks,
      scan?.ScanRemarks,
      scan?.scan_remarks,
      scan?.StatusDescription,
      scan?.status_description,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase()
  );

  /* CANCELLATION DETECTION */

  const cancellationScanFound = scanTexts.some(
    (text) => text.includes("cancel")
  );

  let interpretedStatus =
    rawStatus || "Unknown";

  if (statusType === "CN") {
    interpretedStatus =
      "Shipment Cancelled";
  } else if (statusType === "RT") {
    interpretedStatus =
      "Returning to Origin";
  } else if (
    statusType === "UD" &&
    cancellationScanFound
  ) {
    interpretedStatus =
      "Shipment Cancelled";
  } else if (cancellationScanFound) {
    interpretedStatus =
      "Shipment Cancelled";
  }

  /* DEBUG */

  console.log(
    "DELHIVERY TRACKING DEBUG:",
    {
      rawStatus,
      statusType,
      cancellationScanFound,
      interpretedStatus,
      scanTexts,
    }
  );

  return {
    shipment,
    rawStatus,
    statusType,
    interpretedStatus,
    cancellationScanFound,
    scans,
    scanTexts,
  };
};

/* -------------------------------------------------------------------------- */
/* TRACK WAYBILL                                                              */
/* -------------------------------------------------------------------------- */

export const tracking = async (req, res) => {
  try {
    const { waybill } = req.params;
    const { ref_ids = "" } = req.query;

    if (!waybill) {
      return res.status(400).json({
        success: false,
        message: "Waybill is required.",
      });
    }

    const result = await trackShipment(
      waybill,
      ref_ids
    );

    const trackingInfo =
      getShipmentTrackingInfo(result);

    return res.status(200).json({
      success: true,
      waybill,
      ref_ids,

      shipmentStatus:
        trackingInfo.interpretedStatus,

      statusType:
        trackingInfo.statusType,

      data: result,
    });
  } catch (error) {
    return res.status(error.status || 500).json({
      success: false,
      message: error.message,
      data: error.data,
    });
  }
};

/* -------------------------------------------------------------------------- */
/* TRACK ORDER + SAVE SHIPMENT DATA                                           */
/* -------------------------------------------------------------------------- */

export const trackingByOrder = async (
  req,
  res
) => {
  try {
    const { orderId } = req.params;

    /* LOAD ORDER */

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    /* WAYBILL */

    const waybill =
      order.delhivery?.waybill;

    if (!waybill) {
      return res.status(404).json({
        success: false,
        message: "Shipment waybill not found.",
      });
    }

    const refIds = String(order._id);

    /* FETCH TRACKING */

    const result = await trackShipment(
      waybill,
      refIds
    );

    /* INTERPRET */

    const trackingInfo =
      getShipmentTrackingInfo(result);

    /* PERSIST TRACKING DATA */

    const now = new Date();

    const previousHistory =
      order.delhivery.trackingHistory || [];

    const newScans =
      trackingInfo.scans || [];

    order.delhivery.status =
      trackingInfo.interpretedStatus ||
      order.delhivery.status;

    order.delhivery.statusType =
      trackingInfo.statusType ||
      order.delhivery.statusType ||
      "";

    order.delhivery.lastTrackedAt = now;

    /* RAW RESPONSE */

    order.delhivery.lastTrackingResponse =
      result;

    /* SCAN HISTORY */

    order.delhivery.trackingHistory = [
      ...previousHistory,
      ...newScans,
    ];

    /* CANCELLATION TIMESTAMP */

    if (
      trackingInfo.statusType === "CN" ||
      trackingInfo.cancellationScanFound
    ) {
      order.delhivery.cancelledAt =
        order.delhivery.cancelledAt ||
        now;
    }

    /* DELIVERY TIMESTAMP */

    if (
      String(
        trackingInfo.interpretedStatus || ""
      )
        .toLowerCase()
        .includes("delivered")
    ) {
      order.delhivery.deliveredAt =
        order.delhivery.deliveredAt ||
        now;
    }

    /* API LOG */

    order.delhivery.apiLogs = [
      ...(order.delhivery.apiLogs || []),

      {
        type: "TRACKING",
        timestamp: now,
        waybill,
        response: result,
      },
    ];

    /* SAVE */

    await order.save();

    /* RESPONSE */

    return res.status(200).json({
      success: true,
      orderId: String(order._id),
      waybill,

      shipmentStatus:
        trackingInfo.interpretedStatus,

      statusType:
        trackingInfo.statusType,

      cancellationScanFound:
        trackingInfo.cancellationScanFound,

      data: result,
    });
  } catch (error) {
    console.error(
      "DELHIVERY TRACKING SYNC ERROR:",
      error
    );

    return res.status(error.status || 500).json({
      success: false,
      message: error.message,
      data: error.data,
    });
  }
};

/* -------------------------------------------------------------------------- */
/* LABEL                                                                      */
/* -------------------------------------------------------------------------- */

export const label = async (req, res) => {
  try {
    const { waybill } = req.params;

    if (!waybill) {
      return res.status(400).json({
        success: false,
        message: "Waybill is required.",
      });
    }

    const pdfBuffer =
      await getShipmentLabel(waybill);

    res.setHeader(
      "Content-Type",
      "application/pdf"
    );

    res.setHeader(
      "Content-Disposition",
      `inline; filename="delhivery-label-${waybill}.pdf"`
    );

    return res.send(
      Buffer.from(pdfBuffer)
    );
  } catch (error) {
    return res.status(error.status || 500).json({
      success: false,
      message: error.message,
      data: error.data,
    });
  }
};

/* -------------------------------------------------------------------------- */
/* PICKUP REQUEST                                                             */
/* -------------------------------------------------------------------------- */

export const pickup = async (req, res) => {
  try {
    const result =
      await createPickupRequest(req.body);

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    return res.status(error.status || 500).json({
      success: false,
      message: error.message,
      data: error.data,
    });
  }
};