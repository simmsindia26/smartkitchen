import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Eye,
  Search,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface Order {
  _id: string;

  shippingAddress: {
    name: string;
    email: string;
    phone: string;
  };

  items: {
    quantity: number;
  }[];

  subtotal: number;

  shippingCharge: number;

  total: number;

  paymentMethod: string;

  status: string;

  createdAt: string;
}

const Orders = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);

      const res = await api.get("/orders");

      console.log("ORDERS RESPONSE:", res.data);

      /*
       * Supports:
       * { data: [...] }
       * and
       * { data: { orders: [...] } }
       */
      const responseData = res.data?.data;

      if (Array.isArray(responseData)) {
        setOrders(responseData);
      } else if (Array.isArray(responseData?.orders)) {
        setOrders(responseData.orders);
      } else {
        setOrders([]);
      }
    } catch (error) {
      console.error("LOAD ORDERS ERROR:", error);

      toast.error("Unable to load orders.");
    } finally {
      setLoading(false);
    }
  };

  const filteredOrders = orders.filter((order) => {
    const keyword = search.toLowerCase().trim();

    const matchesSearch =
      !keyword ||
      order._id?.toLowerCase().includes(keyword) ||
      order.shippingAddress?.name
        ?.toLowerCase()
        .includes(keyword) ||
      order.shippingAddress?.email
        ?.toLowerCase()
        .includes(keyword) ||
      order.shippingAddress?.phone
        ?.toLowerCase()
        .includes(keyword);

    const matchesStatus =
      !statusFilter ||
      order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-8">

      {/* ------------------------------------------------------- */}
      {/* HEADER */}
      {/* ------------------------------------------------------- */}

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h1 className="text-4xl font-bold">
            Orders
          </h1>

          <p className="mt-2 text-slate-500">
            Manage customer orders.
          </p>
        </div>

        <button
          onClick={loadOrders}
          disabled={loading}
          className="
            flex
            items-center
            justify-center
            gap-2
            rounded-xl
            border
            bg-white
            px-5
            py-3
            font-medium
            transition
            hover:bg-slate-100
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          <RefreshCw
            size={18}
            className={loading ? "animate-spin" : ""}
          />

          Refresh
        </button>

      </div>

      {/* ------------------------------------------------------- */}
      {/* FILTERS */}
      {/* ------------------------------------------------------- */}

      <div className="grid gap-4 rounded-3xl bg-white p-5 shadow-sm lg:grid-cols-4">

        {/* Search */}

        <div className="relative lg:col-span-2">

          <Search
            size={18}
            className="
              absolute
              left-4
              top-3.5
              text-slate-400
            "
          />

          <input
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search Order / Customer / Email / Phone"
            className="
              h-12
              w-full
              rounded-xl
              border
              pl-11
              pr-4
              outline-none
              transition
              focus:border-emerald-500
              focus:ring-2
              focus:ring-emerald-100
            "
          />

        </div>

        {/* Status */}

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value)
          }
          className="
            h-12
            rounded-xl
            border
            bg-white
            px-4
            outline-none
            focus:border-emerald-500
            focus:ring-2
            focus:ring-emerald-100
          "
        >
          <option value="">
            All Status
          </option>

          <option value="PENDING">
            Pending
          </option>

          <option value="CONFIRMED">
            Confirmed
          </option>

          <option value="PROCESSING">
            Processing
          </option>

          <option value="PACKED">
            Packed
          </option>

          <option value="SHIPPED">
            Shipped
          </option>

          <option value="DELIVERED">
            Delivered
          </option>

          <option value="CANCELLED">
            Cancelled
          </option>
        </select>

      </div>

      {/* ------------------------------------------------------- */}
      {/* ORDERS TABLE */}
      {/* ------------------------------------------------------- */}

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">

        <div className="overflow-x-auto">

          <table className="w-full min-w-[1000px]">

            {/* ------------------------------------------------- */}
            {/* TABLE HEADER */}
            {/* ------------------------------------------------- */}

            <thead className="bg-slate-100">

              <tr>

                <th className="p-4 text-left">
                  Order
                </th>

                <th className="p-4 text-left">
                  Customer
                </th>

                <th className="p-4 text-center">
                  Items
                </th>

                <th className="p-4 text-right">
                  Total
                </th>

                <th className="p-4 text-center">
                  Payment
                </th>

                <th className="p-4 text-center">
                  Status
                </th>

                <th className="p-4 text-center">
                  Action
                </th>

              </tr>

            </thead>

            {/* ------------------------------------------------- */}
            {/* TABLE BODY */}
            {/* ------------------------------------------------- */}

            <tbody>

              {/* Loading */}

              {loading && (

                <tr>

                  <td
                    colSpan={7}
                    className="p-16 text-center"
                  >

                    <div className="flex flex-col items-center justify-center gap-3">

                      <RefreshCw
                        size={28}
                        className="animate-spin text-emerald-600"
                      />

                      <span className="text-slate-500">
                        Loading Orders...
                      </span>

                    </div>

                  </td>

                </tr>

              )}

              {/* Empty */}

              {!loading &&
                filteredOrders.length === 0 && (

                  <tr>

                    <td
                      colSpan={7}
                      className="p-16 text-center"
                    >

                      <div className="text-slate-500">

                        <p className="text-lg font-semibold">
                          No Orders Found
                        </p>

                        <p className="mt-1 text-sm">
                          Try changing your search
                          or status filter.
                        </p>

                      </div>

                    </td>

                  </tr>

                )}

              {/* Orders */}

              {!loading &&
                filteredOrders.map((order) => (

                  <tr
                    key={order._id}
                    className="
                      border-t
                      transition
                      hover:bg-slate-50
                    "
                  >

                    {/* --------------------------------------- */}
                    {/* ORDER */}
                    {/* --------------------------------------- */}

                    <td className="p-4">

                      <div>

                        <h4 className="font-semibold">

                          #
                          {order._id
                            .slice(-8)
                            .toUpperCase()}

                        </h4>

                        <p className="mt-1 text-sm text-slate-500">

                          {new Date(
                            order.createdAt
                          ).toLocaleString()}

                        </p>

                      </div>

                    </td>

                    {/* --------------------------------------- */}
                    {/* CUSTOMER */}
                    {/* --------------------------------------- */}

                    <td className="p-4">

                      <div>

                        <h4 className="font-medium">

                          {
                            order.shippingAddress
                              ?.name
                          }

                        </h4>

                        <p className="text-sm text-slate-500">

                          {
                            order.shippingAddress
                              ?.email
                          }

                        </p>

                        <p className="text-sm text-slate-500">

                          {
                            order.shippingAddress
                              ?.phone
                          }

                        </p>

                      </div>

                    </td>

                    {/* --------------------------------------- */}
                    {/* ITEMS */}
                    {/* --------------------------------------- */}

                    <td className="p-4 text-center">

                      {order.items?.reduce(
                        (total, item) =>
                          total +
                          Number(
                            item.quantity || 0
                          ),
                        0
                      )}

                    </td>

                    {/* --------------------------------------- */}
                    {/* TOTAL */}
                    {/* --------------------------------------- */}

                    <td className="p-4 text-right font-semibold">

                      ₹
                      {Number(
                        order.total || 0
                      ).toLocaleString("en-IN")}

                    </td>

                    {/* --------------------------------------- */}
                    {/* PAYMENT */}
                    {/* --------------------------------------- */}

                    <td className="p-4 text-center">

                      <span
                        className="
                          inline-flex
                          rounded-full
                          bg-slate-100
                          px-3
                          py-1
                          text-xs
                          font-semibold
                          text-slate-700
                        "
                      >
                        {order.paymentMethod || "-"}
                      </span>

                    </td>

                    {/* --------------------------------------- */}
                    {/* STATUS */}
                    {/* --------------------------------------- */}

                    <td className="p-4 text-center">

                      <span
                        className={`
                          inline-flex
                          rounded-full
                          px-3
                          py-1
                          text-xs
                          font-semibold

                          ${
                            order.status ===
                            "DELIVERED"
                              ? "bg-emerald-100 text-emerald-700"
                              : order.status ===
                                "CANCELLED"
                              ? "bg-red-100 text-red-700"
                              : order.status ===
                                "SHIPPED"
                              ? "bg-blue-100 text-blue-700"
                              : order.status ===
                                "PROCESSING"
                              ? "bg-indigo-100 text-indigo-700"
                              : order.status ===
                                "PACKED"
                              ? "bg-purple-100 text-purple-700"
                              : order.status ===
                                "CONFIRMED"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }
                        `}
                      >
                        {order.status}
                      </span>

                    </td>

                    {/* --------------------------------------- */}
                    {/* ACTION */}
                    {/* --------------------------------------- */}

                    <td className="p-4">

                      <div className="flex justify-center">

                        <Link
                          to={`/orders/${order._id}`}
                          title="View Order"
                          className="
                            rounded-lg
                            p-2
                            transition
                            hover:bg-slate-100
                            hover:text-emerald-600
                          "
                        >
                          <Eye size={18} />
                        </Link>

                      </div>

                    </td>

                  </tr>

                ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* ------------------------------------------------------- */}
      {/* RESULT COUNT */}
      {/* ------------------------------------------------------- */}

      {!loading && orders.length > 0 && (

        <div className="text-sm text-slate-500">

          Showing{" "}
          <span className="font-semibold text-slate-700">
            {filteredOrders.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-slate-700">
            {orders.length}
          </span>{" "}
          orders

        </div>

      )}

    </div>
  );
};

export default Orders;