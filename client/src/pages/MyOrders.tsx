import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiPackage } from "react-icons/fi";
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

const MyOrders = () => {

  const [orders, setOrders] =
    useState<Order[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {

      const res = await api.get(
        "/orders/my-orders"
      );

      setOrders(
        res.data.data || []
      );

    } catch (err: any) {

      console.log(err.response?.data);

      toast.error(
        "Unable to load orders."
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

  if (orders.length === 0) {
    return (
      <section className="container py-20">

        <div className="rounded-3xl border bg-white p-20 text-center">

          <FiPackage
            className="mx-auto mb-6 text-gray-400"
            size={70}
          />

          <h2 className="text-3xl font-bold">

            No Orders Yet

          </h2>

          <p className="mt-4 text-gray-500">

            You haven't placed any order.

          </p>

          <Link
            to="/shop"
            className="mt-8 inline-flex rounded-xl bg-[#315C43] px-8 py-4 font-semibold text-white"
          >
            Continue Shopping
          </Link>

        </div>

      </section>
    );
  }

  return (
  <section className="container py-20">

  <div className="mb-10">

    <h1
      className="text-5xl font-bold"
      style={{
        fontFamily: "Playfair Display",
      }}
    >
      My Orders
    </h1>

    <p className="mt-3 text-gray-500">
      Track all your orders in one place.
    </p>

  </div>

  <div className="space-y-8">

    {orders.map((order) => (

      <div
        key={order._id}
        className="overflow-hidden rounded-3xl border bg-white shadow-sm"
      >

        <div className="flex flex-col gap-5 border-b bg-gray-50 p-6 md:flex-row md:items-center md:justify-between">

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
              Ordered On
            </p>

            <h3 className="font-medium">
              {new Date(
                order.createdAt
              ).toLocaleDateString()}
            </h3>

          </div>

          <div>

            <p className="text-sm text-gray-500">
              Total
            </p>

            <h3 className="text-xl font-bold text-[#315C43]">
              ₹{order.total}
            </h3>

          </div>

          <div>

            <span
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                statusColor[
                  order.status
                ]
              }`}
            >
              {order.status}
            </span>

          </div>

        </div>

        <div className="space-y-5 p-6">

          {order.items.map((item) => (

            <div
              key={item.product._id}
              className="flex items-center gap-5"
            >

              <img
                src={
                  item.product.images?.[0]
                    ?.url ||
                  "https://placehold.co/100x100"
                }
                alt={item.product.name}
                className="h-24 w-24 rounded-2xl object-cover"
              />

              <div className="flex-1">

                <Link
                  to={`/product/${item.product.slug}`}
                  className="text-lg font-semibold hover:text-[#315C43]"
                >
                  {item.product.name}
                </Link>

                <p className="mt-2 text-gray-500">
                  Qty : {item.quantity}
                </p>

                <p className="mt-1 font-semibold text-[#315C43]">
                  ₹{item.price}
                </p>

              </div>

            </div>

          ))}

        </div>

        <div className="flex justify-end border-t p-6">

          <Link
            to={`/profile/orders/${order._id}`}
            className="rounded-xl bg-[#315C43] px-6 py-3 font-semibold text-white transition hover:bg-[#264937]"
          >
            View Details
          </Link>

        </div>

      </div>

    ))}

  </div>
  </section>

  );
};

export default MyOrders;