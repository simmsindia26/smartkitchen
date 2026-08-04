import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  ShoppingBag,
  Wallet,
  Calendar,
  Shield,
  Eye,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface Address {
  _id: string;

  name: string;

  phone: string;

  address: string;

  city: string;

  state: string;

  country: string;

  pincode: string;

  isDefault: boolean;
}

interface Order {
  _id: string;

  orderNumber: string;

  totalAmount: number;

  paymentStatus: string;

  status: string;

  createdAt: string;
}

interface Customer {
  _id: string;

  name: string;

  email: string;

  phone: string;

  avatar?: string;

  status: "ACTIVE" | "BLOCKED";

  totalOrders: number;

  totalSpent: number;

  wishlistCount: number;

  createdAt: string;

  addresses: Address[];

  orders: Order[];
}

const CustomerDetails = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(true);

  const [customer, setCustomer] =
    useState<Customer | null>(null);

  useEffect(() => {
    loadCustomer();
  }, []);

  const loadCustomer = async () => {
    try {
      setLoading(true);

      const res = await api.get(
        `/customers/${id}`
      );

      setCustomer(res.data.data);
    } catch {
      toast.error("Unable to load customer.");

      navigate("/customers");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">

        Loading...

      </div>
    );
  }

  if (!customer) return null;

  return (
    <div className="space-y-8">

      <div className="flex items-center gap-4">

        <button
          onClick={() =>
            navigate("/customers")
          }
          className="rounded-xl border p-3 hover:bg-slate-100"
        >
          <ArrowLeft size={20} />
        </button>

        <div>

          <h1 className="text-4xl font-bold">
            Customer Details
          </h1>

          <p className="mt-2 text-slate-500">
            View customer profile and purchase history.
          </p>

        </div>

      </div>

      <div className="grid gap-8 lg:grid-cols-3">

        <div className="space-y-8">

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="flex flex-col items-center">

              <img
                src={
                  customer.avatar ||
                  "/images/avatar.png"
                }
                className="h-32 w-32 rounded-full border object-cover"
              />

              <h2 className="mt-5 text-2xl font-bold">
                {customer.name}
              </h2>

              <span
                className={`mt-3 rounded-full px-4 py-1 text-xs font-semibold ${
                  customer.status ===
                  "ACTIVE"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {customer.status}
              </span>

            </div>

            <div className="mt-8 space-y-4">

              <div className="flex items-center gap-3">

                <Mail
                  size={18}
                  className="text-slate-500"
                />

                <span>
                  {customer.email}
                </span>

              </div>

              <div className="flex items-center gap-3">

                <Phone
                  size={18}
                  className="text-slate-500"
                />

                <span>
                  {customer.phone}
                </span>

              </div>

              <div className="flex items-center gap-3">

                <Calendar
                  size={18}
                  className="text-slate-500"
                />

                <span>
                  Joined{" "}
                  {new Date(
                    customer.createdAt
                  ).toLocaleDateString()}
                </span>

              </div>

            </div>

          </div>

          <div className="grid gap-5">

            <div className="rounded-3xl bg-white p-6 shadow-sm">

              <div className="flex items-center gap-3">

                <ShoppingBag className="text-emerald-600" />

                <div>

                  <p className="text-sm text-slate-500">
                    Total Orders
                  </p>

                  <h3 className="text-3xl font-bold">
                    {customer.totalOrders}
                  </h3>

                </div>

              </div>

            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm">

              <div className="flex items-center gap-3">

                <Wallet className="text-blue-600" />

                <div>

                  <p className="text-sm text-slate-500">
                    Total Spent
                  </p>

                  <h3 className="text-3xl font-bold">
                    ₹
                    {customer.totalSpent.toLocaleString(
                      "en-IN"
                    )}
                  </h3>

                </div>

              </div>

            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm">

              <div className="flex items-center gap-3">

                <Shield className="text-orange-600" />

                <div>

                  <p className="text-sm text-slate-500">
                    Wishlist
                  </p>

                  <h3 className="text-3xl font-bold">
                    {customer.wishlistCount}
                  </h3>

                </div>

              </div>

            </div>

          </div>

        </div>

        <div className="space-y-8 lg:col-span-2">
                      {/* Addresses */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="mb-6 flex items-center gap-2">

              <MapPin size={22} />

              <h2 className="text-2xl font-semibold">
                Saved Addresses
              </h2>

            </div>

            <div className="grid gap-5 md:grid-cols-2">

              {customer.addresses.length > 0 ? (

                customer.addresses.map((address) => (

                  <div
                    key={address._id}
                    className="rounded-2xl border p-5"
                  >

                    <div className="mb-4 flex items-center justify-between">

                      <h4 className="font-semibold">
                        {address.name}
                      </h4>

                      {address.isDefault && (

                        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                          Default
                        </span>

                      )}

                    </div>

                    <p className="text-sm text-slate-600">
                      {address.phone}
                    </p>

                    <p className="mt-3 text-sm text-slate-600">
                      {address.address}
                    </p>

                    <p className="text-sm text-slate-600">
                      {address.city}, {address.state}
                    </p>

                    <p className="text-sm text-slate-600">
                      {address.country} - {address.pincode}
                    </p>

                  </div>

                ))

              ) : (

                <div className="col-span-2 rounded-xl border border-dashed p-10 text-center text-slate-500">

                  No Saved Address

                </div>

              )}

            </div>

          </div>

          {/* Orders */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="mb-6 flex items-center justify-between">

              <h2 className="text-2xl font-semibold">
                Recent Orders
              </h2>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead className="border-b">

                  <tr>

                    <th className="pb-4 text-left">
                      Order
                    </th>

                    <th className="pb-4 text-center">
                      Amount
                    </th>

                    <th className="pb-4 text-center">
                      Payment
                    </th>

                    <th className="pb-4 text-center">
                      Status
                    </th>

                    <th className="pb-4 text-center">
                      Action
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {customer.orders.length > 0 ? (

                    customer.orders.map((order) => (

                      <tr
                        key={order._id}
                        className="border-b"
                      >

                        <td className="py-5">

                          <div>

                            <h4 className="font-semibold">
                              #{order.orderNumber}
                            </h4>

                            <p className="text-sm text-slate-500">
                              {new Date(
                                order.createdAt
                              ).toLocaleDateString()}
                            </p>

                          </div>

                        </td>

                        <td className="text-center font-semibold">

                          ₹
                          {order.totalAmount.toLocaleString(
                            "en-IN"
                          )}

                        </td>

                        <td className="text-center">

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              order.paymentStatus ===
                              "PAID"
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {order.paymentStatus}
                          </span>

                        </td>

                        <td className="text-center">

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              order.status ===
                              "DELIVERED"
                                ? "bg-emerald-100 text-emerald-700"
                                : order.status ===
                                  "CANCELLED"
                                ? "bg-red-100 text-red-700"
                                : "bg-blue-100 text-blue-700"
                            }`}
                          >
                            {order.status}
                          </span>

                        </td>

                        <td className="text-center">

                          <Link
                            to={`/orders/${order._id}`}
                            className="inline-flex rounded-lg p-2 hover:bg-slate-100"
                          >
                            <Eye size={18} />
                          </Link>

                        </td>

                      </tr>

                    ))

                  ) : (

                    <tr>

                      <td
                        colSpan={5}
                        className="py-10 text-center text-slate-500"
                      >
                        No Orders Found
                      </td>

                    </tr>

                  )}

                </tbody>

              </table>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default CustomerDetails;