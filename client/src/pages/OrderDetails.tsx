import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";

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
  };

  name: string;

  image: string;

  price: number;

  quantity: number;

  subtotal: number;

}

interface Order {

  _id: string;

  items: OrderItem[];

  shippingAddress: {
    name: string;

    phone: string;

    email: string;

    address: string;

    landmark: string;

    city: string;

    state: string;

    pincode: string;
  };

  paymentMethod: string;

  status: string;

  subtotal: number;

  shippingCharge: number;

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

const OrderDetails = () => {

  const { id } = useParams();

  const [loading, setLoading] =
    useState(true);

    

  const [order, setOrder] =
    useState<Order | null>(null);

const downloadInvoice = async () => {
  if (!order) return;

  try {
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
  } catch {
    toast.error("Unable to download invoice.");
  }
};

  useEffect(() => {

    if (!id) return;

    loadOrder();

  }, [id]);

  const loadOrder = async () => {

    try {

      const res =
        await api.get(
          `/orders/${id}`
        );

      setOrder(
        res.data.data
      );

    } catch (err: any) {

      console.log(
        err.response?.data
      );

      toast.error(
        "Unable to load order."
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

  if (!order) {

    return (
      <div className="container py-20">
        Order not found.
      </div>
    );

  }

  return (
    <section className="container py-20">

  <div className="mb-10 flex items-center justify-between">

    <div>

      <h1
        className="text-5xl font-bold"
        style={{
          fontFamily: "Playfair Display",
        }}
      >
        Order Details
      </h1>

      <p className="mt-3 text-gray-500">
        Order #
        {order._id
          .slice(-8)
          .toUpperCase()}
      </p>

    </div>

    <span
      className={`rounded-full px-5 py-2 text-sm font-semibold ${
        statusColor[
          order.status as keyof typeof statusColor
        ]
      }`}
    >
      {order.status}
    </span>

  </div>

  <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">

    {/* LEFT */}

    <div className="space-y-8">

      {/* Products */}

      <div className="rounded-3xl bg-white p-8 shadow-sm">

        <h2 className="mb-6 text-2xl font-bold">
          Ordered Products
        </h2>

        <div className="space-y-6">

          {order.items.map((item) => {

            const image =
              item.product?.images?.[0]?.url ||
              item.image ||
              "https://placehold.co/120";

            const name =
              item.product?.name ||
              item.name;

            const slug =
              item.product?.slug;

            return (

              <div
                key={
                  item.product?._id ||
                  item.name
                }
                className="flex items-center gap-5 border-b pb-6 last:border-0"
              >

                <img
                  src={image}
                  alt={name}
                  className="h-24 w-24 rounded-2xl object-cover"
                />

                <div className="flex-1">

                  {slug ? (

                    <Link
                      to={`/product/${slug}`}
                      className="text-lg font-semibold hover:text-[#315C43]"
                    >
                      {name}
                    </Link>

                  ) : (

                    <h3 className="text-lg font-semibold">
                      {name}
                    </h3>

                  )}

                  <p className="mt-2 text-gray-500">
                    Quantity : {item.quantity}
                  </p>

                  <p className="mt-2 font-semibold text-[#315C43]">
                    ₹{item.price}
                  </p>

                </div>

                <div className="text-right">

                  <p className="text-sm text-gray-500">
                    Total
                  </p>

                  <h4 className="text-xl font-bold">
                    ₹{item.subtotal}
                  </h4>

                </div>

              </div>

            );

          })}

        </div>

      </div>
            {/* Shipping Address */}

      <div className="rounded-3xl bg-white p-8 shadow-sm">

        <h2 className="mb-6 text-2xl font-bold">
          Shipping Address
        </h2>

        <div className="space-y-3 text-gray-700">

          <p>

            <strong>Name :</strong>{" "}

            {order.shippingAddress.name}

          </p>

          <p>

            <strong>Phone :</strong>{" "}

            {order.shippingAddress.phone}

          </p>

          {order.shippingAddress.email && (

            <p>

              <strong>Email :</strong>{" "}

              {order.shippingAddress.email}

            </p>

          )}

          <p>

            <strong>Address :</strong>{" "}

            {order.shippingAddress.address}

          </p>

          {order.shippingAddress.landmark && (

            <p>

              <strong>Landmark :</strong>{" "}

              {order.shippingAddress.landmark}

            </p>

          )}

          <p>

            {order.shippingAddress.city},{" "}
            {order.shippingAddress.state} -{" "}
            {order.shippingAddress.pincode}

          </p>

        </div>

      </div>

    </div>

    {/* RIGHT */}

    <div className="space-y-8">

      <div className="rounded-3xl bg-white p-8 shadow-sm">

        <h2 className="mb-6 text-2xl font-bold">

          Order Summary

        </h2>

        <div className="space-y-5">

          <div className="flex justify-between">

            <span>

              Subtotal

            </span>

            <span>

              ₹{order.subtotal}

            </span>

          </div>

          <div className="flex justify-between">

            <span>

              Shipping

            </span>

            <span>

              {order.shippingCharge === 0
                ? "FREE"
                : `₹${order.shippingCharge}`}

            </span>

          </div>

          <hr />

          <div className="flex justify-between text-xl font-bold">

            <span>

              Grand Total

            </span>

            <span>

              ₹{order.total}

            </span>

          </div>

        </div>

      </div>

      <div className="rounded-3xl bg-white p-8 shadow-sm">

        <h2 className="mb-5 text-2xl font-bold">

          Payment Method

        </h2>

        <p className="rounded-xl bg-green-50 p-4 font-semibold text-[#315C43]">

          {order.paymentMethod}

        </p>

      </div>

      <div className="rounded-3xl bg-white p-8 shadow-sm">

        <h2 className="mb-5 text-2xl font-bold">

          Ordered On

        </h2>

        <p>

          {new Date(
            order.createdAt
          ).toLocaleString()}

        </p>

      </div>

      <div className="space-y-4">
               <button
  onClick={downloadInvoice}
  className="w-full rounded-xl border py-4 font-semibold hover:bg-gray-100"
>
  Download Invoice
</button>

        <Link
          to="/shop"
          className="block rounded-xl bg-[#315C43] py-4 text-center font-semibold text-white transition hover:bg-[#264937]"
        >
          Shop Again
        </Link>

        <Link
          to="/profile/orders"
          className="block rounded-xl border py-4 text-center font-semibold transition hover:bg-gray-100"
        >
          Back to Orders
        </Link>

      </div>

    </div>

  </div>

</section>

  );

};

export default OrderDetails;