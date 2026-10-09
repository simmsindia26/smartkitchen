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
} from "lucide-react";

import { toast } from "sonner";

import api from "../../services/api";
import UpdateStatusModal from "./components/UpdateStatusModal";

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

  items: {
    _id?: string;

    product?: {
      _id: string;
      name: string;
      images?: {
        url: string;
      }[];
    };

    name: string;
    image: string;
    quantity: number;
    price: number;
    subtotal: number;
  }[];
}

const statuses = [
  "PENDING",
  "CONFIRMED",
  "PROCESSING",
  "PACKED",
  "SHIPPED",
  "DELIVERED",
];

const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState<Order | null>(null);
  const [statusModal, setStatusModal] = useState(false);

  useEffect(() => {
    if (id) {
      loadOrder();
    }
  }, [id]);

  const loadOrder = async () => {
    try {
      setLoading(true);

      const res = await api.get(`/orders/${id}`);

      console.log("ORDER DETAILS:", res.data);

      setOrder(res.data.data);
    } catch (error: any) {
      console.error(
        "LOAD ORDER ERROR:",
        error.response?.data || error
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to load order."
      );

      navigate("/orders");
    } finally {
      setLoading(false);
    }
  };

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

  const currentStatusIndex = getStatusIndex(
    order.status
  );

  return (
    <div className="space-y-8">

      {/* ============================================================ */}
      {/* HEADER */}
      {/* ============================================================ */}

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
                {order._id
                  .slice(-8)
                  .toUpperCase()}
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
              {new Date(
                order.createdAt
              ).toLocaleString()}
            </p>

          </div>

        </div>

        {/* ACTIONS */}

        <div className="flex flex-wrap gap-3">

          <button
            type="button"
            onClick={() =>
              setStatusModal(true)
            }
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

      {/* ============================================================ */}
      {/* MAIN CONTENT */}
      {/* ============================================================ */}

      <div className="grid gap-8 lg:grid-cols-3">

        {/* ======================================================== */}
        {/* LEFT */}
        {/* ======================================================== */}

        <div className="space-y-8 lg:col-span-2">

          {/* ====================================================== */}
          {/* PRODUCTS */}
          {/* ====================================================== */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="mb-6 flex items-center gap-2">

              <Package size={22} />

              <h2 className="text-2xl font-semibold">
                Ordered Products
              </h2>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full min-w-[650px]">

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

                  {order.items.map(
                    (item, index) => (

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
                                item.product
                                  ?.images?.[0]
                                  ?.url ||
                                "/placeholder.png"
                              }
                              alt={item.name}
                              className="h-20 w-20 rounded-xl border object-cover"
                            />

                            <div>

                              <h4 className="font-semibold">
                                {item.product
                                  ?.name ||
                                  item.name}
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
                          {Number(
                            item.price || 0
                          ).toLocaleString(
                            "en-IN"
                          )}
                        </td>

                        <td className="text-right font-semibold">
                          ₹
                          {Number(
                            item.subtotal || 0
                          ).toLocaleString(
                            "en-IN"
                          )}
                        </td>

                      </tr>

                    )
                  )}

                </tbody>

              </table>

            </div>

          </div>

          {/* ====================================================== */}
          {/* ORDER SUMMARY */}
          {/* ====================================================== */}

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
                  {order.shippingCharge ===
                  0
                    ? "FREE"
                    : `₹${Number(
                        order.shippingCharge
                      ).toLocaleString(
                        "en-IN"
                      )}`}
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
                  ).toLocaleString(
                    "en-IN"
                  )}
                </span>

              </div>

            </div>

          </div>

        </div>

        {/* ======================================================== */}
        {/* RIGHT */}
        {/* ======================================================== */}

        <div className="space-y-8">

          {/* ====================================================== */}
          {/* CUSTOMER */}
          {/* ====================================================== */}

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
                  {
                    order.shippingAddress
                      ?.name
                  }
                </h4>

              </div>

              <div>

                <p className="text-sm text-slate-500">
                  Email
                </p>

                <h4>
                  {
                    order.shippingAddress
                      ?.email
                  }
                </h4>

              </div>

              <div>

                <p className="text-sm text-slate-500">
                  Phone
                </p>

                <h4>
                  {
                    order.shippingAddress
                      ?.phone
                  }
                </h4>

              </div>

            </div>

          </div>

          {/* ====================================================== */}
          {/* SHIPPING */}
          {/* ====================================================== */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="mb-6 flex items-center gap-2">

              <MapPin size={22} />

              <h2 className="text-xl font-semibold">
                Shipping Address
              </h2>

            </div>

            <div className="space-y-2">

              <h4 className="font-semibold">
                {
                  order.shippingAddress
                    ?.name
                }
              </h4>

              <p>
                {
                  order.shippingAddress
                    ?.phone
                }
              </p>

              <p>
                {
                  order.shippingAddress
                    ?.address
                }
              </p>

              {order.shippingAddress
                ?.landmark && (
                <p>
                  Landmark:{" "}
                  {
                    order
                      .shippingAddress
                      .landmark
                  }
                </p>
              )}

              <p>
                {
                  order.shippingAddress
                    ?.city
                }
                ,{" "}
                {
                  order.shippingAddress
                    ?.state
                }
              </p>

              <p>
                {
                  order.shippingAddress
                    ?.pincode
                }
              </p>

            </div>

          </div>

          {/* ====================================================== */}
          {/* PAYMENT */}
          {/* ====================================================== */}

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

          {/* ====================================================== */}
          {/* TIMELINE */}
          {/* ====================================================== */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="mb-6 flex items-center gap-2">

              <Clock size={22} />

              <h2 className="text-xl font-semibold">
                Order Timeline
              </h2>

            </div>

            <div className="space-y-5">

              {statuses.map(
                (status, index) => {

                  const completed =
                    currentStatusIndex >=
                    index;

                  const isCurrent =
                    order.status ===
                    status;

                  return (
                    <div
                      key={status}
                      className="relative flex items-start gap-4"
                    >

                      {index !==
                        statuses.length -
                          1 && (
                        <div
                          className={`absolute left-[7px] top-4 h-full w-0.5 ${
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
                }
              )}

              {order.status ===
                "CANCELLED" && (

                <div className="rounded-xl bg-red-50 p-4">

                  <p className="font-semibold text-red-700">
                    Order Cancelled
                  </p>

                  <p className="mt-1 text-sm text-red-600">
                    This order has been
                    cancelled.
                  </p>

                </div>

              )}

            </div>

          </div>

        </div>

      </div>

      {/* ============================================================ */}
      {/* STATUS MODAL */}
      {/* ============================================================ */}

      <UpdateStatusModal
        open={statusModal}
        order={order}
        onClose={() =>
          setStatusModal(false)
        }
        onUpdated={loadOrder}
      />

    </div>
  );
};

export default OrderDetails;