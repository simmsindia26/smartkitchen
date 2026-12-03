import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiPackage,
  FiShoppingBag,
  FiArrowRight,
  FiCalendar,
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
    bg: "rgba(229, 152, 25, 0.15)",
    text: "#FBBF24",
    border: "rgba(229, 152, 25, 0.3)",
    dot: "#FBBF24",
  },
  CONFIRMED: {
    bg: "rgba(16, 185, 129, 0.15)",
    text: "#34D399",
    border: "rgba(16, 185, 129, 0.3)",
    dot: "#34D399",
  },
  PROCESSING: {
    bg: "rgba(56, 189, 248, 0.15)",
    text: "#38BDF8",
    border: "rgba(56, 189, 248, 0.3)",
    dot: "#38BDF8",
  },
  SHIPPED: {
    bg: "rgba(168, 85, 247, 0.15)",
    text: "#C084FC",
    border: "rgba(168, 85, 247, 0.3)",
    dot: "#C084FC",
  },
  DELIVERED: {
    bg: "rgba(34, 197, 94, 0.15)",
    text: "#4ADE80",
    border: "rgba(34, 197, 94, 0.3)",
    dot: "#4ADE80",
  },
  CANCELLED: {
    bg: "rgba(239, 68, 68, 0.15)",
    text: "#F87171",
    border: "rgba(239, 68, 68, 0.3)",
    dot: "#F87171",
  },
};

const MyOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const res = await api.get("/orders/my-orders");
      const fetched = res.data?.data?.orders || res.data?.data || [];
      setOrders(Array.isArray(fetched) ? fetched : []);
    } catch (error) {
      console.error("Failed to load orders:", error);
      toast.error("Failed to load order history");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#0C0D0E] text-white selection:bg-[#E59819] selection:text-black">
        <section className="container mx-auto px-4 py-20 text-center">
          <div className="mx-auto max-w-md rounded-3xl border border-white/10 bg-[#13151A]/90 backdrop-blur-xl p-10 shadow-2xl">
            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-2 border-white/10 border-t-[#1E352B]" />
            <h1 className="mt-6 font-serif text-2xl font-bold text-white">
              Loading Your Orders
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-gray-400">
              Please wait while we retrieve your order history.
            </p>
          </div>
        </section>
      </main>
    );
  }

  if (orders.length === 0) {
    return (
      <main className="min-h-screen bg-[#0C0D0E] text-white selection:bg-[#E59819] selection:text-black">
        <section className="container mx-auto px-4 py-16 sm:py-24">
          <div className="mx-auto max-w-xl rounded-3xl border border-white/10 bg-[#13151A]/90 backdrop-blur-xl px-6 py-16 text-center sm:px-10 shadow-2xl">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#1E352B]/40 border border-[#2E4F41] text-[#E59819]">
              <FiPackage size={36} />
            </div>

            <h2 className="mt-6 font-serif text-3xl font-bold text-white">
              No Orders Placed Yet
            </h2>

            <p className="mx-auto mt-3 max-w-sm text-xs sm:text-sm leading-relaxed text-gray-400">
              You haven't placed any orders yet. Explore our smart kitchen appliances, chef-grade cookware, and precision culinary tools.
            </p>

            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#1E352B] border border-[#2E4F41] px-8 py-3.5 text-xs sm:text-sm font-semibold text-white shadow-lg transition-all hover:bg-[#254235] hover:shadow-[0_0_20px_rgba(30,53,43,0.5)]"
            >
              <FiShoppingBag size={17} />
              <span>Explore Products</span>
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0C0D0E] text-white selection:bg-[#E59819] selection:text-black">
      <section className="container mx-auto px-4 py-10 sm:py-16">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-2 flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E59819]">
              Account
            </span>
            <span className="h-1 w-1 rounded-full bg-white/30" />
            <span className="text-xs text-gray-400">Order History</span>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-serif text-3xl font-bold text-white sm:text-4xl">
                My Orders
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-gray-400">
                Track and manage all your physical and digital orders in one place.
              </p>
            </div>

            {/* Counter Badge */}
            <div className="flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">
              <FiPackage size={15} className="text-[#E59819]" />
              <span className="text-xs font-semibold text-gray-200">
                {orders.length} {orders.length === 1 ? "Order" : "Orders"}
              </span>
            </div>
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {orders.map((order) => {
            const status = statusStyles[order.status] || statusStyles.PENDING;

            return (
              <article
                key={order._id}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#13151A]/90 backdrop-blur-xl shadow-xl transition-all duration-200 hover:border-white/20"
              >
                {/* Order Top Bar */}
                <div className="border-b border-white/[0.08] bg-white/[0.03] px-5 py-4 sm:px-6">
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-center">
                    {/* Order ID */}
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-400">
                        Order ID
                      </p>
                      <p className="mt-1 text-xs sm:text-sm font-bold text-white font-mono">
                        #{order._id.slice(-8).toUpperCase()}
                      </p>
                    </div>

                    {/* Ordered Date */}
                    <div>
                      <div className="flex items-center gap-1.5">
                        <FiCalendar size={13} className="text-[#E59819]" />
                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-400">
                          Ordered On
                        </p>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm font-medium text-gray-300">
                        {new Date(order.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>

                    {/* Total Price */}
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-400">
                        Total Amount
                      </p>
                      <p className="mt-1 text-sm sm:text-base font-bold text-white">
                        ₹{order.total.toLocaleString("en-IN")}
                      </p>
                    </div>

                    {/* Status Badge */}
                    <div className="sm:col-span-2 lg:col-span-1 lg:flex lg:justify-end">
                      <span
                        className="inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold"
                        style={{
                          backgroundColor: status.bg,
                          color: status.text,
                          borderColor: status.border,
                        }}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: status.dot }}
                        />
                        {order.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="p-5 sm:p-6">
                  <div className="space-y-4">
                    {order.items.map((item, index) => {
                      const isDigital = item.product?.productType === "DIGITAL";

                      return (
                        <div
                          key={item.product?._id || `${order._id}-${index}`}
                          className="flex flex-col gap-4 border-b border-white/[0.06] pb-4 last:border-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="flex items-center gap-4">
                            {/* Product Thumbnail */}
                            <div className="relative shrink-0">
                              <div className="h-16 w-16 sm:h-20 sm:w-20 overflow-hidden rounded-xl border border-white/10 bg-black/40">
                                <img
                                  src={
                                    item.product?.images?.[0]?.url ||
                                    "https://placehold.co/100x100"
                                  }
                                  alt={item.product?.name || "Product"}
                                  className="h-full w-full object-cover"
                                />
                              </div>
                              {isDigital && (
                                <div className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#1E352B] border border-[#2E4F41] text-white shadow-sm">
                                  <FiDownload size={11} />
                                </div>
                              )}
                            </div>

                            {/* Details */}
                            <div>
                              <Link
                                to={`/product/${item.product?.slug}`}
                                className="font-serif text-sm sm:text-base font-bold text-white hover:text-[#E59819] transition-colors line-clamp-1"
                              >
                                {item.product?.name}
                              </Link>
                              <p className="mt-1 text-xs text-gray-400">
                                Qty: {item.quantity} × ₹{item.price?.toLocaleString("en-IN")}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between sm:justify-end gap-4">
                            <span className="text-sm font-bold text-white">
                              ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Order Actions */}
                  <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center justify-end gap-3">
                    <Link
                      to={`/profile/orders/${order._id}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-gray-200 transition-all hover:bg-white/[0.1] hover:text-white"
                    >
                      <span>Order Details</span>
                      <FiArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
};

export default MyOrders;
