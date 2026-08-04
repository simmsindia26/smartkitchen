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
  const [orders, setOrders] =
    useState<Order[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("");


  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);

      const res = await api.get("/orders");

setOrders(
  res.data.data || []
);
    } catch {
      toast.error("Unable to load orders.");
    } finally {
      setLoading(false);
    }
  };

  const filteredOrders = orders.filter(
    (order) => {
      const keyword =
        search.toLowerCase();

      const matchesSearch =
order._id
          ?.toLowerCase()
          .includes(keyword) ||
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

      return (
        matchesSearch &&
        matchesStatus 
            );
    }
  );

  return (
    <div className="space-y-8">

      <div className="flex items-center justify-between">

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
          className="flex items-center gap-2 rounded-xl border px-5 py-3 hover:bg-slate-100"
        >
          <RefreshCw size={18} />
          Refresh
        </button>

      </div>

      <div className="grid gap-4 lg:grid-cols-4">

        <div className="relative lg:col-span-2">

          <Search
            size={18}
            className="absolute left-4 top-3.5 text-slate-400"
          />

          <input
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search Order / Customer / Email / Phone"
            className="h-12 w-full rounded-xl border pl-11 pr-4"
          />

        </div>

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(
              e.target.value
            )
          }
          className="h-12 rounded-xl border px-4"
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

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">

        <table className="w-full">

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

          <tbody>
                        {filteredOrders.map((order) => (

              <tr
                key={order._id}
                className="border-t hover:bg-slate-50"
              >

                <td className="p-4">

                  <div>

                    <h4 className="font-semibold">
#{order._id.slice(-8).toUpperCase()}                    </h4>

                    <p className="mt-1 text-sm text-slate-500">
                      {new Date(
                        order.createdAt
                      ).toLocaleString()}
                    </p>

                  </div>

                </td>

                <td className="p-4">

                  <div>

                    <h4 className="font-medium">
{order.shippingAddress?.name}
                    </h4>

                    <p className="text-sm text-slate-500">
{order.shippingAddress?.email}
                    </p>

                    <p className="text-sm text-slate-500">
{order.shippingAddress?.phone}                    </p>

                  </div>

                </td>

                <td className="p-4 text-center">

                  {order.items?.reduce(
                    (total, item) =>
                      total + item.quantity,
                    0
                  )}

                </td>

                <td className="p-4 text-right font-semibold">

                  ₹
₹
{order.total.toLocaleString(
  "en-IN"
)}
                

                </td>

                <td className="p-4 text-center">

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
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
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {order.status}
                  </span>

                </td>

                <td className="p-4">

                  <div className="flex justify-center">

                    <Link
                      to={`/orders/${order._id}`}
                      className="rounded-lg p-2 hover:bg-slate-100"
                    >
                      <Eye size={18} />
                    </Link>

                  </div>

                </td>

              </tr>

            ))}

            {!loading &&
              filteredOrders.length === 0 && (

              <tr>

                <td
                  colSpan={7}
                  className="p-10 text-center text-slate-500"
                >
                  No Orders Found
                </td>

              </tr>

            )}

            {loading && (

              <tr>

                <td
                  colSpan={7}
                  className="p-10 text-center"
                >

                  Loading Orders...

                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Orders;