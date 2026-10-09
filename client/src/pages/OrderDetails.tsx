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
    bg: "#FFF7DD",
    text: "#8A6A18",
    border: "#EBD99B",
    dot: "#C6A548",
  },

  CONFIRMED: {
    bg: "#EEF5EA",
    text: "#4D683B",
    border: "#C8D8B9",
    dot: "#6C7E32",
  },

  PROCESSING: {
    bg: "#F0F4E8",
    text: "#536A3F",
    border: "#CCD8BF",
    dot: "#7B9455",
  },

  PACKED: {
    bg: "#FFF3E5",
    text: "#8B6240",
    border: "#E8CFAE",
    dot: "#B77B42",
  },

  SHIPPED: {
    bg: "#EDF3F1",
    text: "#42665B",
    border: "#C4D8D2",
    dot: "#4F806F",
  },

  DELIVERED: {
    bg: "#EEF7ED",
    text: "#42663C",
    border: "#C4DDBD",
    dot: "#5E8B52",
  },

  CANCELLED: {
    bg: "#FFF1EE",
    text: "#945342",
    border: "#E7C6BD",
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
   COMPONENT
============================================================ */

const OrderDetails = () => {
  const { id } = useParams<{ id: string }>();

  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState<Order | null>(null);
  const [invoiceLoading, setInvoiceLoading] = useState(false);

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
     DOWNLOAD INVOICE
  ========================================================== */

  const downloadInvoice = async () => {
    if (!order || invoiceLoading) return;

    try {
      setInvoiceLoading(true);

      const response = await api.get(
        `/orders/${order._id}/invoice`,
        {
          responseType: "blob",
        }
      );

      const url = window.URL.createObjectURL(
        new Blob([response.data])
      );

      const link = document.createElement("a");

      link.href = url;
      link.download = `Invoice-${order._id.slice(-8)}.pdf`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);

      toast.success("Invoice downloaded successfully.");
    } catch (err) {
      console.error(err);
      toast.error("Unable to download invoice.");
    } finally {
      setInvoiceLoading(false);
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
      <main className="min-h-screen bg-[#FFFDF5]">
        <div className="container mx-auto px-4 pb-20 pt-28 md:pt-36">
          <div className="mx-auto max-w-md text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F5F8EA] text-[#6C7E32]">
              <FiSun
                size={28}
                className="animate-pulse"
              />
            </div>

            <h1 className="mt-6 font-display text-2xl font-bold text-[#294536]">
              Loading Your Order
            </h1>

            <p className="mt-2 text-sm text-[#737A70]">
              Please wait while we retrieve your order details.
            </p>

            <div className="mx-auto mt-6 h-1.5 w-40 overflow-hidden rounded-full bg-[#E8E7DC]">
              <div className="h-full w-1/2 animate-pulse rounded-full bg-[#6C7E32]" />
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
      <main className="min-h-screen bg-[#FFFDF5]">
        <div className="container mx-auto px-4 pb-20 pt-28 md:pt-36">
          <div className="mx-auto max-w-lg rounded-2xl border border-[#E4E2D5] bg-white px-6 py-12 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF3C9] text-[#C6A548]">
              <FiPackage size={28} />
            </div>

            <h1 className="mt-6 font-display text-2xl font-bold text-[#294536]">
              Order Not Found
            </h1>

            <p className="mt-3 text-sm leading-6 text-[#737A70]">
              We couldn't find the order you're looking for.
              Please check your order history and try again.
            </p>

            <Link
              to="/profile/orders"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#294536] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#385C47]"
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
      bg: "#F4F4EF",
      text: "#60665D",
      border: "#DCDDD4",
      dot: "#858B7E",
    };

  return (
    <main className="min-h-screen bg-[#FFFDF5]">
      <section className="container mx-auto px-4 pb-16 pt-24 md:pb-20 md:pt-32">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="mb-8">
          <Link
            to="/profile/orders"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#6C7E32] transition hover:text-[#294536]"
          >
            <FiArrowLeft size={16} />
            Back to Orders
          </Link>

          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6C7E32]">
                  Order Details
                </span>

                <span className="h-1 w-1 rounded-full bg-[#C6A548]" />

                <span className="text-xs text-[#858B7E]">
                  WellDigit
                </span>
              </div>

              <h1 className="font-display text-3xl font-bold text-[#294536] sm:text-4xl">
                Order Details
              </h1>

              <p className="mt-2 text-sm text-[#737A70]">
                Order #
                <span className="ml-1 font-semibold text-[#4E5A4F]">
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
          <div className="mb-8 rounded-2xl border border-[#D8E1C8] bg-[#F5F8EA] p-5 sm:p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#6C7E32]">
                <FiDownload size={23} />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <FiSun
                    size={14}
                    className="text-[#C6A548]"
                  />

                  <h2 className="text-lg font-bold text-[#294536]">
                    Digital Order
                  </h2>
                </div>

                <p className="mt-2 text-sm leading-6 text-[#737A70]">
                  This order contains digital product(s), so no
                  physical delivery address is required.
                </p>

                <p className="mt-2 text-sm font-semibold text-[#5A713F]">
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

            <div className="rounded-2xl border border-[#E4E2D5] bg-white">
              <div className="border-b border-[#E8E7DC] px-6 py-5 sm:px-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F8EA] text-[#6C7E32]">
                    <FiShoppingBag size={18} />
                  </div>

                  <div>
                    <h2 className="font-display text-xl font-bold text-[#294536]">
                      Ordered Products
                    </h2>

                    <p className="mt-0.5 text-xs text-[#858B7E]">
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
                          border-[#E8E7DC]
                          pb-7
                          last:border-0
                          last:pb-0
                          md:flex-row
                          md:items-start
                        "
                      >
                        {/* Image */}
                        <div className="relative shrink-0">
                          <div className="h-24 w-24 overflow-hidden rounded-xl border border-[#E4E2D5] bg-[#F5F6ED]">
                            <img
                              src={image}
                              alt={name}
                              className="h-full w-full object-cover"
                            />
                          </div>

                          {isDigital && (
                            <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#294536] text-white shadow-sm">
                              <FiDownload size={14} />
                            </div>
                          )}
                        </div>

                        {/* Product Details */}
                        <div className="min-w-0 flex-1">
                          {slug ? (
                            <Link
                              to={`/product/${slug}`}
                              className="font-display text-lg font-bold text-[#294536] transition hover:text-[#6C7E32]"
                            >
                              {name}
                            </Link>
                          ) : (
                            <h3 className="font-display text-lg font-bold text-[#294536]">
                              {name}
                            </h3>
                          )}

                          {/* Product Type */}
                          <div className="mt-2">
                            {isDigital ? (
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D5E0C7] bg-[#F5F8EA] px-3 py-1 text-[11px] font-semibold text-[#5B713F]">
                                <FiDownload size={12} />
                                Digital Product
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E3D9] bg-[#FAFBF6] px-3 py-1 text-[11px] font-semibold text-[#6F756A]">
                                <FiPackage size={12} />
                                Physical Product
                              </span>
                            )}
                          </div>

                          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#858B7E]">
                            <span>
                              Quantity:{" "}
                              <strong className="text-[#4E5A4F]">
                                {item.quantity}
                              </strong>
                            </span>

                            <span>
                              Unit Price:{" "}
                              <strong className="text-[#4E5A4F]">
                                ₹
                                {item.price.toLocaleString(
                                  "en-IN"
                                )}
                              </strong>
                            </span>
                          </div>

                          {/* Digital File Information */}
                          {isDigital && (
                            <div className="mt-4 rounded-xl border border-[#E1E7D7] bg-[#FAFBF6] p-4">
                              <div className="mb-2 flex items-center gap-2">
                                <FiDownload
                                  size={14}
                                  className="text-[#6C7E32]"
                                />

                                <span className="text-xs font-semibold uppercase tracking-wider text-[#5B713F]">
                                  Digital File
                                </span>
                              </div>

                              <div className="grid gap-2 sm:grid-cols-2">
                                {digitalFileType && (
                                  <p className="text-xs text-[#737A70]">
                                    File Type:{" "}
                                    <span className="font-semibold text-[#4E5A4F]">
                                      {digitalFileType}
                                    </span>
                                  </p>
                                )}

                                {digitalFileName && (
                                  <p className="break-all text-xs text-[#737A70]">
                                    File:{" "}
                                    <span className="font-semibold text-[#4E5A4F]">
                                      {digitalFileName}
                                    </span>
                                  </p>
                                )}

                                {digitalFileSize &&
                                  digitalFileSize > 0 && (
                                    <p className="text-xs text-[#737A70]">
                                      Size:{" "}
                                      <span className="font-semibold text-[#4E5A4F]">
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
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858B7E]">
                            Total
                          </p>

                          <h4 className="mt-1 text-lg font-bold text-[#294536]">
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
                SHIPPING ADDRESS
            ================================================= */}

            {!isDigitalOnly && order.shippingAddress ? (
              <div className="rounded-2xl border border-[#E4E2D5] bg-white">
                <div className="border-b border-[#E8E7DC] px-6 py-5 sm:px-8">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F8EA] text-[#6C7E32]">
                      <FiMapPin size={18} />
                    </div>

                    <div>
                      <h2 className="font-display text-xl font-bold text-[#294536]">
                        Shipping Address
                      </h2>

                      <p className="mt-0.5 text-xs text-[#858B7E]">
                        Delivery information for this order
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-x-8 gap-y-4 p-6 sm:grid-cols-2 sm:p-8">
                  {order.shippingAddress.name && (
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858B7E]">
                        Name
                      </p>

                      <p className="mt-1 text-sm font-semibold text-[#4E5A4F]">
                        {order.shippingAddress.name}
                      </p>
                    </div>
                  )}

                  {order.shippingAddress.phone && (
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858B7E]">
                        Phone
                      </p>

                      <p className="mt-1 text-sm font-semibold text-[#4E5A4F]">
                        {order.shippingAddress.phone}
                      </p>
                    </div>
                  )}

                  {order.shippingAddress.email && (
                    <div className="sm:col-span-2">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858B7E]">
                        Email
                      </p>

                      <p className="mt-1 break-all text-sm font-semibold text-[#4E5A4F]">
                        {order.shippingAddress.email}
                      </p>
                    </div>
                  )}

                  {order.shippingAddress.address && (
                    <div className="sm:col-span-2">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858B7E]">
                        Address
                      </p>

                      <p className="mt-1 text-sm leading-6 text-[#4E5A4F]">
                        {order.shippingAddress.address}
                      </p>
                    </div>
                  )}

                  {order.shippingAddress.landmark && (
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858B7E]">
                        Landmark
                      </p>

                      <p className="mt-1 text-sm text-[#4E5A4F]">
                        {order.shippingAddress.landmark}
                      </p>
                    </div>
                  )}

                  {(order.shippingAddress.city ||
                    order.shippingAddress.state ||
                    order.shippingAddress.pincode) && (
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858B7E]">
                        Location
                      </p>

                      <p className="mt-1 text-sm text-[#4E5A4F]">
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
              <div className="rounded-2xl border border-[#D8E1C8] bg-[#F5F8EA] p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#6C7E32]">
                    <FiDownload size={23} />
                  </div>

                  <div>
                    <h2 className="font-display text-xl font-bold text-[#294536]">
                      Digital Delivery
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-[#737A70]">
                      No shipping address was required for this
                      digital-only order.
                    </p>

                    <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-[#5B713F]">
                      <FiCheck size={14} />
                      Digital delivery applies to this order.
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-[#E4E2D5] bg-white p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-[#294536]">
                  Shipping Address
                </h2>

                <p className="mt-3 text-sm text-[#737A70]">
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

            <div className="rounded-2xl border border-[#E4E2D5] bg-white">
              <div className="border-b border-[#E8E7DC] px-6 py-5">
                <h2 className="font-display text-xl font-bold text-[#294536]">
                  Order Summary
                </h2>
              </div>

              <div className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#737A70]">
                      Subtotal
                    </span>

                    <span className="font-medium text-[#4E5A4F]">
                      ₹
                      {order.subtotal.toLocaleString(
                        "en-IN"
                      )}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#737A70]">
                      Shipping
                    </span>

                    <span
                      className={
                        order.shippingCharge === 0
                          ? "font-semibold text-[#6C7E32]"
                          : "font-medium text-[#4E5A4F]"
                      }
                    >
                      {order.shippingCharge === 0
                        ? "FREE"
                        : `₹${order.shippingCharge.toLocaleString(
                            "en-IN"
                          )}`}
                    </span>
                  </div>

                  <div className="border-t border-[#E8E7DC] pt-4">
                    <div className="flex items-end justify-between gap-4">
                      <span className="font-semibold text-[#294536]">
                        Grand Total
                      </span>

                      <span className="text-2xl font-bold text-[#294536]">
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

            <div className="rounded-2xl border border-[#E4E2D5] bg-white p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F8EA] text-[#6C7E32]">
                  <FiCreditCard size={17} />
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858B7E]">
                    Payment Method
                  </p>

                  <p className="mt-1 text-sm font-semibold text-[#294536]">
                    {order.paymentMethod}
                  </p>
                </div>
              </div>
            </div>

            {/* =================================================
                ORDER DATE
            ================================================= */}

            <div className="rounded-2xl border border-[#E4E2D5] bg-white p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF3C9] text-[#C6A548]">
                  <FiCalendar size={17} />
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858B7E]">
                    Ordered On
                  </p>

                  <p className="mt-1 text-sm font-semibold text-[#294536]">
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

            <div className="rounded-2xl border border-[#E4E2D5] bg-[#FAFBF6] p-6">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#6C7E32]">
                  <FiTruck size={17} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#294536]">
                    Order Status
                  </p>

                  <p className="mt-1 text-xs leading-5 text-[#737A70]">
                    Your order is currently{" "}
                    <span className="font-semibold text-[#5B713F]">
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
                  border-[#D9DCCF]
                  bg-white
                  py-3.5
                  text-sm
                  font-semibold
                  text-[#294536]
                  transition-all
                  hover:border-[#A6B57A]
                  hover:bg-[#F5F8EA]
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
                  bg-[#294536]
                  py-3.5
                  text-sm
                  font-semibold
                  text-white
                  transition-all
                  hover:bg-[#385C47]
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
                  border-[#E4E2D5]
                  bg-white
                  py-3.5
                  text-sm
                  font-semibold
                  text-[#4E5A4F]
                  transition-all
                  hover:bg-[#FAFBF6]
                  hover:text-[#294536]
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
