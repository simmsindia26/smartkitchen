import axios from "axios";
import { delhiveryConfig } from "../config/delhivery.js";

const client = axios.create({
  baseURL: delhiveryConfig.baseURL,
  timeout: 30000,
  headers: {
    Authorization: `Token ${delhiveryConfig.token}`,
  },
});

/* -------------------------------------------------------------------------- */
/* ERROR HANDLER                                                              */
/* -------------------------------------------------------------------------- */

const handleDelhiveryError = (error) => {
  console.error(
    "DELHIVERY API ERROR:",
    error.response?.data || error.message
  );

  const apiError = new Error(
    error.response?.data?.rmk ||
      error.response?.data?.message ||
      error.message ||
      "Delhivery API request failed"
  );

  apiError.status = error.response?.status || 500;
  apiError.data = error.response?.data;

  throw apiError;
};

/* -------------------------------------------------------------------------- */
/* CONNECTION TEST                                                            */
/* -------------------------------------------------------------------------- */

export const testDelhivery = async () => {
  try {
    return {
      success: true,
      environment: delhiveryConfig.environment,
      baseURL: delhiveryConfig.baseURL,
      configured: Boolean(delhiveryConfig.token),
    };
  } catch (error) {
    handleDelhiveryError(error);
  }
};

/* -------------------------------------------------------------------------- */
/* WAREHOUSE LIST                                                             */
/* -------------------------------------------------------------------------- */

export const getDelhiveryWarehouses = async () => {
  try {
    /*
     * This endpoint may be account-specific.
     * Verify warehouse retrieval permissions and endpoint
     * availability with Delhivery if it fails.
     */

    const response = await client.get(
      "/api/backend/clientwarehouse/get/"
    );

    return response.data;
  } catch (error) {
    handleDelhiveryError(error);
  }
};

/* -------------------------------------------------------------------------- */
/* SERVICEABILITY                                                             */
/* -------------------------------------------------------------------------- */

export const checkServiceability = async (pincode) => {
  try {
    const pin = String(pincode || "").replace(/\D/g, "");

    if (pin.length !== 6) {
      throw new Error("A valid 6-digit PIN code is required.");
    }

    const response = await client.get(
      "/c/api/pin-codes/json/",
      {
        params: {
          filter_codes: pin,
        },
      }
    );

    return response.data;
  } catch (error) {
    handleDelhiveryError(error);
  }
};

/* -------------------------------------------------------------------------- */
/* SHIPPING RATES                                                             */
/* -------------------------------------------------------------------------- */

export const getShippingRates = async (payload) => {
  try {
    const response = await client.get(
      "/api/kinko/v1/invoice/charges/.json",
      {
        params: payload,
      }
    );

    return response.data;
  } catch (error) {
    handleDelhiveryError(error);
  }
};

/* -------------------------------------------------------------------------- */
/* CREATE SHIPMENT MANIFEST                                                   */
/* -------------------------------------------------------------------------- */

export const createShipmentManifest = async (payload) => {
  try {
    const formData = new URLSearchParams();

    formData.append("format", "json");
    formData.append("data", JSON.stringify(payload));

    const response = await client.post(
      "/api/cmu/create.json",
      formData.toString(),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

    const result = response.data;

    const packages = result?.packages || [];

    const failedPackages = packages.filter(
      (pkg) =>
        pkg.status === "Fail" ||
        pkg.serviceable === false ||
        !pkg.waybill
    );

    if (
      result?.error === true ||
      result?.success === false ||
      failedPackages.length > 0
    ) {
      const remarks = failedPackages.flatMap(
        (pkg) => pkg.remarks || []
      );

      return {
        success: false,
        data: result,
        message:
          remarks.join(", ") ||
          result.rmk ||
          "Delhivery rejected the shipment.",
      };
    }

    const waybill =
      packages.find((pkg) => pkg.waybill)?.waybill ||
      result.waybill ||
      null;

    if (!waybill) {
      return {
        success: false,
        data: result,
        message: "Delhivery did not return a waybill.",
      };
    }

    return {
      success: true,
      data: result,
      waybill,
    };
  } catch (error) {
    handleDelhiveryError(error);
  }
};

/* -------------------------------------------------------------------------- */
/* TRACK SHIPMENT                                                             */
/* -------------------------------------------------------------------------- */

/* -------------------------------------------------------------------------- */
/* TRACK SHIPMENT                                                             */
/* -------------------------------------------------------------------------- */


/* -------------------------------------------------------------------------- */
/* TRACK SHIPMENT                                                             */
/* -------------------------------------------------------------------------- */

export const trackShipment = async (waybill, refIds = "") => {
  try {
    if (!waybill) {
      throw new Error("Waybill is required.");
    }

    const response = await client.get(
      "/api/v1/packages/json/",
      {
        params: {
          waybill: String(waybill),
          ref_ids: String(refIds || ""),
        },
      }
    );

    return response.data;
  } catch (error) {
    handleDelhiveryError(error);
  }
};
/* -------------------------------------------------------------------------- */
/* GET SHIPPING LABEL                                                         */
/* -------------------------------------------------------------------------- */

export const getShipmentLabel = async (waybill) => {
  try {
    if (!waybill) {
      throw new Error("Waybill is required.");
    }

    const response = await client.get(
      "/api/p/packing-slip",
      {
        params: {
          wbns: waybill,
        },
        responseType: "arraybuffer",
      }
    );

    return response.data;
  } catch (error) {
    handleDelhiveryError(error);
  }
};

/* -------------------------------------------------------------------------- */
/* CREATE PICKUP REQUEST                                                      */
/* -------------------------------------------------------------------------- */

export const createPickupRequest = async (payload) => {
  try {
    const response = await client.post(
      "/api/pickup/request/",
      payload,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error) {
    handleDelhiveryError(error);
  }
};
