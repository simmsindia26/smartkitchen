import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiHeart,
  FiPackage,
  FiShoppingCart,
  FiUser,
} from "react-icons/fi";
import { toast } from "sonner";

import api from "../services/api";

interface RecentOrder {
  _id: string;

  total: number;

  status: string;

  createdAt: string;
}

interface Dashboard {
  orders: number;

  wishlist: number;

  cart: number;

  recentOrders: RecentOrder[];
}

const statusColor = {
  PENDING:
    "bg-yellow-100 text-yellow-700",

  CONFIRMED:
    "bg-blue-100 text-blue-700",

  PROCESSING:
    "bg-purple-100 text-purple-700",

  SHIPPED:
    "bg-indigo-100 text-indigo-700",

  DELIVERED:
    "bg-green-100 text-green-700",

  CANCELLED:
    "bg-red-100 text-red-700",
};

const ProfileDashboard = () => {

  const [loading, setLoading] =
    useState(true);

  const [dashboard, setDashboard] =
    useState<Dashboard | null>(null);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {

      const res = await api.get(
        "/profile/dashboard"
      );

      setDashboard(res.data.data);

    } catch (err: any) {

      console.log(err.response?.data);

      toast.error(
        "Unable to load dashboard."
      );

    } finally {

      setLoading(false);

    }
  };

  if (loading) {
    return (
      <div className="container py-20">
        Loading...
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="container py-20">
        Dashboard unavailable.
      </div>
    );
  }

  return (
    <section className="container py-20">

  <div className="mb-12">

    <h1
      className="text-5xl font-bold"
      style={{
        fontFamily: "Playfair Display",
      }}
    >
      My Account
    </h1>

    <p className="mt-3 text-gray-500">
      Welcome back! Manage your account, orders and wishlist.
    </p>

  </div>

  {/* Statistics */}

  <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

    <Link
      to="/profile/orders"
      className="rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >

      <FiPackage
        size={38}
        className="text-[#E59819]"
      />

      <h3 className="mt-6 text-4xl font-bold">

        {dashboard.orders}

      </h3>

      <p className="mt-2 text-gray-500">
        Total Orders
      </p>

    </Link>

    <Link
      to="/wishlist"
      className="rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >

      <FiHeart
        size={38}
        className="text-red-500"
      />

      <h3 className="mt-6 text-4xl font-bold">

        {dashboard.wishlist}

      </h3>

      <p className="mt-2 text-gray-500">
        Wishlist
      </p>

    </Link>

    <Link
      to="/cart"
      className="rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >

      <FiShoppingCart
        size={38}
        className="text-[#E59819]"
      />

      <h3 className="mt-6 text-4xl font-bold">

        {dashboard.cart}

      </h3>

      <p className="mt-2 text-gray-500">
        Cart Items
      </p>

    </Link>

    <Link
      to="/profile/edit"
      className="rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >

      <FiUser
        size={38}
        className="text-blue-600"
      />

      <h3 className="mt-6 text-2xl font-bold">

        Profile

      </h3>

      <p className="mt-2 text-gray-500">
        Manage Account
      </p>

    </Link>

  </div>

  {/* Recent Orders */}

  <div className="mt-12 rounded-3xl bg-white p-8 shadow-sm">

    <div className="mb-8 flex items-center justify-between">

      <h2 className="text-3xl font-bold">
        Recent Orders
      </h2>

      <Link
        to="/profile/orders"
        className="font-semibold text-[#E59819]"
      >
        View All
      </Link>

    </div>

    {dashboard.recentOrders.length === 0 ? (

      <div className="py-16 text-center text-gray-500">

        No orders yet.

      </div>

    ) : (

      <div className="space-y-5">

        {dashboard.recentOrders.map(
          (order) => (

            <div
              key={order._id}
              className="flex flex-col gap-5 rounded-2xl border p-5 md:flex-row md:items-center md:justify-between"
            >

              <div>

                <p className="text-sm text-gray-500">
                  Order ID
                </p>

                <h3 className="font-semibold">

                  #{order._id.slice(-8).toUpperCase()}

                </h3>

              </div>

              <div>

                <p className="text-sm text-gray-500">
                  Date
                </p>

                <h3>

                  {new Date(
                    order.createdAt
                  ).toLocaleDateString()}

                </h3>

              </div>

              <div>

                <p className="text-sm text-gray-500">
                  Amount
                </p>

                <h3 className="font-semibold text-[#E59819]">

                  ₹{order.total}

                </h3>

              </div>

              <div>

                <span
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${
                    statusColor[
                      order.status as keyof typeof statusColor
                    ]
                  }`}
                >
                  {order.status}
                </span>

              </div>

              <Link
                to={`/profile/orders/${order._id}`}
                className="rounded-xl bg-[#0E0F13] px-5 py-3 text-center font-semibold text-white transition hover:bg-[#264937]"
              >
                View
              </Link>

            </div>

          )
        )}

      </div>

    )}

  </div>

</section>
  );
};

export default ProfileDashboard;