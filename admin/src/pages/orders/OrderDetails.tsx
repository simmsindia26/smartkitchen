
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Package,
  User,
  MapPin,
  CreditCard,
  Clock,
  FileText,
  Truck,
  RefreshCw,
  Printer,
  CheckCircle,
  AlertCircle,
  Activity,
  Info,
} from "lucide-react";

import { toast } from "sonner";

import api from "../../services/api";
import UpdateStatusModal from "./components/UpdateStatusModal";

/* -------------------------------------------------------------------------- */
/* TYPES                                                                      */
/* -------------------------------------------------------------------------- */

interface Order {
  _id: string;

  shippingAddress: {
    name: string;
    phone: string;
    email: string;
    address: string;
    landmark?: string;
    city: string;
    state: string;
    pincode: string;
  };

  paymentMethod: string;

  subtotal: number;
  shippingCharge: number;
  total: number;

  status: string;

  createdAt: string;
  updatedAt: string;

  delhivery?: {
    pickupAddressId?: string;
    pickupLocation?: string;
    waybill?: string;
    shipmentId?: string;
    status?: string;
    weight?: number;
    length?: number;
    breadth?: number;
    height?: number;
    manifestedAt?: string;
    labelUrl?: string;
    trackingHistory?: any[];
    lastTrackingResponse?: any;
  };

  items: {
    _id?: string;

    product?: {
      _id: string;
      name: string;
      images?: { url: string }[];
      weight?: number;
      length?: number;
      breadth?: number;
      height?: number;
    };

    name: string;
    image: string;
    quantity: number;
    price: number;
    subtotal: number;
  }[];
}

interface ShippingForm {
  weight: string;
  length: string;
  breadth: string;
  height: string;
}

/* -------------------------------------------------------------------------- */
/* STATUS                                                                     */
/* -------------------------------------------------------------------------- */


const statuses = [
  "PENDING",
  "CONFIRMED",
  "PROCESSING",
  "PACKED",
  "SHIPPED",
  "DELIVERED",
];

/* -------------------------------------------------------------------------- */
/* COMPONENT                                                                   */
/* -------------------------------------------------------------------------- */

const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState<Order | null>(null);
  const [statusModal, setStatusModal] = useState(false);

  /* ------------------------------------------------------------------------ */
  /* DELHIVERY STATE                                                          */
  /* ------------------------------------------------------------------------ */


  const [shippingForm, setShippingForm] =
    useState<ShippingForm>({
      weight: "0.5",
      length: "10",
      breadth: "10",
      height: "10",
    });

  const [shippingLoading, setShippingLoading] = useState(false);
  const [serviceability, setServiceability] = useState<any>(null);
const pickupLocations = [
  {
    name: "Smart Kitchen World",
    pin: "751024",
    address:
      "Unit no- G008, Ground Floor, Royal Arcade Mall, Nandankanan Road",
  },
  {
    name: "SMARTKITCHENWORLD B2C",
    pin: "752101",
    address:
      "Flat No-409, Block-G, 4th Floor, Bhubaneswar, Balianta, Andilo, Surekha Vatika",
  },
];  const [selectedPickupLocation, setSelectedPickupLocation] = useState<any>(pickupLocations[0]);
  const [rates, setRates] = useState<any>(null);
  const [shipmentResponse, setShipmentResponse] = useState<any>(null);
  const [trackingData, setTrackingData] = useState<any>(null);
  const [trackingRawResponse, setTrackingRawResponse] = useState<any>(null);
  const [shippingLog, setShippingLog] = useState<{ id: number; title: string; detail: string; time: string; type: "success" | "info" | "error" }[]>([]);

  const addShippingLog = (title: string, detail: string, type: "success" | "info" | "error" = "info") => {
    setShippingLog((prev) => [{ id: Date.now(), title, detail, time: new Date().toLocaleString(), type }, ...prev]);
  };

  const getFriendlyValue = (data: any, keys: string[], fallback: any = "") => {
    for (const key of keys) {
      const value = key.split(".").reduce((obj, part) => obj?.[part], data);
      if (value !== undefined && value !== null && value !== "") return value;
    }
    return fallback;
  };

  const getPickupLocationName = (location: any) =>
    location?.name || location?.registeredName || location?.pickup_location || location?.warehouse_name || location?.location || "";

  const getPickupLocationPin = (location: any) =>
    location?.pin || location?.pincode || location?.postal_code || location?.postalCode || location?.address?.pin || location?.address?.pincode || "";

  /* ------------------------------------------------------------------------ */
  /* LOAD ORDER                                                               */
  /* ------------------------------------------------------------------------ */

  /* LOAD ORDER                                                               */
  /* ------------------------------------------------------------------------ */

  useEffect(() => {
    if (id) {
      loadOrder();
    }
  }, [id]);

  const loadOrder = async () => {
    try {
      setLoading(true);

      const res = await api.get(`/orders/${id}`);

      const orderData = res.data.data;

      setOrder(orderData);

      // Derive shipping dimensions from populated product data when available.
      // Weight is multiplied by quantity; dimensions use the largest product dimensions as a packing starting point.
      const items = Array.isArray(orderData.items) ? orderData.items : [];
      const productWeight = items.reduce((sum: number, item: any) => {
        const w = Number(item?.product?.weight || item?.weight || 0);
        const qty = Number(item?.quantity || 1);
        return sum + (w > 0 ? w * qty : 0);
      }, 0);
      const maxDimension = (field: "length" | "breadth" | "height") =>
        Math.max(0, ...items.map((item: any) => Number(item?.product?.[field] || item?.[field] || 0)));

      if (!orderData.delhivery?.weight && productWeight > 0) {
        setShippingForm({
          weight: String(productWeight),
          length: String(maxDimension("length") || 10),
          breadth: String(maxDimension("breadth") || 10),
          height: String(maxDimension("height") || 10),
        });
      }

      if (orderData.delhivery?.weight) {
        setShippingForm((prev) => ({
          ...prev,
          weight: String(orderData.delhivery.weight),
          length: String(orderData.delhivery.length || 10),
          breadth: String(orderData.delhivery.breadth || 10),
          height: String(orderData.delhivery.height || 10),
        }));
      }

    } catch (error: any) {
      console.error("LOAD ORDER ERROR:", error.response?.data || error);

      toast.error(
        error.response?.data?.message ||
          "Unable to load order."
      );

      navigate("/orders");
    } finally {
      setLoading(false);
    }
  };

  /* ------------------------------------------------------------------------ */

  /* ------------------------------------------------------------------------ */
  /* STATUS CLASS                                                             */
  /* ------------------------------------------------------------------------ */

  const getStatusClass = (status: string) => {
    switch (status) {
      case "PENDING":
        return "bg-yellow-100 text-yellow-700";

      case "CONFIRMED":
        return "bg-blue-100 text-blue-700";

      case "PROCESSING":
        return "bg-indigo-100 text-indigo-700";

      case "PACKED":
        return "bg-purple-100 text-purple-700";

      case "SHIPPED":
        return "bg-sky-100 text-sky-700";

      case "DELIVERED":
        return "bg-emerald-100 text-emerald-700";

      case "CANCELLED":
        return "bg-red-100 text-red-700";

      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const getStatusIndex = (status: string) => {
    return statuses.indexOf(status);
  };

  /* ------------------------------------------------------------------------ */
  /* SHIPPING INPUT                                                            */
  /* ------------------------------------------------------------------------ */

  const updateShippingForm = (
    field: keyof ShippingForm,
    value: string
  ) => {
    setShippingForm((prev) => ({
      ...prev,
      [field]: value,
    }));

    setServiceability(null);
    setRates(null);
  };

  /* ------------------------------------------------------------------------ */
  /* SHIPPING PAYLOAD                                                         */
  /* ------------------------------------------------------------------------ */

  const getShippingPayload = () => {
    if (!order) return null;
    const weight = Number(shippingForm.weight);
    const length = Number(shippingForm.length);
    const breadth = Number(shippingForm.breadth);
    const height = Number(shippingForm.height);

    if (
      !weight ||
      weight <= 0 ||
      !length ||
      length <= 0 ||
      !breadth ||
      breadth <= 0 ||
      !height ||
      height <= 0
    ) {
      toast.error("Enter valid package dimensions and weight.");
      return null;
    }
    const pickupPin = getPickupLocationPin(selectedPickupLocation);

    if (!selectedPickupLocation || !getPickupLocationName(selectedPickupLocation) || !pickupPin) {
      toast.error("Select a valid registered Delhivery pickup location.");
      return null;
    }

    if (!order.shippingAddress?.pincode) {
      toast.error("Customer PIN code is missing.");
      return null;
    }

    return {
      orderId: order._id,
      pickupLocation: getPickupLocationName(selectedPickupLocation),
      pickupAddress: { pincode: pickupPin },

      destination: order.shippingAddress,

      package: {
        weight,
        length,
        breadth,
        height,
      },

      order: {
        items: order.items,
        paymentMethod: order.paymentMethod,
        total: order.total,
        subtotal: order.subtotal,
        shippingCharge: order.shippingCharge,
      },
    };
  };

  /* ------------------------------------------------------------------------ */
  /* CHECK SERVICEABILITY                                                     */
  /* ------------------------------------------------------------------------ */

  const checkServiceability = async () => {
    try {
      const payload = getShippingPayload();

      if (!payload) return;

      setShippingLoading(true);
      setServiceability(null);

      const res = await api.post(
        "/delhivery/serviceability",
        { pincode: payload.destination.pincode }
      );

      setServiceability(res.data);
      addShippingLog("Serviceability checked", `Destination PIN ${payload.destination.pincode} was checked.`, "success");

      toast.success("Serviceability checked.");

    } catch (error: any) {
      console.error(
        "SERVICEABILITY ERROR:",
        error.response?.data || error
      );

      addShippingLog("Serviceability check failed", error.response?.data?.message || "Could not verify delivery availability.", "error");
      toast.error(
        error.response?.data?.message ||
          "Serviceability check failed."
      );
    } finally {
      setShippingLoading(false);
    }
  };

  /* ------------------------------------------------------------------------ */
  /* CHECK SHIPPING RATE                                                      */
  /* ------------------------------------------------------------------------ */

  const checkRates = async () => {
    try {
      const payload = getShippingPayload();

      if (!payload) return;

      setShippingLoading(true);
      setRates(null);
      const ratePayload = {
        md: "E",
        cgm: Math.round(Number(payload.package.weight) * 1000),
        o_pin: getPickupLocationPin(selectedPickupLocation),
        d_pin: payload.destination.pincode,
        ss: "Delivered",
        pt: order?.paymentMethod === "COD" ? "COD" : "Prepaid",
      };

      const res = await api.post(
        "/delhivery/rates",
        ratePayload
      );

      setRates(res.data);
      const estimatedAmount = getFriendlyValue(res.data, ["total_amount", "totalAmount", "charge", "charges", "gross_amount", "amount", "data.total_amount", "data.charge"], null);
      addShippingLog("Shipping rate fetched", estimatedAmount != null ? `Estimated shipping charge: ₹${Number(estimatedAmount).toFixed(2)}.` : "Shipping charges were requested successfully. Check the rate result card.", "success");

      toast.success("Shipping rates fetched.");

    } catch (error: any) {
      console.error(
        "RATE ERROR:",
        error.response?.data || error
      );

      addShippingLog("Rate calculation failed", error.response?.data?.message || "Shipping rate could not be calculated.", "error");
      toast.error(
        error.response?.data?.message ||
          "Unable to calculate shipping rate."
      );
    } finally {
      setShippingLoading(false);
    }
  };

  /* ------------------------------------------------------------------------ */
  /* CREATE SHIPMENT                                                          */
  /* ------------------------------------------------------------------------ */

  const createShipment = async () => {
    try {
      if (!order) return;

      if (order.delhivery?.waybill) {
        toast.error(
          "A shipment already exists for this order."
        );
        return;
      }

      const payload = getShippingPayload();

      if (!payload) return;

      setShippingLoading(true);
      // Send the complete validated shipping payload to the backend.
      // This includes pickup, destination, dimensions and order/payment data.
      const res = await api.post(
        "/delhivery/manifest",
        payload
      );

      setShipmentResponse(res.data);
      setTrackingRawResponse({ action: "CREATE SHIPMENT", success: true, response: res.data });
      addShippingLog("Shipment created", "The shipment was created successfully. AWB details are now available below.", "success");

      toast.success("Delhivery shipment created.");

      await loadOrder();

    } catch (error: any) {
      setTrackingRawResponse({ action: "CREATE SHIPMENT", success: false, error: error.response?.data || error.message || error });
      console.error(
        "SHIPMENT ERROR:",
        error.response?.data || error
      );

      addShippingLog("Shipment creation failed", error.response?.data?.message || "Delhivery could not create this shipment.", "error");
      toast.error(
        error.response?.data?.message ||
          "Shipment creation failed."
      );
    } finally {
      setShippingLoading(false);
    }
  };

  /* ------------------------------------------------------------------------ */
  /* FETCH TRACKING                                                           */
  /* ------------------------------------------------------------------------ */

  const fetchTracking = async () => {
    try {
      if (!order) return;

      if (!order.delhivery?.waybill) {
        toast.error("No AWB available.");
        return;
      }

      setShippingLoading(true);

      const res = await api.get(
        `/delhivery/shipment/${order._id}`
      );

      setTrackingData(res.data);
      setTrackingRawResponse({ success: true, response: res.data });
      addShippingLog("Tracking refreshed", "Latest shipment tracking information was retrieved.", "success");

      toast.success("Tracking refreshed.");

      await loadOrder();

    } catch (error: any) {
      const rawTrackingError = { success: false, error: error.response?.data || error.message || error };
      setTrackingRawResponse(rawTrackingError);
      console.error(
        "TRACKING ERROR:",
        error.response?.data || error
      );

      addShippingLog("Tracking refresh failed", error.response?.data?.message || "Tracking information could not be retrieved.", "error");
      toast.error(
        error.response?.data?.message ||
          "Unable to fetch tracking."
      );
    } finally {
      setShippingLoading(false);
    }
  };

  /* ------------------------------------------------------------------------ */
  /* GENERATE / VIEW LABEL                                                    */
  /* ------------------------------------------------------------------------ */

  const openLabel = async () => {
    try {
      if (!order?.delhivery?.waybill) {
        toast.error("Shipment AWB not found.");
        return;
      }

      setShippingLoading(true);

      const res = await api.get(
        `/delhivery/label/${order._id}`,
        {
          responseType: "blob",
        }
      );

      const blob = new Blob([res.data], {
        type: "application/pdf",
      });

      const url = window.URL.createObjectURL(blob);

      window.open(url, "_blank");

    } catch (error: any) {
      console.error(
        "LABEL ERROR:",
        error.response?.data || error
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to generate shipping label."
      );
    } finally {
      setShippingLoading(false);
    }
  };

  /* ------------------------------------------------------------------------ */
  /* LOADING                                                                  */
  /* ------------------------------------------------------------------------ */

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent" />
      </div>
    );
  }

  if (!order) {
    return null;
  }

  const currentStatusIndex = getStatusIndex(order.status);

  /* ------------------------------------------------------------------------ */
  /* UI                                                                       */
  /* ------------------------------------------------------------------------ */

  return (
    <div className="space-y-8">

      {/* HEADER */}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div className="flex items-center gap-4">

          <button
            type="button"
            onClick={() => navigate("/orders")}
            className="rounded-xl border bg-white p-3 transition hover:bg-slate-100"
          >
            <ArrowLeft size={20} />
          </button>

          <div>

            <div className="flex flex-wrap items-center gap-3">

              <h1 className="text-4xl font-bold">
                Order #
                {order._id.slice(-8).toUpperCase()}
              </h1>

              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${getStatusClass(
                  order.status
                )}`}
              >
                {order.status}
              </span>

            </div>

            <p className="mt-2 text-slate-500">
              Placed on{" "}
              {new Date(order.createdAt).toLocaleString()}
            </p>

          </div>

        </div>

        {/* ACTIONS */}

        <div className="flex flex-wrap gap-3">

          <button
            type="button"
            onClick={() => setStatusModal(true)}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            <Clock size={18} />
            Update Status
          </button>

          <Link
            to={`/orders/invoice/${order._id}`}
            className="flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white transition hover:bg-slate-800"
          >
            <FileText size={18} />
            View Invoice
          </Link>

        </div>

      </div>

      {/* MAIN CONTENT */}

      <div className="grid gap-8 lg:grid-cols-3">

        {/* LEFT */}

        <div className="space-y-8 lg:col-span-2">

          {/* PRODUCTS */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="mb-6 flex items-center gap-2">

              <Package size={22} />

              <h2 className="text-2xl font-semibold">
                Ordered Products
              </h2>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full min-w-162.5">

                <thead className="border-b">

                  <tr>
                    <th className="pb-4 text-left">
                      Product
                    </th>

                    <th className="pb-4 text-center">
                      Qty
                    </th>

                    <th className="pb-4 text-right">
                      Price
                    </th>

                    <th className="pb-4 text-right">
                      Total
                    </th>
                  </tr>

                </thead>

                <tbody>

                  {order.items.map((item, index) => (

                    <tr
                      key={
                        item._id ||
                        `${item.product?._id}-${index}`
                      }
                      className="border-b last:border-none"
                    >

                      <td className="py-5">

                        <div className="flex items-center gap-4">

                          <img
                            src={
                              item.image ||
                              item.product?.images?.[0]?.url ||
                              "/placeholder.png"
                            }
                            alt={item.name}
                            className="h-20 w-20 rounded-xl border object-cover"
                          />

                          <div>

                            <h4 className="font-semibold">
                              {item.product?.name || item.name}
                            </h4>

                            <p className="mt-1 text-sm text-slate-500">
                              Product
                            </p>

                          </div>

                        </div>

                      </td>

                      <td className="text-center">
                        {item.quantity}
                      </td>

                      <td className="text-right">
                        ₹
                        {Number(item.price || 0).toLocaleString(
                          "en-IN"
                        )}
                      </td>

                      <td className="text-right font-semibold">
                        ₹
                        {Number(
                          item.subtotal || 0
                        ).toLocaleString("en-IN")}
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

          {/* ORDER SUMMARY */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h2 className="mb-6 text-2xl font-semibold">
              Order Summary
            </h2>

            <div className="space-y-4">

              <div className="flex justify-between">

                <span className="text-slate-600">
                  Subtotal
                </span>

                <span>
                  ₹
                  {Number(
                    order.subtotal || 0
                  ).toLocaleString("en-IN")}
                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-slate-600">
                  Shipping
                </span>

                <span>
                  {order.shippingCharge === 0
                    ? "FREE"
                    : `₹${Number(
                        order.shippingCharge
                      ).toLocaleString("en-IN")}`}
                </span>

              </div>

              <hr />

              <div className="flex justify-between text-xl font-bold">

                <span>
                  Grand Total
                </span>

                <span>
                  ₹
                  {Number(
                    order.total || 0
                  ).toLocaleString("en-IN")}
                </span>

              </div>

            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="space-y-8">

          {/* CUSTOMER */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="mb-6 flex items-center gap-2">

              <User size={22} />

              <h2 className="text-xl font-semibold">
                Customer
              </h2>

            </div>

            <div className="space-y-4">

              <div>
                <p className="text-sm text-slate-500">
                  Name
                </p>

                <h4 className="font-semibold">
                  {order.shippingAddress?.name}
                </h4>
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Email
                </p>

                <h4>
                  {order.shippingAddress?.email}
                </h4>
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Phone
                </p>

                <h4>
                  {order.shippingAddress?.phone}
                </h4>
              </div>

            </div>

          </div>

          {/* SHIPPING ADDRESS */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="mb-6 flex items-center gap-2">

              <MapPin size={22} />

              <h2 className="text-xl font-semibold">
                Shipping Address
              </h2>

            </div>

            <div className="space-y-2">

              <h4 className="font-semibold">
                {order.shippingAddress?.name}
              </h4>

              <p>
                {order.shippingAddress?.phone}
              </p>

              <p>
                {order.shippingAddress?.address}
              </p>

              {order.shippingAddress?.landmark && (
                <p>
                  Landmark:{" "}
                  {order.shippingAddress.landmark}
                </p>
              )}

              <p>
                {order.shippingAddress?.city},{" "}
                {order.shippingAddress?.state}
              </p>

              <p>
                {order.shippingAddress?.pincode}
              </p>

            </div>

          </div>

          {/* PAYMENT */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="mb-6 flex items-center gap-2">

              <CreditCard size={22} />

              <h2 className="text-xl font-semibold">
                Payment
              </h2>

            </div>

            <div className="flex items-center justify-between">

              <span className="text-slate-500">
                Method
              </span>

              <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">
                {order.paymentMethod}
              </span>

            </div>

          </div>

        </div>

      </div>

      {/* ------------------------------------------------------------------ */}
      {/* DELHIVERY SHIPPING - SAME PAGE                                    */}
      {/* ------------------------------------------------------------------ */}

      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

        {/* HEADER */}

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-center gap-3">

            <div className="rounded-2xl bg-emerald-100 p-3 text-emerald-700">
              <Truck size={24} />
            </div>

            <div>

              <h2 className="text-2xl font-bold">
                Delhivery Shipping
              </h2>

              <p className="text-sm text-slate-500">
                Shipment management and registered pickup location
              </p>

            </div>

          </div>

          <button
            type="button"
            onClick={() => {
              loadOrder();
            }}
            className="flex items-center gap-2 rounded-xl border px-4 py-3 font-medium transition hover:bg-slate-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>

        </div>

        {/* EXISTING SHIPMENT */}

        {order.delhivery?.waybill ? (

          <div className="mb-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">

            <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">

              <div>

                <div className="mb-3 flex items-center gap-2 text-emerald-700">

                  <CheckCircle size={22} />

                  <h3 className="text-lg font-bold">
                    Shipment Created
                  </h3>

                </div>

                <div className="space-y-2">

                  <p className="text-sm text-slate-600">
                    AWB Number
                  </p>

                  <div className="flex flex-wrap items-center gap-3">

                    <span className="text-2xl font-bold tracking-wide">
                      {order.delhivery.waybill}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        navigator.clipboard.writeText(
                          order.delhivery?.waybill || ""
                        )
                      }
                      className="rounded-lg border border-emerald-300 bg-white px-3 py-2 text-sm hover:bg-emerald-100"
                    >
                      Copy AWB
                    </button>

                  </div>

                </div>

                <div className="mt-4">

                  <p className="text-sm text-slate-600">
                    Shipment Status
                  </p>

                  <span className="mt-1 inline-block rounded-full bg-white px-3 py-1 text-sm font-semibold text-emerald-700">
                    {order.delhivery.status || "Shipment Created"}
                  </span>

                </div>

                {order.delhivery.pickupLocation && (

                  <div className="mt-4">

                    <p className="text-sm text-slate-600">
                      Pickup Location
                    </p>

                    <p className="font-semibold">
                      {order.delhivery.pickupLocation}
                    </p>

                  </div>

                )}

              </div>

              <div className="flex flex-wrap gap-3">

                <button
                  type="button"
                  onClick={openLabel}
                  disabled={shippingLoading}
                  className="flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
                >
                  <Printer size={18} />
                  Shipping Label
                </button>

                <button
                  type="button"
                  onClick={fetchTracking}
                  disabled={shippingLoading}
                  className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50"
                >
                  <RefreshCw size={18} />
                  Track
                </button>

              </div>

            </div>

          </div>

        ) : (

          <div className="mb-8 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">

            <AlertCircle
              size={20}
              className="mt-0.5 text-amber-600"
            />

            <div>

              <h4 className="font-semibold text-amber-800">
                No shipment created yet
              </h4>

              <p className="mt-1 text-sm text-amber-700">
                Confirm your registered pickup location and enter package details
                below to create a Delhivery shipment.
              </p>

            </div>

          </div>

        )}

        {/* SHIPPING FORM */}

        {!order.delhivery?.waybill && (

          <div className="space-y-8">

            {/* REGISTERED PICKUP LOCATIONS (STATIC ACCOUNT LOCATIONS) */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
              <h3 className="font-semibold">Registered Pickup Location</h3>
              <div>
                <label className="mb-2 block text-sm font-medium">Select pickup location</label>
                <select
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
                  value={pickupLocations.indexOf(selectedPickupLocation)}
                  onChange={(e) => setSelectedPickupLocation(pickupLocations[Number(e.target.value)])}
                >
                  {pickupLocations.map((location, index) => (
                    <option key={location.pin} value={index}>{location.name} — {location.pin}</option>
                  ))}
                </select>
                {selectedPickupLocation && (
                  <div className="mt-2 text-sm text-slate-600">
                    <p><strong>Pickup:</strong> {getPickupLocationName(selectedPickupLocation)}</p>
                    <p><strong>PIN:</strong> {getPickupLocationPin(selectedPickupLocation)}</p>
                  </div>
                )}
              </div>
            </div>

            {/* PACKAGE DIMENSIONS */}

            <div>

              <h3 className="mb-2 text-lg font-semibold">
                Package Details
              </h3>
              <p className="mb-4 text-sm text-slate-500">Values are prefilled from product specifications when those fields are included in the order API response. You can edit them before checking the rate or creating the shipment.</p>

              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">

                {/* WEIGHT */}

                <div>

                  <label className="mb-2 block text-sm font-medium">
                    Weight (kg)
                  </label>

                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={shippingForm.weight}
                    onChange={(e) =>
                      updateShippingForm(
                        "weight",
                        e.target.value
                      )
                    }
                    className="w-full rounded-xl border px-4 py-3 outline-none focus:border-emerald-500"
                  />

                </div>

                {/* LENGTH */}

                <div>

                  <label className="mb-2 block text-sm font-medium">
                    Length (cm)
                  </label>

                  <input
                    type="number"
                    min="1"
                    value={shippingForm.length}
                    onChange={(e) =>
                      updateShippingForm(
                        "length",
                        e.target.value
                      )
                    }
                    className="w-full rounded-xl border px-4 py-3 outline-none focus:border-emerald-500"
                  />

                </div>

                {/* BREADTH */}

                <div>

                  <label className="mb-2 block text-sm font-medium">
                    Breadth (cm)
                  </label>

                  <input
                    type="number"
                    min="1"
                    value={shippingForm.breadth}
                    onChange={(e) =>
                      updateShippingForm(
                        "breadth",
                        e.target.value
                      )
                    }
                    className="w-full rounded-xl border px-4 py-3 outline-none focus:border-emerald-500"
                  />

                </div>

                {/* HEIGHT */}

                <div>

                  <label className="mb-2 block text-sm font-medium">
                    Height (cm)
                  </label>

                  <input
                    type="number"
                    min="1"
                    value={shippingForm.height}
                    onChange={(e) =>
                      updateShippingForm(
                        "height",
                        e.target.value
                      )
                    }
                    className="w-full rounded-xl border px-4 py-3 outline-none focus:border-emerald-500"
                  />

                </div>

              </div>

            </div>

            {/* DESTINATION */}

            <div>

              <h3 className="mb-4 text-lg font-semibold">
                Destination
              </h3>

              <div className="rounded-xl border bg-slate-50 p-5">

                <div className="space-y-1">

                  <p className="font-semibold">
                    {order.shippingAddress.name}
                  </p>

                  <p>
                    {order.shippingAddress.address}
                  </p>

                  {order.shippingAddress.landmark && (
                    <p>
                      {order.shippingAddress.landmark}
                    </p>
                  )}

                  <p>
                    {order.shippingAddress.city},{" "}
                    {order.shippingAddress.state}
                  </p>

                  <p className="font-semibold">
                    PIN: {order.shippingAddress.pincode}
                  </p>

                  <p>
                    Phone: {order.shippingAddress.phone}
                  </p>

                </div>

              </div>

            </div>

            {/* ORDER PAYMENT */}

            <div>

              <h3 className="mb-4 text-lg font-semibold">
                Shipment Payment Details
              </h3>

              <div className="grid gap-4 md:grid-cols-3">

                <div className="rounded-xl border p-4">

                  <p className="text-sm text-slate-500">
                    Payment Method
                  </p>

                  <p className="mt-1 font-semibold">
                    {order.paymentMethod}
                  </p>

                </div>

                <div className="rounded-xl border p-4">

                  <p className="text-sm text-slate-500">
                    Order Total
                  </p>

                  <p className="mt-1 font-semibold">
                    ₹{order.total.toLocaleString("en-IN")}
                  </p>

                </div>

                <div className="rounded-xl border p-4">

                  <p className="text-sm text-slate-500">
                    COD Amount
                  </p>

                  <p className="mt-1 font-semibold">

                    {order.paymentMethod === "COD"
                      ? `₹${order.total.toLocaleString("en-IN")}`
                      : "₹0"}

                  </p>

                </div>

              </div>

            </div>

            {/* SHIPPING ACTIONS */}

            <div className="flex flex-wrap gap-3">

              <button
                type="button"
                onClick={checkServiceability}
                disabled={
                  shippingLoading ||
                  !order
                }
                className="flex items-center gap-2 rounded-xl border border-emerald-600 px-5 py-3 font-semibold text-emerald-700 transition hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <MapPin size={18} />

                Check Serviceability
              </button>

              <button
                type="button"
                onClick={checkRates}
                disabled={
                  shippingLoading ||
                  !order
                }
                className="flex items-center gap-2 rounded-xl border border-blue-600 px-5 py-3 font-semibold text-blue-700 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <CreditCard size={18} />

                Check Shipping Rate
              </button>

              <button
                type="button"
                onClick={createShipment}
                disabled={
                  shippingLoading ||
                  !order
                }
                className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Truck size={18} />

                Create Shipment
              </button>

            </div>

          </div>

        )}

        {/* LOADING */}

        {shippingLoading && (

          <div className="mt-6 flex items-center gap-3 rounded-xl bg-slate-50 p-4">

            <div className="h-5 w-5 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />

            <p className="text-sm font-medium text-slate-600">
              Processing Delhivery request...
            </p>

          </div>

        )}

        {/* FRIENDLY SHIPPING RESULTS */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {serviceability && (
            <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-100 p-3 text-blue-700"><MapPin size={20} /></div>
                <div><p className="text-sm text-blue-700">Delivery Serviceability</p>
                  <h3 className="font-bold text-blue-900">{getFriendlyValue(serviceability, ["serviceable", "data.serviceable", "delivery_available", "success"], "Response received") === false ? "Not serviceable" : "Check completed"}</h3>
                </div>
              </div>
              <p className="mt-3 text-sm text-blue-800">PIN code {order.shippingAddress.pincode} was submitted for delivery availability.</p>
            </div>
          )}
          {rates && (
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-5 md:col-span-2">
              <div className="flex items-center gap-3"><div className="rounded-xl bg-indigo-100 p-3 text-indigo-700"><CreditCard size={20} /></div>
                <div><p className="text-sm text-indigo-700">Delhivery Shipping Estimate</p><h3 className="font-bold text-indigo-900">Rate calculation successful</h3></div></div>
              <div className="mt-4 flex flex-wrap items-end justify-between gap-3 rounded-xl bg-white p-4">
                <div><p className="text-sm text-slate-500">Estimated shipping amount</p>
                  <p className="text-3xl font-bold text-indigo-900">₹{Number(getFriendlyValue(rates, ["total_amount", "totalAmount", "charge", "charges", "gross_amount", "amount", "data.total_amount", "data.charge"], 0)).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                </div><p className="text-xs text-slate-500">Carrier estimate · may change after shipment processing</p>
              </div>
            </div>
          )}
          {trackingData && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <div className="flex items-center gap-3"><div className="rounded-xl bg-emerald-100 p-3 text-emerald-700"><Truck size={20} /></div>
                <div><p className="text-sm text-emerald-700">Shipment Tracking</p><h3 className="font-bold text-emerald-900">Tracking updated</h3></div></div>
              <p className="mt-3 text-sm text-emerald-800">The latest tracking information was retrieved successfully.</p>
            </div>
          )}
          <div className="mt-4 rounded-2xl border border-slate-300 bg-slate-950 p-4 text-white">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-semibold">Raw Tracking API Response</h3>
                  <p className="text-xs text-slate-400">Exact response/error returned by your tracking endpoint</p>
                </div>
                <button type="button" onClick={() => setTrackingRawResponse(null)} className="rounded-lg border border-slate-600 px-3 py-1.5 text-xs hover:bg-slate-800">Hide</button>
              </div>
              {trackingRawResponse !== null ? (
                <pre className="max-h-96 overflow-auto whitespace-pre-wrap break-all rounded-lg bg-black/40 p-3 text-xs text-emerald-300">{JSON.stringify(trackingRawResponse, null, 2)}</pre>
              ) : (
                <div className="rounded-lg border border-slate-700 bg-black/40 p-3 text-sm text-slate-300">
                  No Delhivery API response captured yet. Create a shipment or click Track after an AWB is available. This panel will display the raw success response or error.
                </div>
              )}
            </div>
        </div>

        {/* SHIPMENT CREATION CONFIRMATION */}
        {shipmentResponse && !order.delhivery?.waybill && (
          <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
            <div className="flex items-start gap-3"><CheckCircle size={22} className="mt-1 text-emerald-600" />
              <div><h3 className="font-bold text-emerald-900">Shipment request completed</h3>
                <p className="mt-1 text-sm text-emerald-800">Delhivery accepted the shipment request. Refresh the order details to view the saved AWB and label actions.</p></div>
            </div>
          </div>
        )}

        {/* ACTIVITY LOG */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-3"><div className="rounded-xl bg-slate-200 p-3 text-slate-700"><Activity size={20} /></div>
            <div><h3 className="text-lg font-bold text-slate-900">Shipping Activity</h3><p className="text-sm text-slate-500">A log of shipping actions and results</p></div>
          </div>
          {shippingLog.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-5 text-center text-sm text-slate-500">No shipping activity yet. Use one of the shipping actions above to begin.</div>
          ) : (
            <div className="space-y-3">
              {shippingLog.map((entry) => (
                <div key={entry.id} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4">
                  <div className={`mt-0.5 rounded-full p-2 ${entry.type === "success" ? "bg-emerald-100 text-emerald-700" : entry.type === "error" ? "bg-red-100 text-red-700" : "bg-blue-100 text-blue-700"}`}>
                    {entry.type === "success" ? <CheckCircle size={16} /> : entry.type === "error" ? <AlertCircle size={16} /> : <Info size={16} />}
                  </div>
                  <div className="min-w-0 flex-1"><p className="font-semibold text-slate-900">{entry.title}</p><p className="mt-1 text-sm text-slate-600">{entry.detail}</p><p className="mt-2 text-xs text-slate-400">{entry.time}</p></div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* ORDER TIMELINE */}

      <div className="rounded-3xl bg-white p-8 shadow-sm">

        <div className="mb-6 flex items-center gap-2">

          <Clock size={22} />

          <h2 className="text-xl font-semibold">
            Order Timeline
          </h2>

        </div>

        <div className="space-y-5">

          {statuses.map((status, index) => {

            const completed =
              currentStatusIndex >= index;

            const isCurrent =
              order.status === status;

            return (

              <div
                key={status}
                className="relative flex items-start gap-4"
              >

                {index !== statuses.length - 1 && (

                  <div
                    className={`absolute left-1.75 top-4 h-full w-0.5 ${
                      completed
                        ? "bg-emerald-500"
                        : "bg-slate-200"
                    }`}
                  />

                )}

                <span
                  className={`relative z-10 mt-1 h-4 w-4 rounded-full border-2 ${
                    completed
                      ? "border-emerald-500 bg-emerald-500"
                      : "border-slate-300 bg-white"
                  }`}
                />

                <div className="pb-4">

                  <p
                    className={`font-semibold ${
                      isCurrent
                        ? "text-emerald-700"
                        : completed
                        ? "text-slate-800"
                        : "text-slate-400"
                    }`}
                  >
                    {status}
                  </p>

                  {isCurrent && (

                    <p className="mt-1 text-xs text-slate-500">
                      Last updated{" "}
                      {new Date(
                        order.updatedAt
                      ).toLocaleString()}
                    </p>

                  )}

                </div>

              </div>

            );

          })}

          {order.status === "CANCELLED" && (

            <div className="rounded-xl bg-red-50 p-4">

              <p className="font-semibold text-red-700">
                Order Cancelled
              </p>

              <p className="mt-1 text-sm text-red-600">
                This order has been cancelled.
              </p>

            </div>

          )}

        </div>

      </div>

      {/* STATUS MODAL */}

      <UpdateStatusModal
        open={statusModal}
        order={order}
        onClose={() => setStatusModal(false)}
        onUpdated={loadOrder}
      />

    </div>
  );
};

export default OrderDetails;
