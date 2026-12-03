import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";
import {
  FiDownload,
  FiMapPin,
  FiPackage,
  FiSun,
  FiCreditCard,
  FiCalendar,
  FiArrowLeft,
  FiShoppingBag,
  FiCheck,
  FiTruck,
} from "react-icons/fi";

import api from "../services/api";

interface OrderItem {
  product?: {
    _id: string;
    name: string;
    slug: string;
    images: {
      url: string;
    }[];
    price: number;
    discountPrice: number;
    productType?: "PHYSICAL" | "DIGITAL";
    digitalProduct?: {
      fileType?: string;
      fileName?: string;
      fileSize?: number;
      duration?: number;
    };
  } | null;

  name: string;
  image: string;
  price: number;
  quantity: number;
  subtotal: number;
}

interface ShippingAddress {
  name?: string;
  phone?: string;
  email?: string;
  address?: string;
  landmark?: string;
  city?: string;
  state?: string;
  pincode?: string;
}

interface DelhiveryScan {
  Scan?: string;
  ScanType?: string;
  Status?: string;
  Instructions?: string;
  Remarks?: string;
  ScanDateTime?: string;
  ScanDate?: string;
  ScanTime?: string;
  ScannedLocation?: string;
  [key: string]: unknown;
}

interface DelhiveryDetails {
  waybill?: string;
  shipmentId?: string;
  pickupLocation?: string;
  status?: string;
  statusType?: string;
  manifestedAt?: string;
  lastTrackedAt?: string;
  trackingHistory?: DelhiveryScan[];
  lastTrackingResponse?: unknown;
}

interface Order {
  _id: string;
  items: OrderItem[];
  shippingAddress?: ShippingAddress | null;
  paymentMethod: string;
  status: string;
  subtotal: number;
  shippingCharge: number;
  total: number;
  createdAt: string;
  isDigitalOnly?: boolean;

  // Add this
  delhivery?: DelhiveryDetails | null;
}
/* ============================================================
   STATUS STYLES
============================================================ */

const statusStyles: Record<
  string,
  {
    bg: string;
    text: string;
    border: string;
    dot: string;
  }
> = {
  PENDING: {
    bg: "#2A251B",
    text: "#FCD34D",
    border: "#8A6A18",
    dot: "#C6A548",
  },

  CONFIRMED: {
    bg: "#1D2A20",
    text: "#86EFAC",
    border: "#365A3D",
    dot: "#6C7E32",
  },

  PROCESSING: {
    bg: "#1D2A20",
    text: "#86EFAC",
    border: "#365A3D",
    dot: "#7B9455",
  },

  PACKED: {
    bg: "#2B2118",
    text: "#FDBA74",
    border: "#75451F",
    dot: "#B77B42",
  },

  SHIPPED: {
    bg: "#1B2926",
    text: "#99F6E4",
    border: "#285B50",
    dot: "#4F806F",
  },

  DELIVERED: {
    bg: "#1D2A20",
    text: "#86EFAC",
    border: "#365A3D",
    dot: "#5E8B52",
  },

  CANCELLED: {
    bg: "#2B1D1B",
    text: "#FCA5A5",
    border: "#713B36",
    dot: "#B96752",
  },
};

/* ============================================================
   FORMAT FILE SIZE
============================================================ */

const formatFileSize = (bytes?: number) => {
  if (!bytes || bytes <= 0) {
    return "";
  }

  const units = ["B", "KB", "MB", "GB"];

  let size = bytes;
  let unitIndex = 0;

  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex++;
  }

  return `${size.toFixed(
    size >= 10 || unitIndex === 0 ? 0 : 1
  )} ${units[unitIndex]}`;
};

/* ============================================================
   DELHIVERY TRACKING HELPERS
============================================================ */

const getTrackingShipment = (response: any) =>
  response?.data?.ShipmentData?.[0]?.Shipment ||
  response?.data?.ShipmentData?.[0]?.shipment ||
  response?.data?.ShipmentData?.[0] ||
  response?.data?.shipment ||
  response?.data ||
  {};

const getTrackingScans = (response: any, savedHistory?: DelhiveryScan[]) => {
  const shipment = getTrackingShipment(response);
  let scans =
    shipment?.Scans ??
    shipment?.scans ??
    shipment?.ScanHistory ??
    shipment?.scan_history ??
    savedHistory ??
    [];

  if (scans?.Scan) scans = scans.Scan;
  if (!Array.isArray(scans)) scans = scans ? [scans] : [];

  return scans.map((entry: any) => entry?.ScanDetail || entry?.scan_detail || entry);
};

const getScanDate = (scan: DelhiveryScan) => {
  const value =
    scan.ScanDateTime ||
    scan.ScanDate ||
    scan.scan_date_time ||
    scan.scan_date ||
    scan.date;
  if (!value) return "";
  const date = new Date(String(value));
  return Number.isNaN(date.getTime())
    ? String(value)
    : date.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
};

const getScanDescription = (scan: DelhiveryScan) =>
  String(
    scan.Scan ||
      scan.ScanType ||
      scan.Status ||
      scan.Instructions ||
      scan.Remarks ||
      scan.scan ||
      scan.scan_type ||
      scan.status ||
      scan.instructions ||
      scan.remarks ||
      "Shipment update"
  );

const getScanLocation = (scan: DelhiveryScan) =>
  String(
    scan.ScannedLocation ||
      scan.ScanLocation ||
      scan.location ||
      scan.scanned_location ||
      ""
  );

/* ============================================================
   COMPONENT
============================================================ */

const OrderDetails = () => {
  const { id } = useParams<{ id: string }>();

  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState<Order | null>(null);
  const [invoiceLoading, setInvoiceLoading] = useState(false);
  const [trackingLoading, setTrackingLoading] = useState(false);
  const [trackingError, setTrackingError] = useState("");
  const [trackingResponse, setTrackingResponse] = useState<any>(null);

  /* ==========================================================
     DIGITAL ONLY CHECK
  ========================================================== */

  const isDigitalOnly =
    order?.isDigitalOnly ??
    (order?.items?.length
      ? order.items.every(
          (item) => item.product?.productType === "DIGITAL"
        )
      : false);

  /* ==========================================================
     DOWNLOAD / PRINT INVOICE
     Builds a designed invoice from the loaded order without
     depending on the failing invoice API endpoint.
  ========================================================== */

  const downloadInvoice = () => {
    if (!order || invoiceLoading) return;

    const printWindow = window.open("", "_blank", "width=900,height=750");
    if (!printWindow) {
      toast.error("Please allow pop-ups to download your invoice.");
      return;
    }

    setInvoiceLoading(true);

    const escapeHtml = (value: unknown) =>
      String(value ?? "").replace(/[&<>"']/g, (char) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
      }[char] || char));

    const money = (value: number) =>
      `₹${Number(value || 0).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;

    const orderNumber = order._id.slice(-8).toUpperCase();
    const invoiceNumber = `SK-${orderNumber}`;
    const invoiceDate = new Date(order.createdAt).toLocaleDateString("en-IN", {
      day: "2-digit", month: "long", year: "numeric",
    });

    const address = order.shippingAddress;
    const addressLines = address ? [
      address.name,
      address.phone ? `Phone: ${address.phone}` : "",
      address.email ? `Email: ${address.email}` : "",
      address.address,
      address.landmark ? `Landmark: ${address.landmark}` : "",
      [address.city, address.state, address.pincode].filter(Boolean).join(", "),
    ].filter(Boolean) : [];

    const rows = order.items.map((item, index) => `
      <tr>
        <td class="center">${index + 1}</td>
        <td><strong>${escapeHtml(item.product?.name || item.name || "Product")}</strong>
          <small>${item.product?.productType === "DIGITAL" ? "Digital" : "Physical"} product</small>
        </td>
        <td class="center">${Number(item.quantity || 0)}</td>
        <td class="right">${money(item.price)}</td>
        <td class="right amount">${money(item.subtotal)}</td>
      </tr>
    `).join("");

    // Place your brand logo at frontend/public/logo.png.
    const logo = `${window.location.origin}/logo.png`;

    const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Invoice ${invoiceNumber} | Smart Kitchen</title>
<style>
*{box-sizing:border-box}body{margin:0;padding:30px;background:#f1f1f1;color:#242424;font:13px/1.5 Arial,Helvetica,sans-serif}
.toolbar{max-width:850px;margin:0 auto 16px;display:flex;justify-content:flex-end;gap:10px}
.toolbar button{border:0;border-radius:7px;padding:11px 18px;background:#E59819;color:#111;font-weight:700;cursor:pointer}
.toolbar .close{background:#222;color:#fff}.invoice{max-width:850px;margin:auto;padding:42px 46px;background:#fff;border-top:7px solid #E59819;box-shadow:0 8px 35px #00000012}
.header{display:flex;justify-content:space-between;align-items:flex-start;gap:20px;padding-bottom:25px;border-bottom:1px solid #e7e7e7}
.logo{width:220px;height:60px}.tagline{margin:7px 0 0;color:#888;font-size:11px}
.invoice-title{text-align:right}.invoice-title h1{margin:0;font-size:31px;letter-spacing:2px}.invoice-title p{margin:5px 0;color:#777}
.gold{color:#A96A0D;font-weight:700}.meta{display:grid;grid-template-columns:1fr 1fr;gap:14px 28px;padding:22px 0}
.label{display:block;margin-bottom:5px;color:#888;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase}
.addresses{display:grid;grid-template-columns:1fr 1fr;gap:25px;margin:4px 0 26px;padding:19px;background:#faf8f4;border:1px solid #eee7dc;border-radius:8px}
.address-line{margin:3px 0;color:#555;overflow-wrap:anywhere}table{width:100%;border-collapse:collapse;margin-top:9px}
th{padding:12px 9px;background:#202020;color:#fff;text-align:left;font-size:10px;letter-spacing:.6px;text-transform:uppercase}
td{padding:13px 9px;border-bottom:1px solid #eee;vertical-align:top}.center{text-align:center}.right{text-align:right;white-space:nowrap}
td small{display:block;margin-top:3px;color:#999;font-size:10px}.amount{font-weight:700}
.totals{width:310px;max-width:100%;margin:22px 0 0 auto}.total-row{display:flex;justify-content:space-between;gap:18px;padding:8px 0;color:#666}
.grand{margin-top:7px;padding:14px;background:#fff5e5;border-left:4px solid #E59819;color:#171717;font-size:17px;font-weight:800}
.payment{margin-top:26px;padding:14px 16px;background:#f8f8f8;border-radius:7px}.footer{margin-top:38px;padding-top:17px;border-top:1px solid #e7e7e7;text-align:center;color:#888;font-size:11px}
.footer strong{color:#A96A0D}
@media(max-width:600px){body{padding:10px}.invoice{padding:24px 16px}.header{flex-direction:column}.invoice-title{text-align:left}.addresses,.meta{grid-template-columns:1fr}.logo{width:190px}}
@media print{@page{size:A4;margin:12mm}body{padding:0;background:#fff;print-color-adjust:exact;-webkit-print-color-adjust:exact}.toolbar{display:none!important}.invoice{max-width:none;padding:17px 20px;box-shadow:none;border-top-width:6px}thead{display:table-header-group}tr{break-inside:avoid}}
</style></head><body>
<div class="toolbar"><button onclick="window.print()">Download / Save as PDF</button><button class="close" onclick="window.close()">Close</button></div>
<main class="invoice">
<header class="header"><div><img class="logo" src="${logo}" alt="Smart Kitchen"><p class="tagline">Quality kitchen essentials, thoughtfully selected.</p></div>
<div class="invoice-title"><h1>INVOICE</h1><p>Invoice <span class="gold">${invoiceNumber}</span></p><p>Order #${orderNumber}</p></div></header>
<section class="meta">
<div><span class="label">Invoice Date</span><strong>${invoiceDate}</strong></div>
<div><span class="label">Order Status</span><strong>${escapeHtml(order.status)}</strong></div>
<div><span class="label">Payment Method</span><strong>${escapeHtml(order.paymentMethod)}</strong></div>
<div><span class="label">Invoice Number</span><strong>${invoiceNumber}</strong></div>
</section>
<section class="addresses">
<div><span class="label">From</span><strong>Smart Kitchen</strong><p class="address-line">Online Store</p></div>
<div><span class="label">${order.isDigitalOnly ? "Customer Details" : "Bill To / Ship To"}</span>
${addressLines.length ? addressLines.map(line => `<p class="address-line">${escapeHtml(line)}</p>`).join("") : `<p class="address-line">${order.isDigitalOnly ? "Digital order — no shipping address required." : "Customer address not available."}</p>`}
</div></section>
<span class="label">Order Details</span>
<table><thead><tr><th style="width:42px">#</th><th>Product Description</th><th class="center" style="width:60px">Qty</th><th class="right" style="width:115px">Unit Price</th><th class="right" style="width:125px">Amount</th></tr></thead><tbody>${rows}</tbody></table>
<section class="totals">
<div class="total-row"><span>Subtotal</span><strong>${money(order.subtotal)}</strong></div>
<div class="total-row"><span>Shipping</span><strong>${order.shippingCharge === 0 ? "FREE" : money(order.shippingCharge)}</strong></div>
<div class="total-row grand"><span>Grand Total</span><span>${money(order.total)}</span></div>
</section>
<section class="payment"><span class="label">Payment Information</span><strong>${escapeHtml(order.paymentMethod)}</strong><span style="color:#777"> · Order status: ${escapeHtml(order.status)}</span></section>
<footer class="footer"><strong>Thank you for shopping with Smart Kitchen!</strong><p>This is a computer-generated invoice.</p></footer>
</main>
<script>window.onload=function(){setTimeout(function(){window.focus();window.print()},350)};</script>
</body></html>`;

    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();
    setInvoiceLoading(false);
    toast.success("Invoice is ready. Choose Save as PDF in the print window.");
  };

  /* ==========================================================
     DELHIVERY TRACKING
     Existing backend route: GET /delhivery/shipment/:orderId
  ========================================================== */

  const loadTracking = async (orderId: string, silent = false) => {
    try {
      setTrackingLoading(true);
      setTrackingError("");

      const response = await api.get(`/delhivery/shipment/${orderId}`);
      setTrackingResponse(response.data);

      if (!response.data?.success) {
        throw new Error(response.data?.message || "Unable to fetch shipment tracking.");
      }

      if (!silent) toast.success("Tracking information updated.");
    } catch (error: any) {
      console.error("Delhivery tracking error:", error.response?.data || error);
      const message =
        error.response?.data?.message ||
        error.message ||
        "Tracking information is currently unavailable.";

      setTrackingError(message);
      if (!silent) toast.error(message);
    } finally {
      setTrackingLoading(false);
    }
  };

  /* ==========================================================
     LOAD ORDER
  ========================================================== */

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    loadOrder();
  }, [id]);

  const loadOrder = async () => {
    try {
      setLoading(true);

      const res = await api.get(`/orders/${id}`);

      setOrder(res.data.data);

      // Fetch live Delhivery tracking only for physical shipments with an AWB.
      if (
        res.data.data?.delhivery?.waybill &&
        !res.data.data?.isDigitalOnly
      ) {
        await loadTracking(id!, true);
      } else {
        setTrackingResponse(null);
      }
    } catch (err: any) {
      console.error(err.response?.data);

      toast.error(
        err.response?.data?.message ||
          "Unable to load order."
      );
    } finally {
      setLoading(false);
    }
  };

  /* ==========================================================
     LOADING STATE
  ========================================================== */

  if (loading) {
    return (
      <main className="min-h-screen bg-[#0C0D0E]">
        <div className="container mx-auto px-4 pb-20 pt-28 md:pt-36">
          <div className="mx-auto max-w-md text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E59819]/15 text-[#E59819] text-[#E59819]">
              <FiSun
                size={28}
                className="animate-pulse"
              />
            </div>

            <h1 className="mt-6 font-display text-2xl font-bold text-white">
              Loading Your Order
            </h1>

            <p className="mt-2 text-sm text-[#9CA3AF]">
              Please wait while we retrieve your order details.
            </p>

            <div className="mx-auto mt-6 h-1.5 w-40 overflow-hidden rounded-full bg-[#303030]">
              <div className="h-full w-1/2 animate-pulse rounded-full bg-[#E59819] text-black" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  /* ==========================================================
     ORDER NOT FOUND
  ========================================================== */

  if (!order) {
    return (
      <main className="min-h-screen bg-[#0C0D0E]">
        <div className="container mx-auto px-4 pb-20 pt-28 md:pt-36">
          <div className="mx-auto max-w-lg rounded-2xl border border-white/10 bg-[#171717] px-6 py-12 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#2A251B] text-[#C6A548]">
              <FiPackage size={28} />
            </div>

            <h1 className="mt-6 font-display text-2xl font-bold text-white">
              Order Not Found
            </h1>

            <p className="mt-3 text-sm leading-6 text-[#9CA3AF]">
              We couldn't find the order you're looking for.
              Please check your order history and try again.
            </p>

            <Link
              to="/profile/orders"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#E59819] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#C47D12]"
            >
              <FiArrowLeft size={15} />
              Back to Orders
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const currentStatus =
    statusStyles[order.status] || {
      bg: "#242424",
      text: "#D1D5DB",
      border: "#404040",
      dot: "#858B7E",
    };

  return (
    <main className="min-h-screen bg-[#0C0D0E]">
      <section className="container mx-auto px-4 pb-16 pt-24 md:pb-20 md:pt-32">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="mb-8">
          <div className="mb-6 flex items-center">
            <img
              src="/logo.svg"
              alt="Smart Kitchen"
              className="h-12 w-auto max-w-[220px] object-contain"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          </div>
          <Link
            to="/profile/orders"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#E59819] transition hover:text-white"
          >
            <FiArrowLeft size={16} />
            Back to Orders
          </Link>

          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E59819]">
                  Order Details
                </span>

                <span className="h-1 w-1 rounded-full bg-[#C6A548]" />

                <span className="text-xs text-[#9CA3AF]">
                  Smart Kitchen
                </span>
              </div>

              <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
                Order Details
              </h1>

              <p className="mt-2 text-sm text-[#9CA3AF]">
                Order #
                <span className="ml-1 font-semibold text-gray-200">
                  {order._id.slice(-8).toUpperCase()}
                </span>
              </p>
            </div>

            {/* Status */}
            <div
              className="inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold"
              style={{
                backgroundColor: currentStatus.bg,
                color: currentStatus.text,
                borderColor: currentStatus.border,
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor: currentStatus.dot,
                }}
              />

              {order.status}
            </div>
          </div>
        </div>

        {/* =====================================================
            DIGITAL ORDER NOTICE
        ===================================================== */}

        {isDigitalOnly && (
          <div className="mb-8 rounded-2xl border border-[#E59819]/30 bg-[#E59819]/15 text-[#E59819] p-5 sm:p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#171717] text-[#E59819]">
                <FiDownload size={23} />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <FiSun
                    size={14}
                    className="text-[#C6A548]"
                  />

                  <h2 className="text-lg font-bold text-white">
                    Digital Order
                  </h2>
                </div>

                <p className="mt-2 text-sm leading-6 text-[#9CA3AF]">
                  This order contains digital product(s), so no
                  physical delivery address is required.
                </p>

                <p className="mt-2 text-sm font-semibold text-gray-300">
                  Your digital product will be delivered according
                  to the order confirmation process.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================
            MAIN GRID
        ===================================================== */}

        <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)]">

          {/* ===================================================
              LEFT COLUMN
          =================================================== */}

          <div className="space-y-8">

            {/* =================================================
                ORDERED PRODUCTS
            ================================================= */}

            <div className="rounded-2xl border border-white/10 bg-[#171717]">
              <div className="border-b border-white/[0.08] px-6 py-5 sm:px-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E59819]/15 text-[#E59819] text-[#E59819]">
                    <FiShoppingBag size={18} />
                  </div>

                  <div>
                    <h2 className="font-display text-xl font-bold text-white">
                      Ordered Products
                    </h2>

                    <p className="mt-0.5 text-xs text-[#9CA3AF]">
                      {order.items.length}{" "}
                      {order.items.length === 1
                        ? "item"
                        : "items"}{" "}
                      in this order
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <div className="space-y-7">
                  {order.items.map((item, index) => {
                    const product = item.product;

                    const image =
                      product?.images?.[0]?.url ||
                      item.image ||
                      "https://placehold.co/120";

                    const name =
                      product?.name ||
                      item.name ||
                      "Product";

                    const slug = product?.slug;

                    const productType =
                      product?.productType ||
                      "PHYSICAL";

                    const isDigital =
                      productType === "DIGITAL";

                    const digitalFileType =
                      product?.digitalProduct?.fileType;

                    const digitalFileName =
                      product?.digitalProduct?.fileName;

                    const digitalFileSize =
                      product?.digitalProduct?.fileSize;

                    return (
                      <div
                        key={
                          product?._id ||
                          `${item.name}-${index}`
                        }
                        className="
                          flex
                          flex-col
                          gap-5
                          border-b
                          border-white/[0.08]
                          pb-7
                          last:border-0
                          last:pb-0
                          md:flex-row
                          md:items-start
                        "
                      >
                        {/* Image */}
                        <div className="relative shrink-0">
                          <div className="h-24 w-24 overflow-hidden rounded-xl border border-white/10 bg-[#242424]">
                            <img
                              src={image}
                              alt={name}
                              className="h-full w-full object-cover"
                            />
                          </div>

                          {isDigital && (
                            <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#E59819] text-black text-white shadow-sm">
                              <FiDownload size={14} />
                            </div>
                          )}
                        </div>

                        {/* Product Details */}
                        <div className="min-w-0 flex-1">
                          {slug ? (
                            <Link
                              to={`/product/${slug}`}
                              className="font-display text-lg font-bold text-white transition hover:text-[#E59819]"
                            >
                              {name}
                            </Link>
                          ) : (
                            <h3 className="font-display text-lg font-bold text-white">
                              {name}
                            </h3>
                          )}

                          {/* Product Type */}
                          <div className="mt-2">
                            {isDigital ? (
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E59819]/30 bg-[#E59819]/15 text-[#E59819] px-3 py-1 text-[11px] font-semibold text-gray-300">
                                <FiDownload size={12} />
                                Digital Product
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#202020] px-3 py-1 text-[11px] font-semibold text-gray-300">
                                <FiPackage size={12} />
                                Physical Product
                              </span>
                            )}
                          </div>

                          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#9CA3AF]">
                            <span>
                              Quantity:{" "}
                              <strong className="text-gray-200">
                                {item.quantity}
                              </strong>
                            </span>

                            <span>
                              Unit Price:{" "}
                              <strong className="text-gray-200">
                                ₹
                                {item.price.toLocaleString(
                                  "en-IN"
                                )}
                              </strong>
                            </span>
                          </div>

                          {/* Digital File Information */}
                          {isDigital && (
                            <div className="mt-4 rounded-xl border border-white/10 bg-[#202020] p-4">
                              <div className="mb-2 flex items-center gap-2">
                                <FiDownload
                                  size={14}
                                  className="text-[#E59819]"
                                />

                                <span className="text-xs font-semibold uppercase tracking-wider text-gray-300">
                                  Digital File
                                </span>
                              </div>

                              <div className="grid gap-2 sm:grid-cols-2">
                                {digitalFileType && (
                                  <p className="text-xs text-[#9CA3AF]">
                                    File Type:{" "}
                                    <span className="font-semibold text-gray-200">
                                      {digitalFileType}
                                    </span>
                                  </p>
                                )}

                                {digitalFileName && (
                                  <p className="break-all text-xs text-[#9CA3AF]">
                                    File:{" "}
                                    <span className="font-semibold text-gray-200">
                                      {digitalFileName}
                                    </span>
                                  </p>
                                )}

                                {digitalFileSize &&
                                  digitalFileSize > 0 && (
                                    <p className="text-xs text-[#9CA3AF]">
                                      Size:{" "}
                                      <span className="font-semibold text-gray-200">
                                        {formatFileSize(
                                          digitalFileSize
                                        )}
                                      </span>
                                    </p>
                                  )}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Item Total */}
                        <div className="shrink-0 md:text-right">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                            Total
                          </p>

                          <h4 className="mt-1 text-lg font-bold text-white">
                            ₹
                            {item.subtotal.toLocaleString(
                              "en-IN"
                            )}
                          </h4>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* =================================================
                DELHIVERY TRACKING
            ================================================= */}

            {!isDigitalOnly && order.delhivery?.waybill && (
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#171717]">
                <div className="flex flex-col gap-4 border-b border-white/[0.08] px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E59819]/15 text-[#E59819]">
                      <FiTruck size={19} />
                    </div>
                    <div>
                      <h2 className="font-display text-xl font-bold text-white">
                        Shipment Tracking
                      </h2>
                      <p className="mt-1 text-xs text-[#9CA3AF]">
                        Live shipment updates powered by Delhivery
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => loadTracking(order._id)}
                    disabled={trackingLoading}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#242424] px-4 py-2.5 text-xs font-semibold text-white transition hover:border-[#E59819]/50 hover:text-[#E59819] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <FiTruck size={14} className={trackingLoading ? "animate-pulse" : ""} />
                    {trackingLoading ? "Refreshing..." : "Refresh Tracking"}
                  </button>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="mb-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-white/10 bg-[#202020] p-4">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                        AWB / Waybill Number
                      </p>
                      <p className="mt-2 break-all text-base font-bold tracking-wide text-[#E59819]">
                        {order.delhivery.waybill}
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-[#202020] p-4">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                        Shipment Status
                      </p>
                      <p className="mt-2 text-base font-bold text-white">
                        {trackingResponse?.shipmentStatus ||
                          order.delhivery.status ||
                          "Manifested"}
                      </p>
                    </div>
                  </div>

                  {trackingError && (
                    <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                      {trackingError}
                    </div>
                  )}

                  {trackingLoading && !trackingResponse && (
                    <div className="py-8 text-center text-sm text-[#9CA3AF]">
                      Fetching latest shipment updates...
                    </div>
                  )}

                  {(() => {
                    const scans = getTrackingScans(
                      trackingResponse,
                      order.delhivery?.trackingHistory
                    );

                    if (!scans.length) {
                      return (
                        <div className="rounded-xl border border-dashed border-white/10 bg-[#202020]/60 px-5 py-8 text-center">
                          <FiPackage size={25} className="mx-auto mb-3 text-[#E59819]" />
                          <p className="text-sm font-semibold text-white">
                            {trackingResponse
                              ? "No scan updates available yet"
                              : "Shipment manifested"}
                          </p>
                          <p className="mt-2 text-xs leading-5 text-[#9CA3AF]">
                            Tracking events will appear here once Delhivery scans the shipment.
                          </p>
                        </div>
                      );
                    }

                    return (
                      <div>
                        <div className="mb-4 flex items-center justify-between">
                          <h3 className="text-sm font-semibold text-white">
                            Tracking History
                          </h3>
                          <span className="text-xs text-[#9CA3AF]">
                            {scans.length} {scans.length === 1 ? "update" : "updates"}
                          </span>
                        </div>

                        <div className="relative ml-2 space-y-0">
                          {scans.map((scan: DelhiveryScan, index: number) => (
                            <div
                              key={`${getScanDate(scan)}-${index}`}
                              className="relative flex gap-4 pb-6 last:pb-0"
                            >
                              <div className="relative flex w-4 shrink-0 justify-center">
                                {index !== scans.length - 1 && (
                                  <span className="absolute top-3 h-full w-px bg-white/10" />
                                )}
                                <span
                                  className={`relative z-10 mt-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-[#171717] ${
                                    index === 0
                                      ? "bg-[#E59819]"
                                      : "bg-neutral-600"
                                  }`}
                                />
                              </div>

                              <div className="min-w-0 flex-1 rounded-xl border border-white/[0.07] bg-[#202020] p-4">
                                <p className="text-sm font-semibold text-white">
                                  {getScanDescription(scan)}
                                </p>

                                {getScanLocation(scan) && (
                                  <p className="mt-2 flex items-center gap-1.5 text-xs text-[#B8B8B8]">
                                    <FiMapPin size={12} className="shrink-0 text-[#E59819]" />
                                    {getScanLocation(scan)}
                                  </p>
                                )}

                                {getScanDate(scan) && (
                                  <p className="mt-2 text-[11px] text-[#858585]">
                                    {getScanDate(scan)}
                                  </p>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })()}

                  <div className="mt-6 border-t border-white/[0.08] pt-4 text-[11px] text-[#777]">
                    {order.delhivery.lastTrackedAt
                      ? `Last synced: ${new Date(order.delhivery.lastTrackedAt).toLocaleString("en-IN")}`
                      : "Tracking information is synced when refreshed."}
                  </div>
                </div>
              </div>
            )}

            {!isDigitalOnly && !order.delhivery?.waybill && (
              <div className="rounded-2xl border border-white/10 bg-[#171717] p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#202020] text-[#9CA3AF]">
                    <FiTruck size={18} />
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-bold text-white">
                      Shipment Tracking
                    </h2>
                    <p className="mt-1 text-xs text-[#9CA3AF]">
                      Tracking details will be available after your order is dispatched.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* =================================================
                SHIPPING ADDRESS
            ================================================= */}

            {!isDigitalOnly && order.shippingAddress ? (
              <div className="rounded-2xl border border-white/10 bg-[#171717]">
                <div className="border-b border-white/[0.08] px-6 py-5 sm:px-8">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E59819]/15 text-[#E59819] text-[#E59819]">
                      <FiMapPin size={18} />
                    </div>

                    <div>
                      <h2 className="font-display text-xl font-bold text-white">
                        Shipping Address
                      </h2>

                      <p className="mt-0.5 text-xs text-[#9CA3AF]">
                        Delivery information for this order
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-x-8 gap-y-4 p-6 sm:grid-cols-2 sm:p-8">
                  {order.shippingAddress.name && (
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                        Name
                      </p>

                      <p className="mt-1 text-sm font-semibold text-gray-200">
                        {order.shippingAddress.name}
                      </p>
                    </div>
                  )}

                  {order.shippingAddress.phone && (
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                        Phone
                      </p>

                      <p className="mt-1 text-sm font-semibold text-gray-200">
                        {order.shippingAddress.phone}
                      </p>
                    </div>
                  )}

                  {order.shippingAddress.email && (
                    <div className="sm:col-span-2">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                        Email
                      </p>

                      <p className="mt-1 break-all text-sm font-semibold text-gray-200">
                        {order.shippingAddress.email}
                      </p>
                    </div>
                  )}

                  {order.shippingAddress.address && (
                    <div className="sm:col-span-2">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                        Address
                      </p>

                      <p className="mt-1 text-sm leading-6 text-gray-200">
                        {order.shippingAddress.address}
                      </p>
                    </div>
                  )}

                  {order.shippingAddress.landmark && (
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                        Landmark
                      </p>

                      <p className="mt-1 text-sm text-gray-200">
                        {order.shippingAddress.landmark}
                      </p>
                    </div>
                  )}

                  {(order.shippingAddress.city ||
                    order.shippingAddress.state ||
                    order.shippingAddress.pincode) && (
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                        Location
                      </p>

                      <p className="mt-1 text-sm text-gray-200">
                        {order.shippingAddress.city}

                        {order.shippingAddress.city &&
                          order.shippingAddress.state &&
                          ", "}

                        {order.shippingAddress.state}

                        {(order.shippingAddress.city ||
                          order.shippingAddress.state) &&
                          order.shippingAddress.pincode &&
                          " - "}

                        {order.shippingAddress.pincode}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ) : isDigitalOnly ? (
              <div className="rounded-2xl border border-[#E59819]/30 bg-[#E59819]/15 text-[#E59819] p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#171717] text-[#E59819]">
                    <FiDownload size={23} />
                  </div>

                  <div>
                    <h2 className="font-display text-xl font-bold text-white">
                      Digital Delivery
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-[#9CA3AF]">
                      No shipping address was required for this
                      digital-only order.
                    </p>

                    <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-gray-300">
                      <FiCheck size={14} />
                      Digital delivery applies to this order.
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-white/10 bg-[#171717] p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-white">
                  Shipping Address
                </h2>

                <p className="mt-3 text-sm text-[#9CA3AF]">
                  No shipping address was recorded for this order.
                </p>
              </div>
            )}
          </div>

          {/* ===================================================
              RIGHT COLUMN
          =================================================== */}

          <div className="space-y-6">

            {/* =================================================
                ORDER SUMMARY
            ================================================= */}

            <div className="rounded-2xl border border-white/10 bg-[#171717]">
              <div className="border-b border-white/[0.08] px-6 py-5">
                <h2 className="font-display text-xl font-bold text-white">
                  Order Summary
                </h2>
              </div>

              <div className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#9CA3AF]">
                      Subtotal
                    </span>

                    <span className="font-medium text-gray-200">
                      ₹
                      {order.subtotal.toLocaleString(
                        "en-IN"
                      )}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#9CA3AF]">
                      Shipping
                    </span>

                    <span
                      className={
                        order.shippingCharge === 0
                          ? "font-semibold text-[#E59819]"
                          : "font-medium text-gray-200"
                      }
                    >
                      {order.shippingCharge === 0
                        ? "FREE"
                        : `₹${order.shippingCharge.toLocaleString(
                            "en-IN"
                          )}`}
                    </span>
                  </div>

                  <div className="border-t border-white/[0.08] pt-4">
                    <div className="flex items-end justify-between gap-4">
                      <span className="font-semibold text-white">
                        Grand Total
                      </span>

                      <span className="text-2xl font-bold text-white">
                        ₹
                        {order.total.toLocaleString(
                          "en-IN"
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* =================================================
                PAYMENT METHOD
            ================================================= */}

            <div className="rounded-2xl border border-white/10 bg-[#171717] p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E59819]/15 text-[#E59819] text-[#E59819]">
                  <FiCreditCard size={17} />
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                    Payment Method
                  </p>

                  <p className="mt-1 text-sm font-semibold text-white">
                    {order.paymentMethod}
                  </p>
                </div>
              </div>
            </div>

            {/* =================================================
                ORDER DATE
            ================================================= */}

            <div className="rounded-2xl border border-white/10 bg-[#171717] p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2A251B] text-[#C6A548]">
                  <FiCalendar size={17} />
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                    Ordered On
                  </p>

                  <p className="mt-1 text-sm font-semibold text-white">
                    {new Date(
                      order.createdAt
                    ).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            {/* =================================================
                DELIVERY STATUS
            ================================================= */}

            <div className="rounded-2xl border border-white/10 bg-[#202020] p-6">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#171717] text-[#E59819]">
                  <FiTruck size={17} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    Order Status
                  </p>

                  <p className="mt-1 text-xs leading-5 text-[#9CA3AF]">
                    Your order is currently{" "}
                    <span className="font-semibold text-gray-300">
                      {order.status.toLowerCase()}
                    </span>
                    .
                  </p>
                </div>
              </div>
            </div>

            {/* =================================================
                ACTIONS
            ================================================= */}

            <div className="space-y-3">
              <button
                type="button"
                onClick={downloadInvoice}
                disabled={invoiceLoading}
                className="
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                  border-white/15
                  bg-[#171717]
                  py-3.5
                  text-sm
                  font-semibold
                  text-white
                  transition-all
                  hover:border-[#A6B57A]
                  hover:bg-[#E59819]/15 text-[#E59819]
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >
                <FiDownload size={16} />

                {invoiceLoading
                  ? "Preparing Invoice..."
                  : "Download Invoice"}
              </button>

              <Link
                to="/shop"
                className="
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-[#E59819] text-black
                  py-3.5
                  text-sm
                  font-semibold
                  text-white
                  transition-all
                  hover:bg-[#C47D12]
                  hover:shadow-md
                "
              >
                <FiShoppingBag size={16} />
                Shop Again
              </Link>

              <Link
                to="/profile/orders"
                className="
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                  border-white/10
                  bg-[#171717]
                  py-3.5
                  text-sm
                  font-semibold
                  text-gray-200
                  transition-all
                  hover:bg-[#202020]
                  hover:text-white
                "
              >
                <FiArrowLeft size={16} />
                Back to Orders
              </Link>
            </div>

            {/* Natural Accent */}
            <div className="flex items-center justify-center gap-3 pt-2">
              <span className="h-px w-10 bg-[#E4E2D5]" />

              <FiSun
                size={14}
                className="text-[#C6A548]"
              />

              <span className="h-px w-10 bg-[#E4E2D5]" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default OrderDetails;
