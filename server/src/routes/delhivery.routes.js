import express from "express";

import {
  testConnection,
  warehouses,
  serviceability,
  rates,
  createManifest,
  tracking,
  trackingByOrder,
  label,
  pickup,
} from "../controllers/delhivery.controller.js";

const router = express.Router();

/* TEST */
router.get("/test", testConnection);

/* WAREHOUSES */
router.get("/warehouses", warehouses);

/* SERVICEABILITY */
router.post("/serviceability", serviceability);

/* RATES */
router.post("/rates", rates);

/* MANIFEST */
router.post("/manifest", createManifest);

/* TRACKING */
router.get("/track/:waybill", tracking);

/* TRACKING BY ORDER */
router.get("/shipment/:orderId", trackingByOrder);

/* LABEL */
router.get("/label/:waybill", label);

/* PICKUP REQUEST */
router.post("/pickup", pickup);

export default router;