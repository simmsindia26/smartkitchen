import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiPackage,
  FiShoppingBag,
  FiArrowRight,
  FiSun,
  FiCalendar,
  FiCheck,
  FiDownload,
} from "react-icons/fi";
import { toast } from "sonner";

import api from "../services/api";

interface Order {
  _id: string;

  items: {
    product: {
      _id: string;
      name: string;
      slug: string;
      images: {
        url: string;
      }[];
      productType?: "PHYSICAL" | "DIGITAL";
    };

    quantity: number;

    price: number;
  }[];

  status:
    | "PENDING"
    | "CONFIRMED"
    | "PROCESSING"
    | "SHIPPED"
    | "DELIVERED"
    | "CANCELLED";

  total: number;

  createdAt: string;
}

/* ============================================================
   STATUS STYLES
============================================================ */

const statusStyles: Record<
  Order["status"],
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
   COMPONENT
============================================================ */

const MyOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  /* ==========================================================
     LOAD ORDERS
  ========================================================== */

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);

      const res = await api.get("/orders/my-orders");

      setOrders(res.data.data || []);
    } catch (err: any) {
      console.error(err.response?.data);

      toast.error("Unable to load orders.");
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
        <section className="container mx-auto px-4 pb-20 pt-28 md:pt-36">
          <div className="mx-auto max-w-md text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F5F8EA] text-[#6C7E32]">
              <FiSun
                size={28}
                className="animate-pulse"
              />
            </div>

            <h1 className="mt-6 font-display text-2xl font-bold text-[#294536]">
              Loading Your Orders
            </h1>

            <p className="mt-2 text-sm text-[#737A70]">
              Please wait while we retrieve your order history.
            </p>

            <div className="mx-auto mt-6 h-1.5 w-40 overflow-hidden rounded-full bg-[#E8E7DC]">
              <div className="h-full w-1/2 animate-pulse rounded-full bg-[#6C7E32]" />
            </div>
          </div>
        </section>
      </main>
    );
  }

  /* ==========================================================
     EMPTY STATE
  ========================================================== */

  if (orders.length === 0) {
    return (
      <main className="min-h-screen bg-[#FFFDF5]">
        <section className="container mx-auto px-4 pb-20 pt-24 md:pt-32">
          <div className="mx-auto max-w-xl rounded-2xl border border-[#E4E2D5] bg-white px-6 py-16 text-center sm:px-10">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#F5F8EA] text-[#6C7E32]">
              <FiPackage size={34} />
            </div>

            <div className="mt-6 flex items-center justify-center gap-2">
              <span className="h-px w-8 bg-[#E4E2D5]" />

              <FiSun
                size={14}
                className="text-[#C6A548]"
              />

              <span className="h-px w-8 bg-[#E4E2D5]" />
            </div>

            <h2 className="mt-5 font-display text-3xl font-bold text-[#294536]">
              No Orders Yet
            </h2>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#737A70]">
              You haven't placed any orders yet. Explore our collection
              and discover something natural for your wellness journey.
            </p>

            <Link
              to="/shop"
              className="
                mt-8
                inline-flex
                items-center
                gap-2
                rounded-xl
                bg-[#294536]
                px-7
                py-3.5
                text-sm
                font-semibold
                text-white
                transition-all
                hover:bg-[#385C47]
                hover:shadow-md
              "
            >
              <FiShoppingBag size={17} />
              Continue Shopping
            </Link>
          </div>
        </section>
      </main>
    );
  }

  /* ==========================================================
     MAIN
  ========================================================== */

  return (
    <main className="min-h-screen bg-[#FFFDF5]">
      <section className="container mx-auto px-4 pb-16 pt-24 md:pb-20 md:pt-32">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="mb-9">
          <div className="mb-3 flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6C7E32]">
              Account
            </span>

            <span className="h-1 w-1 rounded-full bg-[#C6A548]" />

            <span className="text-xs text-[#858B7E]">
              Order History
            </span>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-3xl font-bold text-[#294536] sm:text-4xl">
                My Orders
              </h1>

              <p className="mt-2 text-sm leading-6 text-[#737A70]">
                Track and manage all your WellDigit orders in one place.
              </p>
            </div>

            {/* Order Count */}
            <div className="flex w-fit items-center gap-2 rounded-full border border-[#E4E2D5] bg-white px-4 py-2">
              <FiPackage
                size={15}
                className="text-[#6C7E32]"
              />

              <span className="text-xs font-semibold text-[#4E5A4F]">
                {orders.length}{" "}
                {orders.length === 1 ? "Order" : "Orders"}
              </span>
            </div>
          </div>

          <div className="mt-5 h-1 w-16 rounded-full bg-[#C6A548]" />
        </div>

        {/* =====================================================
            ORDER LIST
        ===================================================== */}

        <div className="space-y-7">
          {orders.map((order) => {
            const status = statusStyles[order.status];

            return (
              <article
                key={order._id}
                className="
                  overflow-hidden
                  rounded-2xl
                  border
                  border-[#E4E2D5]
                  bg-white
                  transition-all
                  duration-200
                  hover:border-[#C8D0B2]
                "
              >
                {/* =============================================
                    ORDER HEADER
                ============================================= */}

                <div className="border-b border-[#E8E7DC] bg-[#FAFBF6] px-5 py-5 sm:px-6">
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:items-center">

                    {/* Order ID */}
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#858B7E]">
                        Order ID
                      </p>

                      <p className="mt-1.5 text-sm font-bold text-[#294536]">
                        #{order._id.slice(-8).toUpperCase()}
                      </p>
                    </div>

                    {/* Date */}
                    <div>
                      <div className="flex items-center gap-1.5">
                        <FiCalendar
                          size={13}
                          className="text-[#6C7E32]"
                        />

                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#858B7E]">
                          Ordered On
                        </p>
                      </div>

                      <p className="mt-1.5 text-sm font-medium text-[#4E5A4F]">
                        {new Date(
                          order.createdAt
                        ).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>

                    {/* Total */}
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#858B7E]">
                        Total
                      </p>

                      <p className="mt-1 text-lg font-bold text-[#294536]">
                        ₹
                        {order.total.toLocaleString("en-IN")}
                      </p>
                    </div>

                    {/* Status */}
                    <div className="sm:col-span-2 lg:col-span-1 lg:flex lg:justify-end">
                      <span
                        className="inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold"
                        style={{
                          backgroundColor: status.bg,
                          color: status.text,
                          borderColor: status.border,
                        }}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{
                            backgroundColor: status.dot,
                          }}
                        />

                        {order.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* =============================================
                    ORDER ITEMS
                ============================================= */}

                <div className="p-5 sm:p-6">
                  <div className="space-y-5">
                    {order.items.map((item, index) => {
                      const isDigital =
                        item.product?.productType === "DIGITAL";

                      return (
                        <div
                          key={
                            item.product?._id ||
                            `${order._id}-${index}`
                          }
                          className="
                            flex
                            flex-col
                            gap-4
                            border-b
                            border-[#E8E7DC]
                            pb-5
                            last:border-0
                            last:pb-0
                            sm:flex-row
                            sm:items-center
                          "
                        >
                          {/* Image */}
                          <div className="relative shrink-0">
                            <div className="h-20 w-20 overflow-hidden rounded-xl border border-[#E4E2D5] bg-[#F5F6ED] sm:h-24 sm:w-24">
                              <img
                                src={
                                  item.product?.images?.[0]
                                    ?.url ||
                                  "https://placehold.co/100x100"
                                }
                                alt={item.product?.name || "Product"}
                                className="h-full w-full object-cover"
                              />
                            </div>

                            {isDigital && (
                              <div className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#294536] text-white shadow-sm">
                                <FiDownload size={12} />
                              </div>
                            )}
                          </div>

                          {/* Details */}
                          <div className="min-w-0 flex-1">
                            <Link
                              to={`/product/${item.product?.slug}`}
                              className="
                                font-display
                                text-base
                                font-bold
                                text-[#294536]
                                transition-colors
                                hover:text-[#6C7E32]
                                sm:text-lg
                              "
                            >
                              {item.product?.name}
                            </Link>

                            <div className="mt-2 flex flex-wrap items-center gap-3">
                              {isDigital ? (
                                <span className="inline-flex items-center gap-1 rounded-full border border-[#D5E0C7] bg-[#F5F8EA] px-2.5 py-1 text-[10px] font-semibold text-[#5B713F]">
                                  <FiDownload size={11} />
                                  Digital
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 rounded-full border border-[#E5E3D9] bg-[#FAFBF6] px-2.5 py-1 text-[10px] font-semibold text-[#6F756A]">
                                  <FiPackage size={11} />
                                  Physical
                                </span>
                              )}

                              <span className="text-xs text-[#858B7E]">
                                Qty:{" "}
                                <strong className="text-[#4E5A4F]">
                                  {item.quantity}
                                </strong>
                              </span>
                            </div>

                            <p className="mt-2 text-sm font-semibold text-[#6C7E32]">
                              ₹
                              {item.price.toLocaleString("en-IN")}
                              <span className="ml-1 text-xs font-normal text-[#858B7E]">
                                each
                              </span>
                            </p>
                          </div>

                          {/* Item Total */}
                          <div className="shrink-0 sm:text-right">
                            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#858B7E]">
                              Item Total
                            </p>

                            <p className="mt-1 text-base font-bold text-[#294536]">
                              ₹
                              {(
                                item.price * item.quantity
                              ).toLocaleString("en-IN")}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* =============================================
                    FOOTER
                ============================================= */}

                <div className="flex flex-col gap-4 border-t border-[#E8E7DC] bg-[#FAFBF6] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                  <div className="flex items-center gap-2 text-xs text-[#858B7E]">
                    <FiCheck
                      size={14}
                      className="text-[#6C7E32]"
                    />

                    <span>
                      {order.items.length}{" "}
                      {order.items.length === 1
                        ? "product"
                        : "products"}{" "}
                      in this order
                    </span>
                  </div>

                  <Link
                    to={`/profile/orders/${order._id}`}
                    className="
                      inline-flex
                      items-center
                      justify-center
                      gap-2
                      rounded-lg
                      bg-[#294536]
                      px-5
                      py-2.5
                      text-xs
                      font-semibold
                      text-white
                      transition-all
                      hover:bg-[#385C47]
                      hover:shadow-sm
                    "
                  >
                    View Order Details
                    <FiArrowRight size={14} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* =====================================================
            BOTTOM ACCENT
        ===================================================== */}

        <div className="mt-12 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-[#E4E2D5]" />

          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F5F8EA] text-[#6C7E32]">
            <FiSun size={13} />
          </span>

          <span className="h-px w-12 bg-[#E4E2D5]" />
        </div>
      </section>
    </main>
  );
};

export default MyOrders;
